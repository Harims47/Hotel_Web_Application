import React from 'react';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { useTableStore } from '../store/tableStore';
import { Grid, Layers } from 'lucide-react';

export const FloorSelector: React.FC = () => {
  const floors = useRestaurantStore((state) => state.floors);
  const activeFloorId = useTableStore((state) => state.activeFloorId);
  const setFloor = useTableStore((state) => state.setFloor);

  return (
    <div className="flex flex-col gap-2 select-none">
      <div className="flex items-center gap-1.5 text-textColor-muted">
        <Layers className="w-3.5 h-3.5 text-primary" />
        <span className="text-[9px] font-black uppercase tracking-wider">
          Dining Floor Selector
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {floors.map((floor) => {
          const isSelected = activeFloorId === floor.id;
          return (
            <button
              key={floor.id}
              onClick={() => setFloor(floor.id)}
              className={`px-4 py-2 rounded-xl text-[10.5px] font-extrabold transition-all border outline-none whitespace-nowrap shadow-sm ${
                isSelected
                  ? 'bg-primary text-white border-primary shadow-premium'
                  : 'bg-white text-slate-500 border-primary/10 hover:border-primary/20'
              }`}
            >
              {floor.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default FloorSelector;
