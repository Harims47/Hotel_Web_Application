import React, { useState } from 'react';
import { useRestaurantStore } from '../store/restaurantStore';
import { KitchenConfig, PrinterConfig } from '../types/setup';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';
import { Plus, Edit2, Trash2, Printer, Flame, X } from 'lucide-react';

export const KitchensTab: React.FC = () => {
  const kitchens = useRestaurantStore((state) => state.kitchens);
  const addKitchen = useRestaurantStore((state) => state.addKitchen);
  const updateKitchen = useRestaurantStore((state) => state.updateKitchen);
  const deleteKitchen = useRestaurantStore((state) => state.deleteKitchen);

  const printers = useRestaurantStore((state) => state.printers);
  const addPrinter = useRestaurantStore((state) => state.addPrinter);
  const updatePrinter = useRestaurantStore((state) => state.updatePrinter);
  const deletePrinter = useRestaurantStore((state) => state.deletePrinter);

  // Modals management
  const [activeModal, setActiveModal] = useState<'kitchen' | 'printer' | null>(null);
  const [editingKitchen, setEditingKitchen] = useState<KitchenConfig | null>(null);
  const [editingPrinter, setEditingPrinter] = useState<PrinterConfig | null>(null);

  // Kitchen form state
  const [kName, setKName] = useState('');
  const [kPrinter, setKPrinter] = useState('');

  // Printer form state
  const [pName, setPName] = useState('');
  const [pType, setPType] = useState<'kitchen' | 'billing' | 'bar'>('kitchen');

  // Kitchen Save
  const handleKitchenSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kName.trim()) {
      toast.error('Kitchen name is required');
      return;
    }

    const kitchenData: KitchenConfig = {
      id: editingKitchen?.id || `kit-${Math.random().toString(36).substr(2, 9)}`,
      name: kName.trim(),
      printerId: kPrinter || undefined,
    };

    if (editingKitchen) {
      updateKitchen(editingKitchen.id, kitchenData);
      toast.success('Kitchen details updated successfully!');
    } else {
      addKitchen(kitchenData);
      toast.success('Kitchen created successfully!');
    }
    setActiveModal(null);
  };

  // Printer Save
  const handlePrinterSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) {
      toast.error('Printer name is required');
      return;
    }

    const printerData: PrinterConfig = {
      id: editingPrinter?.id || `pr-${Math.random().toString(36).substr(2, 9)}`,
      name: pName.trim(),
      type: pType,
    };

    if (editingPrinter) {
      updatePrinter(editingPrinter.id, printerData);
      toast.success('Printer configuration updated successfully!');
    } else {
      addPrinter(printerData);
      toast.success('Printer added successfully!');
    }
    setActiveModal(null);
  };

  const openAddKitchen = () => {
    setEditingKitchen(null);
    setKName('');
    setKPrinter(printers[0]?.id || '');
    setActiveModal('kitchen');
  };

  const openEditKitchen = (k: KitchenConfig) => {
    setEditingKitchen(k);
    setKName(k.name);
    setKPrinter(k.printerId || '');
    setActiveModal('kitchen');
  };

  const openAddPrinter = () => {
    setEditingPrinter(null);
    setPName('');
    setPType('kitchen');
    setActiveModal('printer');
  };

  const openEditPrinter = (p: PrinterConfig) => {
    setEditingPrinter(p);
    setPName(p.name);
    setPType(p.type);
    setActiveModal('printer');
  };

  const deleteKitchenConfirm = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteKitchen(id);
      toast.success('Kitchen setup removed');
    }
  };

  const deletePrinterConfirm = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete printer ${name}?`)) {
      deletePrinter(id);
      toast.success('Printer configuration removed');
    }
  };

  const getPrinterName = (pId?: string) => {
    return printers.find((p) => p.id === pId)?.name || 'No Printer Mapped';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 select-none animate-fadeIn">
      {/* Kitchen Setup Section */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-base font-extrabold text-textColor flex items-center gap-2">
              <Flame className="w-5 h-5 text-primary" />
              <span>Kitchen Stations</span>
            </h3>
            <p className="text-xs text-textColor-muted mt-0.5">
              Set up operational kitchens and map their ticket printers.
            </p>
          </div>
          <Button
            size="sm"
            onClick={openAddKitchen}
            className="rounded-xl h-9 text-xs"
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Station
          </Button>
        </div>

        <div className="space-y-3">
          {kitchens.map((k) => (
            <div
              key={k.id}
              className="bg-white p-4 rounded-2xl border border-primary/10 flex items-center justify-between shadow-premium hover:shadow-premium-hover transition-all duration-200"
            >
              <div>
                <p className="text-xs font-bold text-textColor">{k.name}</p>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-textColor-light mt-1.5">
                  <Printer className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Mapped to: {getPrinterName(k.printerId)}</span>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => openEditKitchen(k)}
                  className="p-2 border border-primary/10 rounded-lg hover:bg-primary/5 text-textColor-muted hover:text-primary transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => deleteKitchenConfirm(k.id, k.name)}
                  className="p-2 border border-primary/10 rounded-lg hover:bg-danger/5 text-textColor-light hover:text-danger transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Printer Configuration Section */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-base font-extrabold text-textColor flex items-center gap-2">
              <Printer className="w-5 h-5 text-primary" />
              <span>Hardware Mapping</span>
            </h3>
            <p className="text-xs text-textColor-muted mt-0.5">
              Add thermal KOT printers, bar ticket, and receipt printers.
            </p>
          </div>
          <Button
            size="sm"
            onClick={openAddPrinter}
            className="rounded-xl h-9 text-xs"
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Printer
          </Button>
        </div>

        <div className="space-y-3">
          {printers.map((p) => (
            <div
              key={p.id}
              className="bg-white p-4 rounded-2xl border border-primary/10 flex items-center justify-between shadow-premium hover:shadow-premium-hover transition-all duration-200"
            >
              <div>
                <p className="text-xs font-bold text-textColor">{p.name}</p>
                <span className="text-[8px] font-extrabold bg-primary/10 text-primary px-2 py-0.5 rounded tracking-wider uppercase inline-block mt-2">
                  {p.type} Printer
                </span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => openEditPrinter(p)}
                  className="p-2 border border-primary/10 rounded-lg hover:bg-primary/5 text-textColor-muted hover:text-primary transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => deletePrinterConfirm(p.id, p.name)}
                  className="p-2 border border-primary/10 rounded-lg hover:bg-danger/5 text-textColor-light hover:text-danger transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kitchen Modal */}
      {activeModal === 'kitchen' && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-md overflow-hidden animate-scaleIn">
            <div className="flex justify-between items-center p-4 border-b border-primary/5">
              <h4 className="text-sm font-extrabold text-textColor">
                {editingKitchen ? 'Edit Kitchen Station' : 'Add Kitchen Station'}
              </h4>
              <button onClick={() => setActiveModal(null)} className="text-textColor-light hover:text-primary">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleKitchenSave} className="p-5 flex flex-col gap-4">
              <Input
                label="Kitchen Station Name"
                value={kName}
                onChange={(e) => setKName(e.target.value)}
                placeholder="e.g. South Indian Dosa Counter"
                required
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
                  Assign KOT Thermal Printer
                </label>
                <select
                  value={kPrinter}
                  onChange={(e) => setKPrinter(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-primary/10 bg-white text-xs font-semibold text-textColor focus:outline-none focus:border-primary/30"
                >
                  <option value="">No Printer (Disabled)</option>
                  {printers.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      {pr.name} ({pr.type.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-primary/5">
                <Button type="button" variant="outline" onClick={() => setActiveModal(null)} className="rounded-xl h-11">
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark">
                  Save Station
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printer Modal */}
      {activeModal === 'printer' && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-md overflow-hidden animate-scaleIn">
            <div className="flex justify-between items-center p-4 border-b border-primary/5">
              <h4 className="text-sm font-extrabold text-textColor">
                {editingPrinter ? 'Edit Printer' : 'Add Printer'}
              </h4>
              <button onClick={() => setActiveModal(null)} className="text-textColor-light hover:text-primary">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handlePrinterSave} className="p-5 flex flex-col gap-4">
              <Input
                label="Printer Connection Name"
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                placeholder="e.g. Epson TM-T88VI (Kitchen)"
                required
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
                  Printer Station Type
                </label>
                <div className="flex gap-2">
                  {(['billing', 'kitchen', 'bar'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setPType(t)}
                      className={`flex-1 py-2 text-[10px] uppercase font-bold rounded-lg border transition-all duration-150 ${
                        pType === t
                          ? 'border-primary bg-primary/5 text-primary shadow-sm'
                          : 'border-primary/10 hover:bg-primary/5 text-textColor-muted'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-primary/5">
                <Button type="button" variant="outline" onClick={() => setActiveModal(null)} className="rounded-xl h-11">
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark">
                  Save Printer
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
