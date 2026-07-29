import React, { useState, useEffect, useRef } from 'react';
import { useKitchenStore } from '../store/kitchenStore';
import { KitchenTicketStatus } from '../types/kitchen';
import { KitchenHeader } from '../components/KitchenHeader';
import { KitchenDashboardSummary } from '../components/KitchenDashboardSummary';
import { KitchenOrderCard } from '../components/KitchenOrderCard';
import { ChefPerformancePanel } from '../components/ChefPerformancePanel';
import { KitchenActivityTimeline } from '../components/KitchenActivityTimeline';
import { KitchenThroughputChart } from '../components/KitchenThroughputChart';
import { Bell, Flame, HelpCircle, Check, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

// Sound Chime Oscillator helper using Web Audio API
const playKDSChime = (type: 'new' | 'ready' | 'alert') => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    if (type === 'new') {
      // Bell Chime
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
      osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.12);
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } else if (type === 'ready') {
      // Success Double Beeps
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.12);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
      
      setTimeout(() => {
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.frequency.setValueAtTime(880, audioCtx.currentTime);
        gain2.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc2.start();
        osc2.stop(audioCtx.currentTime + 0.2);
      }, 150);
    } else if (type === 'alert') {
      // Overdue Alarm pulse
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(293.66, audioCtx.currentTime + 0.3);
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    }
  } catch (e) {
    console.warn('Audio oscillator failed:', e);
  }
};

