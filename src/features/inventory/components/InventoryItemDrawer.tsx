import React from 'react';
import { InventoryItem, TimelineActivity } from '../types/inventory';
import { useInventoryStore } from '../store/inventoryStore';
import { X, Calendar, Clock, AlertTriangle, Printer, Play, ShieldAlert, TrendingDown } from 'lucide-react';

interface InventoryItemDrawerProps {
  item: InventoryItem;
  onClose: () => void;
  onQuickAction: (actionType: 'adjust' | 'transfer' | 'waste') => void;
}

export const InventoryItemDrawer: React.FC<InventoryItemDrawerProps> = ({
  item,
  onClose,
  onQuickAction
}) => {
  const suppliers = useInventoryStore((state) => state.suppliers);
  const timeline = useInventoryStore((state) => state.timeline);

  const supplier = suppliers.find((s) => s.id === item.supplierId);
  const itemTimeline = timeline
    .filter((act) => act.itemId === item.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  // Usage calculators
  const daysRemaining = item.dailyUsageRate > 0 
    ? Math.max(0, Number((item.currentStock / item.dailyUsageRate).toFixed(1))) 
    : 99;

  const suggestedPurchaseQty = item.currentStock < item.minStock 
    ? Math.round(item.minStock * 2.5 - item.currentStock) 
    : 0;

  const getStatusBadge = (status: InventoryItem['status']) => {
    switch (status) {
      case 'healthy': return 'bg-success/15 text-success border border-success/20';
      case 'low': return 'bg-amber-500/10 text-amber-600 border border-amber-500/20';
      case 'critical': return 'bg-danger/10 text-danger border border-danger/25 animate-pulse';
      case 'out-of-stock': return 'bg-danger text-white border-none animate-pulse';
      default: return 'bg-slate-50 text-slate-500';
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-[370px] bg-white border-l border-primary/10 shadow-premium z-50 flex flex-col justify-between select-none animate-slideInRight">
      
      {/* Header */}
      <div className="h-16 border-b border-primary/10 flex items-center justify-between px-5 shrink-0">
        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-textColor">
            {item.name}
          </h3>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5 uppercase">
            SKU: {item.sku} • Barcode: {item.barcode}
          </p>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-primary/5 text-textColor-muted flex items-center justify-center outline-none"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Body scroll area */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4.5 scrollbar-thin">
        
        {/* Core Stats widget */}
        <div className="bg-slate-50 border border-primary/5 rounded-2xl p-4 flex flex-col gap-2 leading-none">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase text-textColor-muted">Stock Level Status</span>
            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${getStatusBadge(item.status)}`}>
              {item.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-2">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-bold text-textColor-light">Current Stock</span>
              <p className="text-base font-black text-slate-800">
                {item.currentStock} {item.unit}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-bold text-textColor-light">Minimum Threshold</span>
              <p className="text-base font-black text-slate-500">
                {item.minStock} {item.unit}
              </p>
            </div>
          </div>
        </div>

        {/* AI Suggestions / usage indicators */}
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex flex-col gap-3">
          <span className="text-[9px] font-black uppercase text-primary tracking-wider block">
            🤖 Stock Longevity & Ordering
          </span>

          <div className="grid grid-cols-2 gap-3.5 text-[10px] font-bold text-textColor-light">
            <div className="flex flex-col gap-0.5">
              <span>Average Daily Usage</span>
              <span className="text-slate-800 font-extrabold">{item.dailyUsageRate} {item.unit}/day</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span>Stock Remaining</span>
              <span className={`font-black ${daysRemaining < 3 ? 'text-danger' : 'text-slate-800'}`}>
                {daysRemaining} days
              </span>
            </div>
          </div>

          {suggestedPurchaseQty > 0 ? (
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[10px] font-bold text-amber-600 flex items-start gap-1.5 leading-snug">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
              <div>
                <strong>Reorder Alert:</strong> Suggested purchase of <strong>{suggestedPurchaseQty} {item.unit}</strong> to cover min stock.
              </div>
            </div>
          ) : (
            <div className="p-3 bg-success/10 border border-success/20 rounded-xl text-[10px] font-bold text-success flex items-start gap-1.5 leading-snug">
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>Healthy Stock:</strong> Stock levels are currently sufficient for operations.
              </div>
            </div>
          )}
        </div>

        {/* Supplier details info */}
        <div className="flex flex-col gap-1.5 text-xs font-semibold">
          <span className="text-[9px] font-black uppercase text-textColor-muted">Supplier Details</span>
          <div className="bg-white border border-primary/10 rounded-xl p-3 flex flex-col gap-1.5 leading-none">
            <p className="font-extrabold text-slate-800">{supplier?.name || 'N/A'}</p>
            <p className="text-[9.5px] text-textColor-light">GST: {supplier?.gstNumber}</p>
            <p className="text-[9.5px] text-textColor-light">Avg Delivery Lead Time: {supplier?.avgDeliveryHrs} hrs</p>
          </div>
        </div>

        {/* Stock timeline activities */}
        <div className="flex flex-col gap-2 select-none">
          <span className="text-[9px] font-black uppercase text-textColor-muted">Stock Transaction History</span>
          {itemTimeline.length > 0 ? (
            <div className="relative border-l border-primary/15 ml-3 pl-4 flex flex-col gap-3 py-1 mt-1">
              {itemTimeline.map((act) => (
                <div key={act.id} className="relative">
                  <div className="absolute -left-[20px] top-1 w-2 h-2 rounded-full bg-primary border border-white" />
                  <div className="flex justify-between text-[10px] leading-none">
                    <span className="font-extrabold text-textColor-light">
                      {new Date(act.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short' })}
                    </span>
                    <span className={`font-black ${act.qty > 0 ? 'text-success' : 'text-danger'}`}>
                      {act.qty > 0 ? '+' : ''}{act.qty} {item.unit}
                    </span>
                  </div>
                  <p className="text-[9px] text-textColor-muted mt-1 font-semibold">{act.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[10px] text-textColor-light font-bold italic">No transactions found.</p>
          )}
        </div>

      </div>

      {/* Footer Quick Actions */}
      <div className="h-20 border-t border-primary/10 px-5 flex items-center gap-2.5 bg-slate-50 shrink-0 select-none">
        <button 
          onClick={() => onQuickAction('adjust')}
          className="flex-1 h-10 bg-white border border-primary/10 hover:bg-slate-50 text-textColor rounded-xl text-[9px] font-black uppercase tracking-wider outline-none"
        >
          🔧 Adjust
        </button>
        <button 
          onClick={() => onQuickAction('transfer')}
          className="flex-1 h-10 bg-white border border-primary/10 hover:bg-slate-50 text-textColor rounded-xl text-[9px] font-black uppercase tracking-wider outline-none"
        >
          🔄 Transfer
        </button>
        <button 
          onClick={() => onQuickAction('waste')}
          className="flex-1 h-10 bg-red-50 border border-danger/10 hover:bg-red-100 text-danger rounded-xl text-[9px] font-black uppercase tracking-wider outline-none"
        >
          🗑️ Waste
        </button>
      </div>

    </div>
  );
};
export default InventoryItemDrawer;
