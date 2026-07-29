import React from 'react';
import { Plus, Receipt, Calendar, ShoppingCart, IndianRupee, UserPlus } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';

export const QuickActionsBar: React.FC = () => {
  const actions = [
    { label: 'New Order', icon: Receipt, action: () => toast.success('Simulated action: Redirecting to POS (Module 3)...') },
    { label: 'Reservation', icon: Calendar, action: () => toast.success('Simulated action: Opening Reservation Manager (Module 7)...') },
    { label: 'Purchase', icon: ShoppingCart, action: () => toast.info('Simulated action: Opening Stock Procurement (Module 9)...') },
    { label: 'Expense', icon: IndianRupee, action: () => toast.info('Simulated action: Opening Cash Book Ledger (Module 12)...') },
    { label: 'Customer', icon: UserPlus, action: () => toast.success('Simulated action: Opening CRM Panel (Module 15)...') },
  ];

  return (
    <div className="bg-white p-4 rounded-2xl border border-primary/10 shadow-premium flex flex-wrap gap-2.5 items-center justify-between">
      <div className="flex flex-col select-none">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-textColor-muted">
          Quick Workstation Actions
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map((act) => (
          <Button
            key={act.label}
            variant="outline"
            size="sm"
            leftIcon={<act.icon className="w-3.5 h-3.5 text-primary" />}
            onClick={act.action}
            className="rounded-lg h-9 text-xs font-extrabold"
          >
            {act.label}
          </Button>
        ))}
      </div>
    </div>
  );
};
