import { create } from 'zustand';

export interface Employee {
  id: string;
  name: string;
  role: 'Restaurant Manager' | 'Assistant Manager' | 'Head Chef' | 'Sous Chef' | 'South Indian Cook' | 'North Indian Cook' | 'Tandoor Chef' | 'Cashier' | 'Captain' | 'Steward' | 'Cleaner' | 'Store Keeper' | 'Purchase Officer' | 'Accountant';
  department: 'Kitchen' | 'Service' | 'Cashier' | 'Cleaning' | 'Accounts' | 'Management' | 'Inventory';
  branch: 'Gandhipuram' | 'T. Nagar' | 'K.K. Nagar';
  phone: string;
  email: string;
  joiningDate: string;
  status: 'active' | 'inactive';
  availability: 'On Duty' | 'Break' | 'Off Shift' | 'Leave';
  photo: string;
  manager: string;
  // Performance
  speedRating: number; // 1-5
  slaScore: number; // %
  customerRating: number; // 1-5
  attendanceScore: number; // %
  overtimeHrs: number;
  ordersServed: number;
  // Payroll
  payroll: {
    gross: number;
    allowances: number;
    deductions: number;
    net: number;
  };
  // Leaves
  leavesBalance: number;
  leavesTaken: number;
  // KYC documents
  documents: {
    offerLetter: 'verified' | 'pending' | 'missing';
    idProof: 'verified' | 'pending' | 'missing';
    bankDetails: 'verified' | 'pending' | 'missing';
  };
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  role: string;
  type: 'Sick Leave' | 'Casual Leave' | 'Earned Leave';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface ShiftAllocation {
  employeeId: string;
  employeeName: string;
  role: string;
  shift: 'Morning' | 'Lunch' | 'Evening' | 'Night';
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
}

export interface StaffState {
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  shiftAllocations: ShiftAllocation[];
  activeBranch: 'Gandhipuram' | 'T. Nagar' | 'K.K. Nagar';
  activeTab: string;
  
  // Actions
  setActiveBranch: (branch: 'Gandhipuram' | 'T. Nagar' | 'K.K. Nagar') => void;
  setActiveTab: (tab: string) => void;
  clockInEmployee: (id: string) => void;
  clockOutEmployee: (id: string) => void;
  approveLeave: (requestId: string) => void;
  rejectLeave: (requestId: string) => void;
  addLeaveRequest: (req: Omit<LeaveRequest, 'id' | 'status'>) => void;
  assignShift: (empId: string, day: ShiftAllocation['day'], shift: ShiftAllocation['shift']) => void;
  updateEmployeeStatus: (id: string, availability: Employee['availability']) => void;
  onboardEmployee: (emp: Omit<Employee, 'id'>) => void;
}

const SEED_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-01',
    name: 'Chef Saravanan M.',
    role: 'Head Chef',
    department: 'Kitchen',
    branch: 'Gandhipuram',
    phone: '9840123456',
    email: 'saravanan.chef@annapoorna.com',
    joiningDate: '2021-04-12',
    status: 'active',
    availability: 'On Duty',
    photo: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=80&h=80&q=80',
    manager: 'Muthuvel S.',
    speedRating: 4.8,
    slaScore: 96.5,
    customerRating: 4.9,
    attendanceScore: 98,
    overtimeHrs: 12,
    ordersServed: 480,
    payroll: { gross: 45000, allowances: 5000, deductions: 3500, net: 46500 },
    leavesBalance: 14,
    leavesTaken: 6,
    documents: { offerLetter: 'verified', idProof: 'verified', bankDetails: 'verified' }
  },
  {
    id: 'EMP-02',
    name: 'Priya Ramasamy',
    role: 'Cashier',
    department: 'Cashier',
    branch: 'Gandhipuram',
    phone: '9840234567',
    email: 'priya.r@annapoorna.com',
    joiningDate: '2022-09-01',
    status: 'active',
    availability: 'On Duty',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80',
    manager: 'Muthuvel S.',
    speedRating: 4.6,
    slaScore: 98.0,
    customerRating: 4.7,
    attendanceScore: 95,
    overtimeHrs: 4,
    ordersServed: 820,
    payroll: { gross: 25000, allowances: 2000, deductions: 1800, net: 25200 },
    leavesBalance: 12,
    leavesTaken: 4,
    documents: { offerLetter: 'verified', idProof: 'verified', bankDetails: 'verified' }
  },
  {
    id: 'EMP-03',
    name: 'Karthik Raja S.',
    role: 'Steward',
    department: 'Service',
    branch: 'Gandhipuram',
    phone: '9840345678',
    email: 'karthik.raja@annapoorna.com',
    joiningDate: '2023-01-15',
    status: 'active',
    availability: 'Break',
    photo: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=80&h=80&q=80',
    manager: 'Captain Vignesh',
    speedRating: 4.2,
    slaScore: 91.2,
    customerRating: 4.5,
    attendanceScore: 92,
    overtimeHrs: 8,
    ordersServed: 310,
    payroll: { gross: 18000, allowances: 1500, deductions: 1200, net: 18300 },
    leavesBalance: 10,
    leavesTaken: 8,
    documents: { offerLetter: 'verified', idProof: 'verified', bankDetails: 'pending' }
  },
  {
    id: 'EMP-04',
    name: 'Muthuvel Sundaram',
    role: 'Restaurant Manager',
    department: 'Management',
    branch: 'Gandhipuram',
    phone: '9840456789',
    email: 'muthuvel.mgr@annapoorna.com',
    joiningDate: '2020-01-10',
    status: 'active',
    availability: 'On Duty',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=80&h=80&q=80',
    manager: 'Board Directors',
    speedRating: 4.9,
    slaScore: 99.0,
    customerRating: 4.9,
    attendanceScore: 99,
    overtimeHrs: 15,
    ordersServed: 1200,
    payroll: { gross: 60000, allowances: 8000, deductions: 4500, net: 63500 },
    leavesBalance: 18,
    leavesTaken: 2,
    documents: { offerLetter: 'verified', idProof: 'verified', bankDetails: 'verified' }
  },
  {
    id: 'EMP-05',
    name: 'Selvan Swaminathan',
    role: 'Tandoor Chef',
    department: 'Kitchen',
    branch: 'Gandhipuram',
    phone: '9840567890',
    email: 'selvan.tandoor@annapoorna.com',
    joiningDate: '2022-03-20',
    status: 'active',
    availability: 'Off Shift',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80',
    manager: 'Chef Saravanan M.',
    speedRating: 4.4,
    slaScore: 89.5,
    customerRating: 4.4,
    attendanceScore: 90,
    overtimeHrs: 6,
    ordersServed: 240,
    payroll: { gross: 32000, allowances: 3000, deductions: 2500, net: 32500 },
    leavesBalance: 15,
    leavesTaken: 5,
    documents: { offerLetter: 'verified', idProof: 'pending', bankDetails: 'missing' }
  },
  {
    id: 'EMP-06',
    name: 'Priya Krishnan',
    role: 'Steward',
    department: 'Service',
    branch: 'T. Nagar',
    phone: '9840678901',
    email: 'priya.k@annapoorna.com',
    joiningDate: '2023-05-18',
    status: 'active',
    availability: 'On Duty',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80',
    manager: 'Muthuvel S.',
    speedRating: 4.5,
    slaScore: 93.0,
    customerRating: 4.6,
    attendanceScore: 94,
    overtimeHrs: 2,
    ordersServed: 410,
    payroll: { gross: 18000, allowances: 1500, deductions: 1200, net: 18300 },
    leavesBalance: 12,
    leavesTaken: 3,
    documents: { offerLetter: 'verified', idProof: 'verified', bankDetails: 'verified' }
  }
];

