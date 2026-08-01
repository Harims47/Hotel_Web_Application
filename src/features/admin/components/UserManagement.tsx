import React, { useState } from 'react';
import { useAdminStore, AdminUser } from '../store/adminStore';
import { Users, Search, Plus, UserPlus, ToggleLeft, ToggleRight } from 'lucide-react';
import { toast } from 'sonner';

export const UserManagement: React.FC = () => {
  const { users, createUser, deactivateUser } = useAdminStore();
  const [searchQuery, setSearchQuery] = useState('');

  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Steward');
  const [department, setDepartment] = useState('Service');

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !name) {
      toast.error('Please fill in username and full name.');
      return;
    }

    createUser({
      username,
      name,
      role,
      department,
      status: 'Active'
    });

    toast.success(`User credential "${username}" generated successfully.`);
    setUsername('');
    setName('');
  };

  const handleToggle = (id: string, username: string) => {
    deactivateUser(id);
    toast.success(`Credential status toggled for user: ${username}.`);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* Search Input */}
      <div className="flex justify-between items-center gap-4 w-full">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search username, credentials, ID..."
            className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create User Form */}
        <form onSubmit={handleCreate} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Generate User Account
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Configure login access credentials
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Username Address</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="E.g. steward.ramesh"
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E.g. Ramesh Kumar S."
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Role Privilege</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="Owner">Owner</option>
                <option value="Restaurant Manager">Manager</option>
                <option value="Cashier">Cashier</option>
                <option value="Chef">Chef</option>
                <option value="Kitchen Staff">Kitchen Staff</option>
                <option value="Steward">Steward</option>
                <option value="Store Keeper">Store Keeper</option>
                <option value="Accountant">Accountant</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="Management">Management</option>
                <option value="Operations">Operations</option>
                <option value="Billing">Billing</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Service">Service</option>
                <option value="Inventory">Inventory</option>
                <option value="Accounting">Accounting</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium outline-none mt-1"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Generate Account</span>
          </button>
        </form>

        {/* Users list roster */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Users className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Enrolled credentials registers
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">User</th>
                  <th className="py-2.5">Privilege Role</th>
                  <th className="py-2.5 text-center">Department</th>
                  <th className="py-2.5 text-center">Status</th>
                  <th className="py-2.5 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4">
                      <div>
                        <span className="text-slate-805 font-black block">{u.name}</span>
                        <span className="text-[8px] text-textColor-muted font-bold block mt-1">@{u.username}</span>
                      </div>
                    </td>
                    <td className="py-3 text-slate-800 font-extrabold">{u.role}</td>
                    <td className="py-3 text-center text-textColor-muted font-bold uppercase">{u.department}</td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        u.status === 'Active' ? 'bg-success/10 text-success' : 'bg-slate-100 text-textColor-muted'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3 text-right pr-6">
                      <button
                        onClick={() => handleToggle(u.id, u.username)}
                        className="text-primary hover:scale-105 transition-all outline-none ml-auto block"
                        title={u.status === 'Active' ? 'Deactivate account' : 'Activate account'}
                      >
                        {u.status === 'Active' ? (
                          <ToggleRight className="w-8 h-8 text-primary" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-slate-300" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
