import React, { useState } from 'react';
import { Shield, Sparkles, CheckSquare, Square } from 'lucide-react';
import { toast } from 'sonner';

export const RolesPermissions: React.FC = () => {
  const rolesList = [
    'Owner', 'Restaurant Manager', 'Cashier', 'Chef', 'Kitchen Staff', 'Steward', 'Store Keeper', 'Accountant'
  ];

  const [selectedRole, setSelectedRole] = useState('Restaurant Manager');

  // Matrix modules
  const modules = ['Dashboard', 'POS Billing', 'Kitchen KDS', 'Inventory', 'Finance', 'CRM Loyalty'];
  
  // Matrix permissions states (initial checkbox seeds mapping)
  const [matrix, setMatrix] = useState<Record<string, Record<string, boolean>>>({
    'Restaurant Manager': {
      'Dashboard-View': true, 'Dashboard-Edit': true, 'Dashboard-Approve': true,
      'POS Billing-View': true, 'POS Billing-Edit': true, 'POS Billing-Approve': true,
      'Kitchen KDS-View': true, 'Kitchen KDS-Edit': true, 'Kitchen KDS-Approve': true,
      'Inventory-View': true, 'Inventory-Edit': true, 'Inventory-Approve': true,
      'Finance-View': true, 'Finance-Edit': true, 'Finance-Approve': true,
      'CRM Loyalty-View': true, 'CRM Loyalty-Edit': true, 'CRM Loyalty-Approve': true,
    },
    'Cashier': {
      'Dashboard-View': true, 'Dashboard-Edit': false, 'Dashboard-Approve': false,
      'POS Billing-View': true, 'POS Billing-Edit': true, 'POS Billing-Approve': false,
      'Kitchen KDS-View': false, 'Kitchen KDS-Edit': false, 'Kitchen KDS-Approve': false,
      'Inventory-View': true, 'Inventory-Edit': false, 'Inventory-Approve': false,
      'Finance-View': false, 'Finance-Edit': false, 'Finance-Approve': false,
      'CRM Loyalty-View': true, 'CRM Loyalty-Edit': true, 'CRM Loyalty-Approve': false,
    }
  });

  const togglePermission = (role: string, moduleName: string, actionType: string) => {
    const key = `${moduleName}-${actionType}`;
    const roleMatrix = matrix[role] || {};
    const updatedRoleMatrix = { ...roleMatrix, [key]: !roleMatrix[key] };
    
    setMatrix(prev => ({
      ...prev,
      [role]: updatedRoleMatrix
    }));

    toast.success(`Permission updated: Toggled ${key} access for ${role}.`);
  };

  const getPermVal = (role: string, moduleName: string, actionType: string) => {
    const roleMatrix = matrix[role];
    if (!roleMatrix) return false;
    return !!roleMatrix[`${moduleName}-${actionType}`];
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Roles & Permissions Matrix
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Define access levels controls across POS billing registers, financial balances sheets, and inventory logs
        </p>
      </div>

      {/* Select role selector */}
      <div className="flex items-center gap-2">
        <label className="text-[10px] font-black uppercase text-textColor-muted">Select Role definition:</label>
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
        >
          {rolesList.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Permission matrix grid */}
        <div className="lg:col-span-9 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Shield className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Module Access & Action Controls Matrix
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">System Module</th>
                  <th className="py-2.5 text-center">Read / View</th>
                  <th className="py-2.5 text-center">Write / Edit</th>
                  <th className="py-2.5 text-center">Approve Override</th>
                </tr>
              </thead>
              <tbody>
                {modules.map((modName) => (
                  <tr key={modName} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-805 font-black uppercase tracking-wider">{modName}</td>
                    
                    {/* View checkbox */}
                    <td className="py-3 text-center">
                      <button
                        onClick={() => togglePermission(selectedRole, modName, 'View')}
                        className="text-primary hover:scale-105 transition-all outline-none"
                      >
                        {getPermVal(selectedRole, modName, 'View') ? (
                          <CheckSquare className="w-4.5 h-4.5 mx-auto" />
                        ) : (
                          <Square className="w-4.5 h-4.5 mx-auto text-slate-300" />
                        )}
                      </button>
                    </td>

                    {/* Edit checkbox */}
                    <td className="py-3 text-center">
                      <button
                        onClick={() => togglePermission(selectedRole, modName, 'Edit')}
                        className="text-primary hover:scale-105 transition-all outline-none"
                      >
                        {getPermVal(selectedRole, modName, 'Edit') ? (
                          <CheckSquare className="w-4.5 h-4.5 mx-auto" />
                        ) : (
                          <Square className="w-4.5 h-4.5 mx-auto text-slate-300" />
                        )}
                      </button>
                    </td>

                    {/* Approve checkbox */}
                    <td className="py-3 text-center">
                      <button
                        onClick={() => togglePermission(selectedRole, modName, 'Approve')}
                        className="text-primary hover:scale-105 transition-all outline-none"
                      >
                        {getPermVal(selectedRole, modName, 'Approve') ? (
                          <CheckSquare className="w-4.5 h-4.5 mx-auto" />
                        ) : (
                          <Square className="w-4.5 h-4.5 mx-auto text-slate-300" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Matrix guide */}
        <div className="lg:col-span-3 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Matrix guide
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex items-start gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
              <span>Read / View allows user to display dashboards screens.</span>
            </div>
            <div className="flex items-start gap-1.5 border-t border-primary/5 pt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
              <span>Write / Edit allows submitting requests and transactions.</span>
            </div>
            <div className="flex items-start gap-1.5 border-t border-primary/5 pt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
              <span>Approve Override permits manager verification overrides.</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