const SEED_LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: 'LRQ-101',
    employeeId: 'EMP-03',
    employeeName: 'Karthik Raja S.',
    role: 'Steward',
    type: 'Casual Leave',
    startDate: '2026-08-02',
    endDate: '2026-08-03',
    reason: 'Family temple function in Coimbatore village.',
    status: 'Pending'
  },
  {
    id: 'LRQ-102',
    employeeId: 'EMP-05',
    employeeName: 'Selvan Swaminathan',
    role: 'Tandoor Chef',
    type: 'Sick Leave',
    startDate: '2026-07-31',
    endDate: '2026-08-01',
    reason: 'Severe fever and body pain.',
    status: 'Pending'
  }
];

const SEED_SHIFTS: ShiftAllocation[] = [
  { employeeId: 'EMP-01', employeeName: 'Chef Saravanan M.', role: 'Head Chef', shift: 'Lunch', day: 'Mon' },
  { employeeId: 'EMP-01', employeeName: 'Chef Saravanan M.', role: 'Head Chef', shift: 'Evening', day: 'Tue' },
  { employeeId: 'EMP-01', employeeName: 'Chef Saravanan M.', role: 'Head Chef', shift: 'Lunch', day: 'Wed' },
  { employeeId: 'EMP-01', employeeName: 'Chef Saravanan M.', role: 'Head Chef', shift: 'Lunch', day: 'Thu' },
  { employeeId: 'EMP-02', employeeName: 'Priya Ramasamy', role: 'Cashier', shift: 'Morning', day: 'Mon' },
  { employeeId: 'EMP-02', employeeName: 'Priya Ramasamy', role: 'Cashier', shift: 'Morning', day: 'Tue' },
  { employeeId: 'EMP-03', employeeName: 'Karthik Raja S.', role: 'Steward', shift: 'Evening', day: 'Wed' },
  { employeeId: 'EMP-03', employeeName: 'Karthik Raja S.', role: 'Steward', shift: 'Evening', day: 'Thu' },
  { employeeId: 'EMP-04', employeeName: 'Muthuvel Sundaram', role: 'Restaurant Manager', shift: 'Morning', day: 'Mon' }
];

