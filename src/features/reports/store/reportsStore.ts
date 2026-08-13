import { create } from 'zustand';

export interface ReportTemplate {
  id: string;
  name: string;
  category: string;
  desc: string;
  starred?: boolean;
}

export interface ScheduledJob {
  id: string;
  reportName: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly';
  recipients: string;
  format: 'PDF' | 'Excel' | 'CSV';
  nextRun: string;
}

export interface ExportHistoryLog {
  id: string;
  reportName: string;
  format: 'PDF' | 'Excel' | 'CSV';
  timestamp: string;
  size: string;
  user: string;
}

export interface ReportsState {
  availableReports: ReportTemplate[];
  scheduledJobs: ScheduledJob[];
  exportHistory: ExportHistoryLog[];
  
  activeBranch: string;
  activeTab: string;
  selectedReportId: string;
  
  // Actions
  setActiveBranch: (branch: string) => void;
  setActiveTab: (tab: string) => void;
  setSelectedReportId: (id: string) => void;
  
  toggleSavedReport: (id: string) => void;
  scheduleReport: (job: Omit<ScheduledJob, 'id' | 'nextRun'>) => void;
  logExport: (log: Omit<ExportHistoryLog, 'id' | 'timestamp' | 'size' | 'user'>) => void;
}

const SEED_TEMPLATES: ReportTemplate[] = [
  // Executive
  { id: 'rep-101', name: 'Daily Executive Summary', category: 'Executive', desc: 'SLA highlights, gross revenues margins split.', starred: true },
  { id: 'rep-102', name: 'Weekly Performance Summary', category: 'Executive', desc: 'Week-on-week revenue metrics and covers totals.' },
  { id: 'rep-103', name: 'Monthly Business Statement', category: 'Executive', desc: 'P&L summary sheet, EBITDA indexes.' },
  
  // Sales
  { id: 'rep-201', name: 'Daily Sales Ledger', category: 'Sales', desc: 'POS billing, payment modes split percentages.', starred: true },
  { id: 'rep-202', name: 'Top Selling Dishes Roster', category: 'Sales', desc: 'Dish category shares and unit yields.' },
  
  // Kitchen
  { id: 'rep-301', name: 'Kitchen SLA Performance', category: 'Kitchen', desc: 'KDS prep latency and order delays logs.' },
  
  // Reservations
  { id: 'rep-401', name: 'Table Seating & No-Shows', category: 'Reservations', desc: 'Table occupancy trends and seat cancellations.' },
  
  // Inventory
  { id: 'rep-501', name: 'Stock Valuation Ledger', category: 'Inventory', desc: 'Inventory on-hand valuation vs safety limits.', starred: true },
  { id: 'rep-502', name: 'Waste & Expiry Audit', category: 'Inventory', desc: 'Raw food wastage details and decay logs.' },
  
  // Purchasing
  { id: 'rep-601', name: 'Supplier Performance Review', category: 'Purchasing', desc: 'Vendor on-time delivery rates and quality audit ratings.' },
  
  // Finance
  { id: 'rep-701', name: 'Profit & Loss Statement', category: 'Finance', desc: 'Comprehensive revenue vs opex cost waterfall.', starred: true },
  { id: 'rep-702', name: 'GST Tax Returns Sheet', category: 'Finance', desc: 'Central and state tax collections audits.' },
  
  // Staff
  { id: 'rep-801', name: 'Attendance Heatmap & Hours', category: 'Staff', desc: 'Workforce late arrivals, leaves, and payroll overtime due.' },
  
  // CRM
  { id: 'rep-901', name: 'Loyalty Tiers & Rewards usage', category: 'CRM', desc: 'Voucher conversions ratios and repeat guest lists.' },
  
  // Admin
  { id: 'rep-1001', name: 'System Security & Access log', category: 'Administration', desc: 'Diagnostic printers spooler statuses and user settings logs.' }
];

const SEED_SCHEDULES: ScheduledJob[] = [
  { id: 'SCH-801', reportName: 'Daily Executive Summary', frequency: 'Daily', recipients: 'owner@annapoorna.com', format: 'PDF', nextRun: 'Tomorrow, 02:00 AM' },
  { id: 'SCH-802', reportName: 'Profit & Loss Statement', frequency: 'Monthly', recipients: 'finance@annapoorna.com', format: 'Excel', nextRun: '1 Aug 2026, 02:00 AM' }
];

const SEED_EXPORTS: ExportHistoryLog[] = [
  { id: 'EXP-501', reportName: 'Daily Sales Ledger', format: 'PDF', timestamp: 'Today, 11:30 AM', size: '1.2 MB', user: 'admin.annapoorna' },
  { id: 'EXP-502', reportName: 'GST Tax Returns Sheet', format: 'Excel', timestamp: 'Yesterday, 05:40 PM', size: '940 KB', user: 'mgr.tnagar' }
];

export const useReportsStore = create<ReportsState>((set, get) => {
  // Sync state with local storage
  if (!localStorage.getItem('sri_reports_templates')) {
    localStorage.setItem('sri_reports_templates', JSON.stringify(SEED_TEMPLATES));
  }
  if (!localStorage.getItem('sri_reports_schedules')) {
    localStorage.setItem('sri_reports_schedules', JSON.stringify(SEED_SCHEDULES));
  }
  if (!localStorage.getItem('sri_reports_exports')) {
    localStorage.setItem('sri_reports_exports', JSON.stringify(SEED_EXPORTS));
  }

  const loadedTemplates = JSON.parse(localStorage.getItem('sri_reports_templates') || '[]');
  const loadedSchedules = JSON.parse(localStorage.getItem('sri_reports_schedules') || '[]');
  const loadedExports = JSON.parse(localStorage.getItem('sri_reports_exports') || '[]');

  return {
    availableReports: loadedTemplates,
    scheduledJobs: loadedSchedules,
    exportHistory: loadedExports,
    
    activeBranch: 'Gandhipuram',
    activeTab: 'overview',
    selectedReportId: 'rep-101',

    setActiveBranch: (branch) => set({ activeBranch: branch }),
    setActiveTab: (tab) => set({ activeTab: tab }),
    setSelectedReportId: (id) => set({ selectedReportId: id }),

    toggleSavedReport: (id) => {
      const updated = get().availableReports.map(r => {
        if (r.id === id) {
          return { ...r, starred: !r.starred };
        }
        return r;
      });
      localStorage.setItem('sri_reports_templates', JSON.stringify(updated));
      set({ availableReports: updated });
    },

    scheduleReport: (job) => {
      const newJob: ScheduledJob = {
        ...job,
        id: `SCH-${Math.round(Math.random() * 900 + 100)}`,
        nextRun: 'Tomorrow, 02:00 AM'
      };
      const updated = [...get().scheduledJobs, newJob];
      localStorage.setItem('sri_reports_schedules', JSON.stringify(updated));
      set({ scheduledJobs: updated });
    },

    logExport: (log) => {
      const newExport: ExportHistoryLog = {
        ...log,
        id: `EXP-${Math.round(Math.random() * 900 + 100)}`,
        timestamp: 'Just now',
        size: '1.4 MB',
        user: 'admin.annapoorna'
      };
      const updated = [newExport, ...get().exportHistory];
      localStorage.setItem('sri_reports_exports', JSON.stringify(updated));
      set({ exportHistory: updated });
    }
  };
});
