import React, { useState } from 'react';
import { useRestaurantStore } from '../store/restaurantStore';
import { BranchConfig } from '../types/setup';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';
import { Plus, Edit2, Trash2, MapPin, User, Clock, Search, X } from 'lucide-react';

export const BranchesTab: React.FC = () => {
  const branches = useRestaurantStore((state) => state.branches);
  const addBranch = useRestaurantStore((state) => state.addBranch);
  const updateBranch = useRestaurantStore((state) => state.updateBranch);
  const deleteBranch = useRestaurantStore((state) => state.deleteBranch);

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<BranchConfig | null>(null);
  
  // Modal states
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [manager, setManager] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [operatingHours, setOperatingHours] = useState('');
  const [status, setStatus] = useState<'active' | 'inactive'>('active');

  const filteredBranches = branches.filter((b) =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.manager.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setEditingBranch(null);
    setName('');
    setCode('');
    setManager('');
    setPhone('');
    setAddress('');
    setOperatingHours('07:00 AM - 11:00 PM');
    setStatus('active');
    setIsModalOpen(true);
  };

  const openEditModal = (b: BranchConfig) => {
    setEditingBranch(b);
    setName(b.name);
    setCode(b.code);
    setManager(b.manager);
    setPhone(b.phone);
    setAddress(b.address);
    setOperatingHours(b.operatingHours);
    setStatus(b.status);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim() || !manager.trim()) {
      toast.error('Name, Code, and Manager fields are required');
      return;
    }

    const branchData: BranchConfig = {
      code: code.trim(),
      name: name.trim(),
      manager: manager.trim(),
      phone: phone.trim(),
      address: address.trim(),
      status,
      operatingHours: operatingHours.trim(),
      weather: editingBranch?.weather || { temp: 30, condition: 'Sunny', icon: '☀️', footfallImpact: 'Steady footfall patterns' },
    };

    if (editingBranch) {
      updateBranch(editingBranch.code, branchData);
      toast.success('Branch details updated successfully!');
    } else {
      // Check duplicate code
      if (branches.some((b) => b.code === branchData.code)) {
        toast.error('Branch code must be unique');
        return;
      }
      addBranch(branchData);
      toast.success('Branch added successfully!');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (branchCode: string, branchName: string) => {
    if (branches.length <= 1) {
      toast.error('At least one branch is required in the system');
      return;
    }
    const confirm = window.confirm(`Are you sure you want to delete ${branchName}?`);
    if (confirm) {
      deleteBranch(branchCode);
      toast.success('Branch deleted successfully');
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* Header with Search and Add Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-base font-extrabold text-textColor">Branch Management</h3>
          <p className="text-xs text-textColor-muted mt-0.5">
            Configure branches, assign managers, and schedule operational hours.
          </p>
        </div>

        <div className="flex items-center gap-3.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-textColor-light/50">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search branches..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-primary/10 focus:outline-none focus:border-primary/30 h-10 shadow-sm"
            />
          </div>
          <Button
            size="sm"
            onClick={openAddModal}
            className="rounded-xl h-10 bg-primary text-white hover:bg-primary-dark"
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Branch
          </Button>
        </div>
      </div>

      {/* Cards List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBranches.map((b) => (
          <div
            key={b.code}
            className="bg-white p-5 rounded-2xl border border-primary/10 hover:border-primary/20 shadow-premium hover:shadow-premium-hover transition-all duration-200 flex flex-col gap-4 group justify-between"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-extrabold text-textColor leading-tight">
                    {b.name.split(' - ')[0]}
                  </h4>
                  <p className="text-[10px] font-extrabold text-textColor-muted mt-0.5 uppercase tracking-wider">
                    {b.name.split(' - ')[1] || b.code}
                  </p>
                </div>
                <span
                  className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full select-none ${
                    b.status === 'active'
                      ? 'bg-success/10 text-success'
                      : 'bg-textColor-light/10 text-textColor-muted'
                  }`}
                >
                  {b.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 mt-2.5 border-t border-primary/5 pt-3">
                <div className="flex items-center gap-2 text-xs text-textColor-muted font-semibold">
                  <User className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Manager: <strong className="text-textColor">{b.manager}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-textColor-muted font-semibold">
                  <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Hours: <strong className="text-textColor">{b.operatingHours}</strong></span>
                </div>
                <div className="flex items-start gap-2 text-xs text-textColor-muted font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span className="line-clamp-2 leading-relaxed">{b.address}</span>
                </div>
              </div>

              {/* Branch KPIs Grid */}
              <div className="grid grid-cols-3 gap-2 mt-3.5 bg-[#FFF8F2]/25 p-2 rounded-xl border border-primary/5 text-center">
                <div>
                  <p className="text-[8px] font-extrabold text-textColor-light uppercase tracking-wider">
                    Tables
                  </p>
                  <p className="text-xs font-extrabold text-textColor mt-0.5">
                    {b.code === 'CBE_GP' ? 28 : b.code === 'CHN_TN' ? 45 : b.code === 'MDU_KK' ? 25 : 15}
                  </p>
                </div>
                <div className="border-x border-primary/10">
                  <p className="text-[8px] font-extrabold text-textColor-light uppercase tracking-wider">
                    Staff
                  </p>
                  <p className="text-xs font-extrabold text-textColor mt-0.5">
                    {b.code === 'CBE_GP' ? 18 : b.code === 'CHN_TN' ? 28 : b.code === 'MDU_KK' ? 14 : 10}
                  </p>
                </div>
                <div>
                  <p className="text-[8px] font-extrabold text-textColor-light uppercase tracking-wider">
                    Sales Today
                  </p>
                  <p className="text-xs font-extrabold text-primary mt-0.5">
                    {b.code === 'CBE_GP' ? '₹1.24L' : b.code === 'CHN_TN' ? '₹2.10L' : b.code === 'MDU_KK' ? '₹98.4k' : '₹50.0k'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-end border-t border-primary/5 pt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => openEditModal(b)}
                className="rounded-lg text-[10px] h-8 font-extrabold"
                leftIcon={<Edit2 className="w-3 h-3" />}
              >
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDelete(b.code, b.name)}
                className="rounded-lg text-[10px] h-8 font-extrabold border-danger/25 hover:bg-danger/5 text-danger"
                leftIcon={<Trash2 className="w-3 h-3" />}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}

        {filteredBranches.length === 0 && (
          <div className="col-span-full bg-white border border-primary/10 rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-3">
            <MapPin className="w-10 h-10 text-textColor-light/50" />
            <p className="text-xs text-textColor-muted font-semibold">
              No branches found matching your search.
            </p>
          </div>
        )}
      </div>

      {/* CRUD Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-lg overflow-hidden animate-scaleIn select-none">
            <div className="flex justify-between items-center p-4 border-b border-primary/5">
              <h4 className="text-sm font-extrabold text-textColor">
                {editingBranch ? 'Edit Branch' : 'Add New Branch'}
              </h4>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-textColor-light hover:text-primary outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Branch Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Coimbatore - Gandhipuram"
                  required
                />
                <Input
                  label="Branch Code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. CBE_GP"
                  disabled={editingBranch !== null}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Branch Manager"
                  value={manager}
                  onChange={(e) => setManager(e.target.value)}
                  placeholder="Manager name"
                  required
                />
                <Input
                  label="Contact Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Branch contact details"
                />
              </div>

              <Input
                label="Operating Hours"
                value={operatingHours}
                onChange={(e) => setOperatingHours(e.target.value)}
                placeholder="e.g. 06:00 AM - 11:00 PM"
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
                  Branch Street Address
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-primary/10 bg-white text-xs font-semibold text-textColor focus:outline-none focus:border-primary/30"
                  placeholder="Full branch address details"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
                  Branch Status
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStatus('active')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all duration-150 ${
                      status === 'active'
                        ? 'border-success bg-success/5 text-success shadow-sm'
                        : 'border-primary/10 hover:bg-primary/5 text-textColor-muted'
                    }`}
                  >
                    Active
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('inactive')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all duration-150 ${
                      status === 'inactive'
                        ? 'border-danger/30 bg-danger/5 text-danger shadow-sm'
                        : 'border-primary/10 hover:bg-primary/5 text-textColor-muted'
                    }`}
                  >
                    Inactive
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-3.5 border-t border-primary/5 pt-4 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl h-11"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark"
                >
                  Save Settings
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
