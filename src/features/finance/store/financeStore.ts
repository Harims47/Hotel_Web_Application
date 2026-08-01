import { create } from 'zustand';

export interface ExpenseItem {
  id: string;
  category: 'Utility Bills' | 'Rent' | 'Maintenance' | 'Cleaning' | 'Kitchen Supplies' | 'Fuel' | 'Marketing' | 'Miscellaneous';
  amount: number;
  description: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  enteredBy: string;
}

export interface SupplierInvoice {
  id: string;
  supplierName: string;
  amount: number;
  dueDate: string;
  status: 'Unpaid' | 'Paid' | 'Overdue';
  category: string;
}

export interface CashDrawerShift {
  id: string;
  shift: 'Morning' | 'Lunch' | 'Evening' | 'Night';
  openingBalance: number;
  cashReceived: number;
  cashPaid: number;
  expectedClosing: number;
  actualClosing: number;
  variance: number;
  status: 'Open' | 'Closed';
}

export interface FinanceState {
  activeBranch: 'Gandhipuram' | 'T. Nagar' | 'K.K. Nagar';
  activeTab: string;
  dateRange: 'today' | 'yesterday' | '7days' | '30days';
  
  // States
  expenses: ExpenseItem[];
  supplierInvoices: SupplierInvoice[];
  drawerShifts: CashDrawerShift[];
  
  // Actions
  setActiveBranch: (branch: 'Gandhipuram' | 'T. Nagar' | 'K.K. Nagar') => void;
  setActiveTab: (tab: string) => void;
  setDateRange: (range: 'today' | 'yesterday' | '7days' | '30days') => void;
  
  openDrawerShift: (shift: CashDrawerShift['shift'], openingBal: number) => void;
  closeDrawerShift: (id: string, actualClosing: number) => void;
  
  addExpense: (exp: Omit<ExpenseItem, 'id' | 'status'>) => void;
  approveExpense: (id: string) => void;
  rejectExpense: (id: string) => void;
  
  paySupplierInvoice: (id: string) => void;
}

const SEED_EXPENSES: ExpenseItem[] = [
  { id: 'EXP-101', category: 'Utility Bills', amount: 12500, description: 'Electricity bill Gandhipuram outlet.', date: '2026-07-29', status: 'Approved', enteredBy: 'Accountant Vignesh' },
  { id: 'EXP-102', category: 'Kitchen Supplies', amount: 8200, description: 'Emergency fresh vegetables delivery.', date: '2026-07-30', status: 'Pending', enteredBy: 'Chef Saravanan M.' },
  { id: 'EXP-103', category: 'Cleaning', amount: 3100, description: 'Disinfectant supplies replenishment.', date: '2026-07-30', status: 'Pending', enteredBy: 'Steward Selvan' },
  { id: 'EXP-104', category: 'Rent', amount: 45000, description: 'T. Nagar shop space lease installment.', date: '2026-07-28', status: 'Approved', enteredBy: 'Muthuvel S.' }
];

const SEED_INVOICES: SupplierInvoice[] = [
  { id: 'INV-401', supplierName: 'Sri Balaji Farms', amount: 18500, dueDate: '2026-07-31', status: 'Unpaid', category: 'Fresh Vegetables' },
  { id: 'INV-402', supplierName: 'Heritage Milk Distributors', amount: 12000, dueDate: '2026-07-27', status: 'Overdue', category: 'Dairy Products' },
  { id: 'INV-403', supplierName: 'Annapoorna Spice Center', amount: 9500, dueDate: '2026-08-04', status: 'Unpaid', category: 'Spices & Raw Grains' },
  { id: 'INV-404', supplierName: 'Tamil Nadu Poultry Mart', amount: 14200, dueDate: '2026-07-25', status: 'Overdue', category: 'Poultry & Meat' }
];

const SEED_DRAWER_SHIFTS: CashDrawerShift[] = [
  { id: 'SHF-901', shift: 'Morning', openingBalance: 5000, cashReceived: 18200, cashPaid: 1200, expectedClosing: 22000, actualClosing: 22000, variance: 0, status: 'Closed' },
  { id: 'SHF-902', shift: 'Lunch', openingBalance: 22000, cashReceived: 32400, cashPaid: 4500, expectedClosing: 49900, actualClosing: 49900, variance: 0, status: 'Closed' },
  { id: 'SHF-903', shift: 'Evening', openingBalance: 49900, cashReceived: 21500, cashPaid: 2100, expectedClosing: 69300, actualClosing: 69150, variance: -150, status: 'Open' }
];