export const KitchenKDSPage: React.FC = () => {
  // Screen width state for adaptive render boundaries
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1200;
  const isDesktop = windowWidth >= 1200;

  // Store actions
  const tickets = useKitchenStore((state) => state.tickets);
  const loadTicketsFromPOS = useKitchenStore((state) => state.loadTicketsFromPOS);
  const incrementElapsedSeconds = useKitchenStore((state) => state.incrementElapsedSeconds);
  const updateTicketStatus = useKitchenStore((state) => state.updateTicketStatus);
  const activeStation = useKitchenStore((state) => state.activeStation);
  const isDarkTheme = useKitchenStore((state) => state.isDarkTheme);
  const setThemeToggle = useKitchenStore((state) => state.setThemeToggle);

  // States
  const [mobileTab, setMobileTab] = useState<KitchenTicketStatus>('pending');
  const [showNewOrderFlash, setShowNewOrderFlash] = useState(false);
  const [latestNewOrder, setLatestNewOrder] = useState<{ orderNumber: string; tableName: string } | null>(null);
  
  // Keep track of order count to trigger alerts on increases
  const prevOrderCountRef = useRef(0);
  const prevReadyCountRef = useRef(0);

  // Ticking and Polling timers hooks
  useEffect(() => {
    // Initial sync
    loadTicketsFromPOS();
    const initialTickets = useKitchenStore.getState().tickets;
    prevOrderCountRef.current = initialTickets.length;
    prevReadyCountRef.current = initialTickets.filter((t) => t.status === 'ready').length;

    // Check POS for new KOTs every 4 seconds
    const pollInterval = setInterval(() => {
      loadTicketsFromPOS();
    }, 4000);

    // Elapsed timer ticked every second
    const tickInterval = setInterval(() => {
      incrementElapsedSeconds();
      
      // Auto check if any preparing order went overdue (exceeded 10 minutes)
      const currentTickets = useKitchenStore.getState().tickets;
      const overduePreparing = currentTickets.some(
        (t) => t.status === 'preparing' && t.elapsedSeconds === 600
      );
      if (overduePreparing) {
        playKDSChime('alert');
        toast.warning('KOT SLA Alert: Order preparation exceeded 10 mins!');
      }
    }, 1000);

    return () => {
      clearInterval(pollInterval);
      clearInterval(tickInterval);
    };
  }, []);

  // Watch for ticket increments to trigger Audio-Visual alerts
  useEffect(() => {
    const activePending = tickets.filter((t) => t.status === 'pending');
    if (tickets.length > prevOrderCountRef.current && activePending.length > 0) {
      const latest = activePending[activePending.length - 1];
      setLatestNewOrder({
        orderNumber: latest.orderNumber,
        tableName: latest.tableName
      });
      playKDSChime('new');
      setShowNewOrderFlash(true);
      setTimeout(() => {
        setShowNewOrderFlash(false);
        setLatestNewOrder(null);
      }, 3000);
      toast.success(`🔔 New KOT #${latest.orderNumber} Received!`);
    }
    prevOrderCountRef.current = tickets.length;
  }, [tickets]);

  // Audio-visual chime for ready orders
  useEffect(() => {
    const activeReady = tickets.filter((t) => t.status === 'ready').length;
    if (activeReady > prevReadyCountRef.current) {
      playKDSChime('ready');
    }
    prevReadyCountRef.current = activeReady;
  }, [tickets]);

  // Filters logic: filter tickets matching selected station
  const filteredTickets = tickets.filter((ticket) => {
    if (activeStation === 'All') return true;
    return ticket.items.some((i) => i.station === activeStation);
  });

  // Fetch columns lists for Kanban
  const getColumnTickets = (status: KitchenTicketStatus) => {
    return filteredTickets.filter((t) => {
      if (t.status !== status) return false;
      // Auto-Archive rule: completed tickets older than 10 mins (600 seconds) are hidden to prevent clutter
      if (status === 'completed' && t.elapsedSeconds > 600) return false;
      return true;
    });
  };

  const handleAcceptAllPending = () => {
    const pendingTickets = tickets.filter((t) => t.status === 'pending');
    if (pendingTickets.length === 0) {
      toast.info('No pending KOTs to accept');
      return;
    }
    pendingTickets.forEach((t) => updateTicketStatus(t.id, 'preparing'));
    toast.success(`Accepted and cooking ${pendingTickets.length} new KOTs!`);
  };

  return (
    <div className={`min-h-screen p-4 flex flex-col gap-5 select-none transition-colors duration-300 ${
      isDarkTheme ? 'bg-slate-950 text-white' : 'bg-brandBg text-slate-800'
    }`}>
      
      {/* 1. New Order Visual Flash Banner */}
      {showNewOrderFlash && latestNewOrder && (
        <div className="fixed inset-x-0 top-0 bg-red-600 text-white font-black text-center py-5 shadow-2xl z-50 flex flex-col items-center justify-center gap-1.5 animate-slideDown select-none border-b-4 border-red-800">
          <div className="flex items-center gap-2">
            <Bell className="w-6 h-6 animate-bounce text-yellow-300" />
            <span className="text-[20px] uppercase tracking-widest font-black animate-pulse text-yellow-300">
              ⚠️ NEW KOT RECEIVED ⚠️
            </span>
          </div>
          <span className="text-[24px] uppercase font-black tracking-wide">
            TABLE {latestNewOrder.tableName} • ORDER #{latestNewOrder.orderNumber}
          </span>
        </div>
      )}

      {/* 2. Visual header & station chips */}
      <KitchenHeader
        isDark={isDarkTheme}
        onToggleTheme={() => setThemeToggle(!isDarkTheme)}
      />

      {/* 3. Dashboard KPI metrics row */}
      <KitchenDashboardSummary isDark={isDarkTheme} />

      {/* ======================================================== */}
      {/* A. DESKTOP KANBAN DISPLAY (1200px+): 4-Column Board       */}
      {/* ======================================================== */}
      {isDesktop && (
        <div className="grid grid-cols-12 gap-5 flex-1 items-stretch">
          
          {/* Main Board Kanban Grid (9 columns) */}
          <div className="col-span-9 grid grid-cols-4 gap-5 items-stretch h-[calc(100vh-21rem)] overflow-hidden">
            {([
              { id: 'pending', label: 'Pending KOT', color: 'bg-slate-500/10 text-slate-400' },
              { id: 'preparing', label: 'Cooking Now', color: 'bg-secondary/15 text-secondary' },
              { id: 'ready', label: 'Marked Ready', color: 'bg-success/10 text-success' },
              { id: 'completed', label: 'Served & Closed', color: 'bg-white/5 text-textColor-muted' },
            ] as const).map((col) => {
              const colTickets = getColumnTickets(col.id);
              return (
                <div 
                  key={col.id}
                  className={`rounded-2xl p-3.5 flex flex-col gap-3 h-full border ${
                    isDarkTheme ? 'bg-slate-900/60 border-white/5' : 'bg-white border-primary/5 shadow-sm'
                  }`}
                >
                  {/* Column Header title with quantity counts */}
                  <div className="flex flex-col gap-1.5 pb-2.5 border-b border-primary/5 shrink-0 select-none">
                    <div className="flex justify-between items-center">
                      <span className="text-[11.5px] font-black uppercase tracking-wider text-textColor">
                        {col.label} ({colTickets.length})
                      </span>
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-lg ${col.color}`}>
                        {col.id}
                      </span>
                    </div>
                    {/* Live Queue progress visualization */}
                    {col.id !== 'completed' && (
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="font-mono text-primary text-[11px] tracking-tight leading-none">
                          {'■'.repeat(Math.min(colTickets.length, 8))}
                          {'□'.repeat(Math.max(0, 8 - colTickets.length))}
                        </span>
                        <span className="text-[8.5px] font-black text-textColor-muted opacity-75">
                          {colTickets.length}/8 Queue
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Cards scroll area */}
                  <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1 scrollbar-thin">
                    {colTickets.map((ticket) => (
                      <KitchenOrderCard
                        key={ticket.id}
                        ticket={ticket}
                        isDark={isDarkTheme}
                      />
                    ))}

                    {colTickets.length === 0 && (
                      <div className="my-auto text-center flex flex-col items-center justify-center gap-2 select-none text-textColor-light/40">
                        <span className="text-xl">💤</span>
                        <p className="text-[9px] font-bold uppercase tracking-wider">Queue Empty</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Sidebar Widgets: Chef leaderboards, throughput, and timeline (3 columns) */}
          <div className="col-span-3 flex flex-col gap-4 overflow-y-auto pr-1 h-[calc(100vh-21rem)] scrollbar-thin select-none">
            <ChefPerformancePanel isDark={isDarkTheme} />
            <KitchenThroughputChart isDark={isDarkTheme} />
            <KitchenActivityTimeline isDark={isDarkTheme} />
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* B. TABLET MOUNTED DISPLAY (768px - 1199px): 2-Column Board */}
      {/* ======================================================== */}
      {isTablet && (
        <div className="flex flex-col gap-5 flex-1">
          {/* Header Action to accept pending since pending is hidden */}
          {tickets.filter((t) => t.status === 'pending').length > 0 && (
            <div className="bg-primary/10 border border-primary/15 rounded-2xl p-3 flex justify-between items-center px-5 animate-pulse-subtle">
              <span className="text-xs font-black text-textColor">
                🛎️ {tickets.filter((t) => t.status === 'pending').length} New Pending KOTs waiting to cook
              </span>
              <button
                onClick={handleAcceptAllPending}
                className="h-10 px-4 bg-primary text-white text-[10px] font-black uppercase rounded-xl hover:bg-primary-dark shadow-sm flex items-center gap-1.5 transition-colors"
              >
                <span>Accept &amp; Cook All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-5 h-[calc(100vh-22rem)]">
            {/* Column 1: Preparing */}
            <div className={`rounded-2xl p-4 flex flex-col gap-3 h-full border ${
              isDarkTheme ? 'bg-slate-900/60 border-white/5' : 'bg-white border-primary/5 shadow-sm'
            }`}>
                <div className="flex flex-col gap-1 border-b border-primary/5 pb-2.5 shrink-0">
                  <span className="text-[12px] font-black uppercase tracking-wider text-textColor">
                    👨🍳 Cooking Queue ({getColumnTickets('preparing').length})
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-mono text-primary text-[11px] tracking-tight leading-none">
                      {'■'.repeat(Math.min(getColumnTickets('preparing').length, 8))}
                      {'□'.repeat(Math.max(0, 8 - getColumnTickets('preparing').length))}
                    </span>
                    <span className="text-[8.5px] font-black text-textColor-muted opacity-75">
                      {getColumnTickets('preparing').length}/8 Queue
                    </span>
                  </div>
                </div>
              <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-5 scrollbar-thin">
                {getColumnTickets('preparing').map((ticket) => (
                  <KitchenOrderCard
                    key={ticket.id}
                    ticket={ticket}
                    isDark={isDarkTheme}
                  />
                ))}
              </div>
            </div>

            {/* Column 2: Ready */}
            <div className={`rounded-2xl p-4 flex flex-col gap-3 h-full border ${
              isDarkTheme ? 'bg-slate-900/60 border-white/5' : 'bg-white border-primary/5 shadow-sm'
            }`}>
                <div className="flex flex-col gap-1 border-b border-primary/5 pb-2.5 shrink-0">
                  <span className="text-[12px] font-black uppercase tracking-wider text-textColor">
                    🔔 Ready for Service ({getColumnTickets('ready').length})
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-mono text-primary text-[11px] tracking-tight leading-none">
                      {'■'.repeat(Math.min(getColumnTickets('ready').length, 8))}
                      {'□'.repeat(Math.max(0, 8 - getColumnTickets('ready').length))}
                    </span>
                    <span className="text-[8.5px] font-black text-textColor-muted opacity-75">
                      {getColumnTickets('ready').length}/8 Ready
                    </span>
                  </div>
                </div>
              <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-5 scrollbar-thin">
                {getColumnTickets('ready').map((ticket) => (
                  <KitchenOrderCard
                    key={ticket.id}
                    ticket={ticket}
                    isDark={isDarkTheme}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* C. MOBILE WORKFLOW DISPLAY (<768px): Swipe tabs list     */}
      {/* ======================================================== */}
      {isMobile && (
        <div className="flex flex-col gap-3 w-full">
          
          {/* Status Tabs chips */}
          <div className="flex gap-1 p-1 bg-brandBg/60 border border-primary/5 rounded-xl justify-between shrink-0">
            {([
              { id: 'pending', label: 'Pending' },
              { id: 'preparing', label: 'Cooking' },
              { id: 'ready', label: 'Ready' },
              { id: 'completed', label: 'Served' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setMobileTab(tab.id)}
                className={`flex-1 py-2 text-[10px] font-extrabold uppercase rounded-lg text-center transition-all ${
                  mobileTab === tab.id
                    ? 'bg-white text-primary shadow-sm border border-primary/5'
                    : 'text-textColor-light hover:text-primary'
                }`}
              >
                {tab.label} ({getColumnTickets(tab.id).length})
              </button>
            ))}
          </div>

          {/* Cards Deck */}
          <div className="flex flex-col gap-3">
            {getColumnTickets(mobileTab).map((ticket) => (
              <KitchenOrderCard
                key={ticket.id}
                ticket={ticket}
                isDark={isDarkTheme}
              />
            ))}

            {getColumnTickets(mobileTab).length === 0 && (
              <div className="py-20 text-center flex flex-col items-center justify-center gap-2">
                <span className="text-2xl">👨🍳</span>
                <p className="text-[10px] text-textColor-muted font-bold">This status queue is currently empty.</p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
export default KitchenKDSPage;
