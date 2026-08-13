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
  cashReceived: number;   // Physical cash sales only
  upiReceived: number;    // UPI/digital sales
  cardReceived: number;   // Card terminal sales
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

const SEED_EXPENSES: ExpenseItem[] = [];

const SEED_INVOICES: SupplierInvoice[] = [];

const SEED_DRAWER_SHIFTS: CashDrawerShift[] = [
  { id: 'SHF-903', shift: 'Morning', openingBalance: 0, cashReceived: 0, cashPaid: 0, expectedClosing: 0, actualClosing: 0, variance: 0, status: 'Open', upiReceived: 0, cardReceived: 0 }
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
        upiReceived: 0,
        cardReceived: 0,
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