export const useFinanceStore = create<FinanceState>((set, get) => {
  // Sync state with local storage
  if (!localStorage.getItem('sri_finance_expenses')) {
    localStorage.setItem('sri_finance_expenses', JSON.stringify(SEED_EXPENSES));
  }
  if (!localStorage.getItem('sri_finance_invoices')) {
    localStorage.setItem('sri_finance_invoices', JSON.stringify(SEED_INVOICES));
  }
  if (!localStorage.getItem('sri_finance_drawers')) {
    localStorage.setItem('sri_finance_drawers', JSON.stringify(SEED_DRAWER_SHIFTS));
  }

  const loadedExpenses = JSON.parse(localStorage.getItem('sri_finance_expenses') || '[]');
  const loadedInvoices = JSON.parse(localStorage.getItem('sri_finance_invoices') || '[]');
  const loadedDrawers = JSON.parse(localStorage.getItem('sri_finance_drawers') || '[]');

  return {
    activeBranch: 'Gandhipuram',
    activeTab: 'overview',
    dateRange: 'today',
    
    expenses: loadedExpenses,
    supplierInvoices: loadedInvoices,
    drawerShifts: loadedDrawers,

    setActiveBranch: (branch) => set({ activeBranch: branch }),
    setActiveTab: (tab) => set({ activeTab: tab }),
    setDateRange: (range) => set({ dateRange: range }),

    openDrawerShift: (shift, openingBal) => {
      const newShift: CashDrawerShift = {
        id: `SHF-${Math.round(Math.random() * 900 + 100)}`,
        shift,
        openingBalance: openingBal,
        cashReceived: 0,
        cashPaid: 0,
        expectedClosing: openingBal,
        actualClosing: 0,
        variance: 0,
        status: 'Open'
      };
      
      // Auto close any other open drawer shifts first
      const closedList = get().drawerShifts.map(s => {
        if (s.status === 'Open') {
          return { ...s, status: 'Closed' as const, actualClosing: s.expectedClosing, variance: 0 };
        }
        return s;
      });

      const updated = [...closedList, newShift];
      localStorage.setItem('sri_finance_drawers', JSON.stringify(updated));
      set({ drawerShifts: updated });
    },

    closeDrawerShift: (id, actualClosing) => {
      const updated = get().drawerShifts.map(s => {
        if (s.id === id) {
          const expected = s.openingBalance + s.cashReceived - s.cashPaid;
          return {
            ...s,
            status: 'Closed' as const,
            actualClosing,
            variance: actualClosing - expected
          };
        }
        return s;
      });
      localStorage.setItem('sri_finance_drawers', JSON.stringify(updated));
      set({ drawerShifts: updated });
    },

    addExpense: (exp) => {
      const newExp: ExpenseItem = {
        ...exp,
        id: `EXP-${Math.round(Math.random() * 900 + 100)}`,
        status: 'Pending'
      };
      const updated = [...get().expenses, newExp];
      localStorage.setItem('sri_finance_expenses', JSON.stringify(updated));
      set({ expenses: updated });
    },

    approveExpense: (id) => {
      const updated = get().expenses.map(e => {
        if (e.id === id) {
          // Adjust active drawer cash paid value if it was a cash transaction
          const openShift = get().drawerShifts.find(s => s.status === 'Open');
          if (openShift) {
            get().drawerShifts.map(s => {
              if (s.id === openShift.id) {
                s.cashPaid += e.amount;
                s.expectedClosing -= e.amount;
              }
              return s;
            });
            localStorage.setItem('sri_finance_drawers', JSON.stringify(get().drawerShifts));
          }
          return { ...e, status: 'Approved' as const };
        }
        return e;
      });
      localStorage.setItem('sri_finance_expenses', JSON.stringify(updated));
      set({ expenses: updated, drawerShifts: get().drawerShifts });
    },

    rejectExpense: (id) => {
      const updated = get().expenses.map(e => {
        if (e.id === id) {
          return { ...e, status: 'Rejected' as const };
        }
        return e;
      });
      localStorage.setItem('sri_finance_expenses', JSON.stringify(updated));
      set({ expenses: updated });
    },

    paySupplierInvoice: (id) => {
      const updated = get().supplierInvoices.map(inv => {
        if (inv.id === id) {
          // Cash paid adjustments
          const openShift = get().drawerShifts.find(s => s.status === 'Open');
          if (openShift) {
            get().drawerShifts.map(s => {
              if (s.id === openShift.id) {
                s.cashPaid += inv.amount;
                s.expectedClosing -= inv.amount;
              }
              return s;
            });
            localStorage.setItem('sri_finance_drawers', JSON.stringify(get().drawerShifts));
          }
          return { ...inv, status: 'Paid' as const };
        }
        return inv;
      });
      localStorage.setItem('sri_finance_invoices', JSON.stringify(updated));
      set({ supplierInvoices: updated, drawerShifts: get().drawerShifts });
    }
  };
});
