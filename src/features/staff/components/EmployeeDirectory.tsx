import React, { useState } from 'react';
import { useStaffStore, Employee } from '../store/staffStore';
import { Search, Eye, UserPlus, FileText, CheckCircle, RefreshCw } from 'lucide-react';
import { EmployeeProfileDrawer } from './EmployeeProfileDrawer';
import { toast } from 'sonner';

export const EmployeeDirectory: React.FC = () => {
  const { employees, activeBranch, onboardEmployee } = useStaffStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  
  // Onboarding Form modal toggle
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<Employee['role']>('Steward');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');

  const branchStaff = employees.filter(e => e.branch === activeBranch);
  const filteredStaff = branchStaff.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getAvailabilityColor = (avail: Employee['availability']) => {
    switch (avail) {
      case 'On Duty': return 'bg-success/10 text-success border-success/15';
      case 'Break': return 'bg-amber-500/10 text-amber-600 border-amber-500/15';
      case 'Off Shift': return 'bg-slate-100 text-textColor-muted border-slate-200';
      case 'Leave': return 'bg-danger/10 text-danger border-danger/15';
    }
  };

  const handleOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) {
      toast.error('Please enter name and phone number.');
      return;
    }

    onboardEmployee({
      name: newName,
      role: newRole,
      department: newRole.includes('Chef') || newRole.includes('Cook') ? 'Kitchen' : 'Service',
      branch: activeBranch,
      phone: newPhone,
      email: newEmail || `${newName.toLowerCase().replace(/ /g, '.')}@annapoorna.com`,
      joiningDate: new Date().toISOString().split('T')[0],
      status: 'active',
      availability: 'Off Shift',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80',
      manager: 'Muthuvel S.',
      speedRating: 4.5,
      slaScore: 92,
      customerRating: 4.5,
      attendanceScore: 95,
      overtimeHrs: 0,
      ordersServed: 0,
      payroll: { gross: 20000, allowances: 1500, deductions: 1200, net: 20300 },
      leavesBalance: 12,
      leavesTaken: 0,
      documents: { offerLetter: 'pending', idProof: 'pending', bankDetails: 'missing' }
    });

    toast.success(`${newName} has been onboarded successfully.`);
    setShowAddModal(false);
    setNewName('');
    setNewPhone('');
    setNewEmail('');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* Search and Action Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employee, ID, role..."
            className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
          />
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="h-10 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-premium outline-none w-full sm:w-auto justify-center"
        >
          <UserPlus className="w-4 h-4" />
          <span>Onboard Employee</span>
        </button>
      </div>

      {/* Directory list - Desktop table / Mobile card grids */}
      <div className="bg-white border border-primary/10 rounded-2xl shadow-sm overflow-hidden">
        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 bg-[#FFF8F2]/40 uppercase text-[8.5px] text-textColor-muted h-11">
                <th className="py-3 px-4">Employee Profile</th>
                <th className="py-3">Employee ID</th>
                <th className="py-3">Role</th>
                <th className="py-3">Contact</th>
                <th className="py-3">Status</th>
                <th className="py-3 text-right pr-6">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((emp) => (
                <tr key={emp.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img src={emp.photo} alt={emp.name} className="w-8 h-8 rounded-full object-cover border border-primary/10" />
                      <div>
                        <span className="text-slate-800 font-extrabold block leading-tight">{emp.name}</span>
                        <span className="text-[8px] text-textColor-muted font-bold block uppercase">{emp.department} Unit</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-slate-700">{emp.id}</td>
                  <td className="py-3 text-slate-700">{emp.role}</td>
                  <td className="py-3 text-textColor-muted">{emp.phone}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-lg border text-[8px] font-black uppercase tracking-wider ${getAvailabilityColor(emp.availability)}`}>
                      {emp.availability}
                    </span>
                  </td>
                  <td className="py-3 text-right pr-6">
                    <button
                      onClick={() => setSelectedEmployee(emp)}
                      className="h-8 px-3 bg-slate-50 border border-primary/10 hover:bg-slate-100 rounded-lg text-[9px] font-black uppercase tracking-wider text-textColor flex items-center justify-center gap-1.5 outline-none ml-auto"
                    >
                      <Eye className="w-3.5 h-3.5 text-primary" />
                      <span>View Profile</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="block md:hidden p-4 flex flex-col gap-3">
          {filteredStaff.map((emp) => (
            <div
              key={emp.id}
              onClick={() => setSelectedEmployee(emp)}
              className="bg-slate-50 border border-primary/5 rounded-xl p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-primary/5 transition-all"
            >
              <div className="flex items-center gap-3">
                <img src={emp.photo} alt={emp.name} className="w-10 h-10 rounded-full object-cover border border-primary/10" />
                <div>
                  <span className="text-xs font-black text-slate-800 block leading-tight">{emp.name}</span>
                  <span className="text-[8.5px] text-textColor-muted font-bold block uppercase mt-0.5">{emp.role}</span>
                  <span className="text-[8px] text-textColor-muted block">ID: {emp.id}</span>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border ${getAvailabilityColor(emp.availability)}`}>
                {emp.availability}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Onboard Employee modal overlay */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center animate-fadeIn">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <form onSubmit={handleOnboard} className="bg-white border border-primary/10 rounded-2xl p-6 shadow-2xl w-full max-w-sm flex flex-col gap-4 relative z-10 mx-4">
            <div>
              <h4 className="text-sm font-black uppercase text-textColor tracking-wider leading-none">
                Onboard New Employee
              </h4>
              <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
                Register employee profiles into branch registries
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-xs font-bold text-textColor">
              <label className="text-[9px] uppercase font-black text-textColor-muted">Full Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Enter name..."
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs"
              />
            </div>

            <div className="flex flex-col gap-1.5 text-xs font-bold text-textColor">
              <label className="text-[9px] uppercase font-black text-textColor-muted">Designated Role</label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as any)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs"
              >
                <option value="Steward">Steward / Waiter</option>
                <option value="Cashier">Cashier</option>
                <option value="Head Chef">Head Chef</option>
                <option value="Sous Chef">Sous Chef</option>
                <option value="South Indian Cook">South Indian Cook</option>
                <option value="North Indian Cook">North Indian Cook</option>
                <option value="Cleaner">Cleaner</option>
                <option value="Store Keeper">Store Keeper</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 text-xs font-bold text-textColor">
              <label className="text-[9px] uppercase font-black text-textColor-muted">Mobile Number</label>
              <input
                type="text"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Enter phone..."
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs"
              />
            </div>

            <button
              type="submit"
              className="h-10 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-2"
            >
              Confirm Registry Onboarding
            </button>
          </form>
        </div>
      )}

      {/* Details drawer slider */}
      <EmployeeProfileDrawer
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    </div>
  );
};
