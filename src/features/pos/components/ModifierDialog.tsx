import React, { useState } from 'react';
import { CartItem, Modifier } from '../types/pos';
import { useMenuStore } from '../../menu/store/menuStore';
import { Button } from '../../../components/ui/button';
import { X, Check } from 'lucide-react';

interface ModifierDialogProps {
  item: CartItem;
  onClose: () => void;
  onUpdate: (modifiers: Modifier[], notes: string) => void;
}

const PRESET_NOTES = [
  'No Salt',
  'Less Oil',
  'Extra Crispy',
  'Spicy',
  'No Sugar',
  'Extra Sambar',
];

export const ModifierDialog: React.FC<ModifierDialogProps> = ({
  item,
  onClose,
  onUpdate,
}) => {
  const foodItems = useMenuStore((state) => state.foodItems);
  
  // Find modifiers configured specifically on this item in Menu Management
  const matchedItem = foodItems.find((f) => f.id === item.id);
  const itemModifiers = matchedItem && matchedItem.modifiers.length > 0 
    ? matchedItem.modifiers 
    : [
        { id: 'mod-1', name: 'Extra Ghee', price: 20, available: true },
        { id: 'mod-2', name: 'Extra Chutney', price: 0, available: true },
        { id: 'mod-3', name: 'Less Spice', price: 0, available: true },
        { id: 'mod-4', name: 'No Onion', price: 0, available: true },
        { id: 'mod-5', name: 'Parcel packing', price: 10, available: true },
      ];

  const [selectedMods, setSelectedMods] = useState<Modifier[]>(
    item.selectedModifiers.map((m) => {
      // Map to ensure it has available attribute
      return { id: m.id, name: m.name, price: m.price, available: true };
    })
  );
  const [notes, setNotes] = useState(item.notes);

  const handleToggleModifier = (mod: any) => {
    const parsedMod = { id: mod.id, name: mod.name, price: mod.price, available: true };
    if (selectedMods.some((m) => m.id === mod.id)) {
      setSelectedMods(selectedMods.filter((m) => m.id !== mod.id));
    } else {
      setSelectedMods([...selectedMods, parsedMod]);
    }
  };

  const handlePresetNoteClick = (note: string) => {
    const trimmed = notes.trim();
    if (trimmed.includes(note)) {
      setNotes(trimmed.replace(note, '').replace(/,\s*,/g, ',').replace(/^,\s*|,\s*$/g, '').trim());
    } else {
      setNotes(trimmed ? `${trimmed}, ${note}` : note);
    }
  };

  const handleSave = () => {
    onUpdate(selectedMods, notes);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn select-none">
      <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-md overflow-hidden animate-scaleIn">
        <div className="flex justify-between items-center p-4 border-b border-primary/5">
          <div>
            <h4 className="text-sm font-extrabold text-textColor">{item.name}</h4>
            <p className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted mt-0.5">
              Customize Item Modifiers
            </p>
          </div>
          <button onClick={onClose} className="text-textColor-light hover:text-primary outline-none">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-5">
          {/* Modifiers List */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Add-Ons & Portions
            </span>
            <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
              {itemModifiers.map((mod) => {
                const isChecked = selectedMods.some((m) => m.id === mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleToggleModifier(mod)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all text-left outline-none ${
                      isChecked
                        ? 'border-primary bg-primary/5 text-textColor shadow-sm'
                        : 'border-primary/10 bg-transparent text-textColor-muted hover:bg-primary-50/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-all ${
                        isChecked ? 'bg-primary border-primary text-white' : 'border-primary/20'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className="text-xs font-bold">{mod.name}</span>
                    </div>
                    {mod.price > 0 && (
                      <span className="text-xs font-extrabold text-primary">
                        +₹{mod.price}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kitchen Instructions */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Special Chef Notes
            </span>
            <input
              type="text"
              placeholder="e.g. Extra Crispy, Spicy..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-primary/10 focus:outline-none focus:border-primary/30 h-10 shadow-sm"
            />
            
            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 mt-1">
              {PRESET_NOTES.map((note) => {
                const isActive = notes.includes(note);
                return (
                  <button
                    key={note}
                    type="button"
                    onClick={() => handlePresetNoteClick(note)}
                    className={`px-2.5 py-1.5 rounded-lg text-[9px] font-extrabold transition-all border outline-none ${
                      isActive
                        ? 'bg-primary/15 border-primary/25 text-primary'
                        : 'bg-[#FFF8F2]/35 border-primary/5 text-textColor-muted hover:border-primary/15'
                    }`}
                  >
                    {note}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Settle Action */}
          <div className="flex gap-2 pt-3 border-t border-primary/5">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-xl h-10.5 font-extrabold text-xs"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 rounded-xl h-10.5 font-extrabold text-xs bg-primary text-white hover:bg-primary-dark"
            >
              Save Customizations
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
