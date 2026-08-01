import { create } from 'zustand';

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  role: string;
  department: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  module: string;
  timestamp: string;
  severity: 'Info' | 'Warning' | 'Critical';
}

export interface PrinterConnection {
  id: string;
  name: string;
  type: 'Receipt' | 'Kitchen' | 'Barcode';
  status: 'Online' | 'Offline' | 'Warning';
}

export interface AdminState {
  users: AdminUser[];
  auditLogs: AuditLog[];
  printers: PrinterConnection[];
  
  activeBranch: string;
  activeTab: string;
  
  // Actions
  setActiveBranch: (branch: string) => void;
  setActiveTab: (tab: string) => void;
  
  createUser: (user: Omit<AdminUser, 'id' | 'lastLogin'>) => void;
  deactivateUser: (id: string) => void;
  updatePrinterStatus: (id: string, status: PrinterConnection['status']) => void;
  runBackup: () => void;
  logEvent: (event: Omit<AuditLog, 'id' | 'timestamp'>) => void;
}

const SEED_USERS: AdminUser[] = [
  { id: 'USR-101', username: 'admin.annapoorna', name: 'Srinivasan R.', role: 'Owner', department: 'Management', status: 'Active', lastLogin: 'Today, 10:15 AM' },
  { id: 'USR-102', username: 'mgr.tnagar', name: 'Sundaram M.', role: 'Restaurant Manager', department: 'Operations', status: 'Active', lastLogin: 'Today, 09:45 AM' },
  { id: 'USR-103', username: 'chef.saravanan', name: 'Saravanan M.', role: 'Chef', department: 'Kitchen', status: 'Active', lastLogin: 'Yesterday, 11:30 AM' },
  { id: 'USR-104', username: 'cashier.selvi', name: 'Selvi R.', role: 'Cashier', department: 'Billing', status: 'Inactive', lastLogin: '5 days ago' }
];

const SEED_PRINTERS: PrinterConnection[] = [
  { id: 'PRN-901', name: 'Billing POS Printer (TSP100)', type: 'Receipt', status: 'Online' },
  { id: 'PRN-902', name: 'Kitchen Order Ticket (KOT) Printer', type: 'Kitchen', status: 'Online' },
  { id: 'PRN-903', name: 'Barcode Label Dispatch Printer', type: 'Barcode', status: 'Warning' }
];

const SEED_AUDITS: AuditLog[] = [
  { id: 'AUD-701', user: 'admin.annapoorna', action: 'User login session initialized', module: 'Auth', timestamp: 'Today, 10:15 AM', severity: 'Info' },
  { id: 'AUD-702', user: 'admin.annapoorna', action: 'GST tax rate parameters updated to 5%', module: 'Billing', timestamp: 'Today, 10:22 AM', severity: 'Warning' },
  { id: 'AUD-703', user: 'mgr.tnagar', action: 'Kitchen printer test spooler triggered', module: 'Printers', timestamp: 'Today, 10:28 AM', severity: 'Info' }
];

export const useAdminStore = create<AdminState>((set, get) => {
  // Sync state with local storage
  if (!localStorage.getItem('sri_admin_users')) {
    localStorage.setItem('sri_admin_users', JSON.stringify(SEED_USERS));
  }
  if (!localStorage.getItem('sri_admin_printers')) {
    localStorage.setItem('sri_admin_printers', JSON.stringify(SEED_PRINTERS));
  }
  if (!localStorage.getItem('sri_admin_audits')) {
    localStorage.setItem('sri_admin_audits', JSON.stringify(SEED_AUDITS));
  }

  const loadedUsers = JSON.parse(localStorage.getItem('sri_admin_users') || '[]');
  const loadedPrinters = JSON.parse(localStorage.getItem('sri_admin_printers') || '[]');
  const loadedAudits = JSON.parse(localStorage.getItem('sri_admin_audits') || '[]');

  return {
    users: loadedUsers,
    printers: loadedPrinters,
    auditLogs: loadedAudits,
    
    activeBranch: 'Gandhipuram',
    activeTab: 'overview',

    setActiveBranch: (branch) => set({ activeBranch: branch }),
    setActiveTab: (tab) => set({ activeTab: tab }),

    createUser: (user) => {
      const newUser: AdminUser = {
        ...user,
        id: `USR-${Math.round(Math.random() * 900 + 100)}`,
        lastLogin: 'Never'
      };
      const updated = [...get().users, newUser];
      localStorage.setItem('sri_admin_users', JSON.stringify(updated));
      
      // Auto log event
      get().logEvent({
        user: 'admin.annapoorna',
        action: `Created new user credentials: ${user.username}`,
        module: 'User Management',
        severity: 'Info'
      });

      set({ users: updated });
    },

    deactivateUser: (id) => {
      const updated = get().users.map(u => {
        if (u.id === id) {
          const newStatus = u.status === 'Active' ? 'Inactive' : 'Active';
          get().logEvent({
            user: 'admin.annapoorna',
            action: `Toggled user account status to ${newStatus}: ${u.username}`,
            module: 'User Management',
            severity: 'Warning'
          });
          return { ...u, status: newStatus as any };
        }
        return u;
      });
      localStorage.setItem('sri_admin_users', JSON.stringify(updated));
      set({ users: updated });
    },

    updatePrinterStatus: (id, status) => {
      const updated = get().printers.map(p => {
        if (p.id === id) {
          return { ...p, status };
        }
        return p;
      });
      localStorage.setItem('sri_admin_printers', JSON.stringify(updated));
      set({ printers: updated });
    },

    runBackup: () => {
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      get().logEvent({
        user: 'System scheduler',
        action: `Automatic database backup shift generated successfully`,
        module: 'Backup & Recovery',
        severity: 'Info'
      });
    },

    logEvent: (event) => {
      const newEvent: AuditLog = {
        ...event,
        id: `AUD-${Math.round(Math.random() * 900 + 100)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      const updated = [newEvent, ...get().auditLogs];
      localStorage.setItem('sri_admin_audits', JSON.stringify(updated));
      set({ auditLogs: updated });
    }
  };
});