export const useStaffStore = create<StaffState>((set, get) => {
  // Setup standard local storage checkings
  if (!localStorage.getItem('sri_workforce_employees')) {
    localStorage.setItem('sri_workforce_employees', JSON.stringify(SEED_EMPLOYEES));
  }
  if (!localStorage.getItem('sri_workforce_leaves')) {
    localStorage.setItem('sri_workforce_leaves', JSON.stringify(SEED_LEAVE_REQUESTS));
  }
  if (!localStorage.getItem('sri_workforce_shifts')) {
    localStorage.setItem('sri_workforce_shifts', JSON.stringify(SEED_SHIFTS));
  }

  const loadedEmployees = JSON.parse(localStorage.getItem('sri_workforce_employees') || '[]');
  const loadedLeaves = JSON.parse(localStorage.getItem('sri_workforce_leaves') || '[]');
  const loadedShifts = JSON.parse(localStorage.getItem('sri_workforce_shifts') || '[]');

  return {
    employees: loadedEmployees,
    leaveRequests: loadedLeaves,
    shiftAllocations: loadedShifts,
    activeBranch: 'Gandhipuram',
    activeTab: 'overview',

    setActiveBranch: (branch) => set({ activeBranch: branch }),
    setActiveTab: (tab) => set({ activeTab: tab }),

    clockInEmployee: (id) => {
      const updated = get().employees.map(emp => {
        if (emp.id === id) {
          return { ...emp, availability: 'On Duty' as const };
        }
        return emp;
      });
      localStorage.setItem('sri_workforce_employees', JSON.stringify(updated));
      set({ employees: updated });
    },

    clockOutEmployee: (id) => {
      const updated = get().employees.map(emp => {
        if (emp.id === id) {
          return { ...emp, availability: 'Off Shift' as const };
        }
        return emp;
      });
      localStorage.setItem('sri_workforce_employees', JSON.stringify(updated));
      set({ employees: updated });
    },

    approveLeave: (requestId) => {
      const updatedReqs = get().leaveRequests.map(req => {
        if (req.id === requestId) {
          return { ...req, status: 'Approved' as const };
        }
        return req;
      });
      
      // Also update employee's leave balance & availability if matching today
      const req = get().leaveRequests.find(r => r.id === requestId);
      let updatedEmps = get().employees;
      if (req) {
        updatedEmps = get().employees.map(emp => {
          if (emp.id === req.employeeId) {
            return {
              ...emp,
              leavesBalance: Math.max(0, emp.leavesBalance - 1),
              leavesTaken: emp.leavesTaken + 1,
              availability: 'Leave' as const
            };
          }
          return emp;
        });
      }

      localStorage.setItem('sri_workforce_leaves', JSON.stringify(updatedReqs));
      localStorage.setItem('sri_workforce_employees', JSON.stringify(updatedEmps));
      set({ leaveRequests: updatedReqs, employees: updatedEmps });
    },

    rejectLeave: (requestId) => {
      const updatedReqs = get().leaveRequests.map(req => {
        if (req.id === requestId) {
          return { ...req, status: 'Rejected' as const };
        }
        return req;
      });
      localStorage.setItem('sri_workforce_leaves', JSON.stringify(updatedReqs));
      set({ leaveRequests: updatedReqs });
    },

    addLeaveRequest: (req) => {
      const newReq: LeaveRequest = {
        ...req,
        id: `LRQ-${Math.round(Math.random() * 900 + 100)}`,
        status: 'Pending'
      };
      const updated = [...get().leaveRequests, newReq];
      localStorage.setItem('sri_workforce_leaves', JSON.stringify(updated));
      set({ leaveRequests: updated });
    },

    assignShift: (empId, day, shift) => {
      const newAlloc: ShiftAllocation = {
        employeeId: empId,
        employeeName: get().employees.find(e => e.id === empId)?.name || 'Staff Member',
        role: get().employees.find(e => e.id === empId)?.role || 'Steward',
        shift,
        day
      };
      
      // Clean up previous shift allocation for same employee on same day
      const filtered = get().shiftAllocations.filter(s => !(s.employeeId === empId && s.day === day));
      const updated = [...filtered, newAlloc];
      localStorage.setItem('sri_workforce_shifts', JSON.stringify(updated));
      set({ shiftAllocations: updated });
    },

    updateEmployeeStatus: (id, availability) => {
      const updated = get().employees.map(emp => {
        if (emp.id === id) {
          return { ...emp, availability };
        }
        return emp;
      });
      localStorage.setItem('sri_workforce_employees', JSON.stringify(updated));
      set({ employees: updated });
    },

    onboardEmployee: (emp) => {
      const newEmp: Employee = {
        ...emp,
        id: `EMP-${Math.round(Math.random() * 90 + 10)}`
      };
      const updated = [...get().employees, newEmp];
      localStorage.setItem('sri_workforce_employees', JSON.stringify(updated));
      set({ employees: updated });
    }
  };
});
