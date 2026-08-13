import React, { useState } from 'react';
import { useReportsStore, ReportTemplate } from '../store/reportsStore';
import { Landmark, ArrowUpRight, Search, Sliders, FileText, CheckCircle, RefreshCw, Star, Download, Printer } from 'lucide-react';
import { toast } from 'sonner';

export const ReportViewer: React.FC = () => {
  const { availableReports, selectedReportId, setSelectedReportId, toggleSavedReport, logExport } = useReportsStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Executive');

  const [dateRange, setDateRange] = useState('Today');
  const [department, setDepartment] = useState('All');

  const categories = [
    'Executive', 'Sales', 'Kitchen', 'Reservations', 'Inventory', 'Purchasing', 'Finance', 'Staff', 'CRM', 'Administration'
  ];

  const activeReport = availableReports.find(r => r.id === selectedReportId) || availableReports[0];

  const filteredReports = availableReports.filter(r =>
    r.category === selectedCategory &&
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveFilter = () => {
    toast.success(`Configuration saved: "${activeReport.name} [${dateRange} - ${department}]" pinned to Favorites.`);
  };

  const handleDownload = (format: 'PDF' | 'Excel' | 'CSV') => {
    logExport({
      reportName: activeReport.name,
      format
    });

    toast.success(
      <div className="flex flex-col gap-1">
        <span className="font-black text-xs text-slate-805 uppercase tracking-wider block">
          Generating Export Spooler
        </span>
        <span className="text-[9.5px] text-textColor font-medium">
          Downloading "{activeReport.name}.{format.toLowerCase()}" (1.4 MB)
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn text-textColor">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left sidebar category selector */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-white border border-primary/10 rounded-2xl p-4 shadow-sm flex flex-col gap-3">
            <span className="text-[9px] font-black uppercase text-textColor-muted tracking-wider block">Report Categories</span>
            
            <div className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    const firstOfCat = availableReports.find(r => r.category === cat);
                    if (firstOfCat) setSelectedReportId(firstOfCat.id);
                  }}
                  className={`w-full text-left px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all ${
                    selectedCategory === cat
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white text-textColor-muted hover:text-textColor'
                  }`}
                >
                  {cat} Reports
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right workspace report details */}
        <div className="lg:col-span-9 flex flex-col gap-5">
          {/* Header select item list in category */}
          <div className="bg-white border border-primary/10 rounded-2xl p-4 shadow-sm flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-black uppercase text-textColor-muted shrink-0">Choose Report File:</span>
            <div className="flex flex-wrap gap-1.5">
              {filteredReports.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedReportId(r.id)}
                  className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wider rounded-lg border transition-all ${
                    selectedReportId === r.id
                      ? 'bg-primary/5 text-primary border-primary/20'
                      : 'bg-white border-primary/10 text-textColor-muted hover:text-textColor'
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>

          {activeReport && (
            <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-5">
              
              {/* Report title and Star button */}
              <div className="flex justify-between items-start border-b border-primary/5 pb-3">
                <div>
                  <h4 className="text-sm font-black text-slate-805 leading-none">{activeReport.name}</h4>
                  <p className="text-[9px] text-textColor-muted font-bold mt-1.5 uppercase tracking-wide">
                    Category: {activeReport.category} | Description: {activeReport.desc}
                  </p>
                </div>
                <button
                  onClick={() => {
                    toggleSavedReport(activeReport.id);
                    toast.success(
                      activeReport.starred
                        ? `Removed "${activeReport.name}" from saved reports shortcuts.`
                        : `Saved "${activeReport.name}" to reports shortcuts panel.`
                    );
                  }}
                  className="w-8 h-8 rounded-xl bg-slate-50 border border-primary/10 flex items-center justify-center text-amber-500 outline-none hover:bg-slate-100"
                  title="Bookmark config"
                >
                  <Star className={`w-4 h-4 ${activeReport.starred ? 'fill-amber-500' : ''}`} />
                </button>
              </div>

              {/* Filters console */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-primary/5 pb-4 text-[10px] font-bold text-textColor-light uppercase">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[8.5px] font-black text-textColor-muted">Date Filter</label>
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
                  >
                    <option value="Today">Today</option>
                    <option value="Yesterday">Yesterday</option>
                    <option value="7days">Last 7 Days</option>
                    <option value="30days">Last 30 Days</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[8.5px] font-black text-textColor-muted">Department Branch</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
                  >
                    <option value="All">All Departments</option>
                    <option value="Kitchen">Kitchen Unit</option>
                    <option value="Billing">Billing Cashiers</option>
                    <option value="Service">Service Waiters</option>
                  </select>
                </div>


              </div>

              {/* Printable sheet — live data for Sales reports, static for others */}
              <div className="border border-primary/5 bg-[#FFF8F2]/30 rounded-2xl p-5 min-h-[160px] flex flex-col justify-between font-mono text-[9px] text-slate-700 leading-relaxed uppercase select-none">
                {(() => {
                  // For Sales and Finance category reports, render live POS data
                  const isLiveReport = activeReport.category === 'Sales' || activeReport.category === 'Finance' || activeReport.category === 'Executive';
                  
                  if (!isLiveReport) {
                    return (
                      <div>
                        <span className="text-[10px] font-black block border-b border-primary/5 pb-2 text-slate-805">
                          --- SRI ANNAPOORNA RESTAURANT OS ---
                        </span>
                        <span className="block mt-3">REPORT TYPE: {activeReport.name}</span>
                        <span className="block mt-1">DATE FILTER: {dateRange} | DEPT: {department}</span>
                        <span className="block mt-1">BRANCH LOCATION: GANDHIPURAM HQ</span>
                        <span className="block border-t border-dashed border-slate-300 pt-3 mt-4">
                          Report data available after module configuration.
                        </span>
                      </div>
                    );
                  }

                  // Live aggregation from completed POS transactions
                  let orders: any[] = [];
                  try { orders = JSON.parse(localStorage.getItem('dineflow_recent_orders') || '[]'); } catch {}
                  const completed = orders.filter((o: any) => o.status === 'completed');
                  const totalRevenue = completed.reduce((s: number, o: any) => s + (o.total || 0), 0);
                  const cashTotal = completed.filter((o: any) => (o.financeChannel || o.paymentMethod || '') === 'cash').reduce((s: number, o: any) => s + (o.total || 0), 0);
                  const upiTotal = completed.filter((o: any) => (o.financeChannel || o.paymentMethod || '') === 'upi').reduce((s: number, o: any) => s + (o.total || 0), 0);
                  const cardTotal = completed.filter((o: any) => (o.financeChannel || o.paymentMethod || '') === 'card').reduce((s: number, o: any) => s + (o.total || 0), 0);
                  const avgTicket = completed.length > 0 ? Math.round(totalRevenue / completed.length) : 0;
                  const now = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

                  return (
                    <div className="flex flex-col gap-0">
                      <span className="text-[10px] font-black block border-b border-primary/5 pb-2 text-slate-805">
                        --- SRI ANNAPOORNA RESTAURANT OS ---
                      </span>
                      <span className="block mt-3">REPORT TYPE: {activeReport.name}</span>
                      <span className="block mt-1">DATE FILTER: {dateRange} | GENERATED: {now}</span>
                      <span className="block border-t border-dashed border-slate-300 pt-3 mt-4">
                        COMPLETED ORDERS     : {completed.length}
                      </span>
                      <span className="block mt-1">
                        TOTAL REVENUE        : RS. {Math.round(totalRevenue).toLocaleString('en-IN')}
                      </span>
                      <span className="block border-t border-dashed border-slate-300 pt-2 mt-2">
                        CASH PAYMENTS        : RS. {Math.round(cashTotal).toLocaleString('en-IN')}
                      </span>
                      <span className="block mt-1">
                        UPI / DIGITAL        : RS. {Math.round(upiTotal).toLocaleString('en-IN')}
                      </span>
                      <span className="block mt-1">
                        CARD TERMINALS       : RS. {Math.round(cardTotal).toLocaleString('en-IN')}
                      </span>
                      <span className="block border-t border-dashed border-slate-300 pt-2 mt-2">
                        AVERAGE TICKET SIZE  : RS. {avgTicket.toLocaleString('en-IN')}
                      </span>
                      {completed.length === 0 && (
                        <span className="block mt-3 text-textColor-muted">
                          NO COMPLETED TRANSACTIONS YET. COMPLETE A POS ORDER TO SEE LIVE DATA.
                        </span>
                      )}
                    </div>
                  );
                })()}

                <span className="text-[7.5px] text-textColor-muted font-bold block mt-6 text-right">
                  Live data — compiled from POS transactions
                </span>
              </div>



            </div>
          )}

        </div>

      </div>
    </div>
  );
};
