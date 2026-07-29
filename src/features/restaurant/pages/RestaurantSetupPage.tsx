import React, { useState } from 'react';
import { PageContainer } from '../../../components/layout/PageContainer';
import { PageHeader } from '../../../components/layout/PageHeader';
import { 
  Building2, 
  MapPin, 
  Layers, 
  Flame, 
  Percent, 
  Clock, 
  Calendar, 
  Settings
} from 'lucide-react';

// Subcomponents
import { RestaurantProfileTab } from '../components/RestaurantProfileTab';
import { BranchesTab } from '../components/BranchesTab';
import { FloorTablesTab } from '../components/FloorTablesTab';
import { KitchensTab } from '../components/KitchensTab';
import { TaxesChargesTab } from '../components/TaxesChargesTab';
import { BusinessHoursTab } from '../components/BusinessHoursTab';
import { HolidaysTab } from '../components/HolidaysTab';

type SettingsTab = 
  | 'profile'
  | 'branches'
  | 'floors_tables'
  | 'kitchens'
  | 'taxes'
  | 'hours'
  | 'holidays';

export const RestaurantSetupPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  const navItems = [
    { id: 'profile', label: 'Restaurant Profile', icon: Building2 },
    { id: 'branches', label: 'Branch Setup', icon: MapPin },
    { id: 'floors_tables', label: 'Floors & Tables Builder', icon: Layers },
    { id: 'kitchens', label: 'Kitchens & Printers', icon: Flame },
    { id: 'taxes', label: 'Taxes & Service Charges', icon: Percent },
    { id: 'hours', label: 'Business Timings', icon: Clock },
    { id: 'holidays', label: 'Holiday Scheduler', icon: Calendar },
  ];

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <RestaurantProfileTab />;
      case 'branches':
        return <BranchesTab />;
      case 'floors_tables':
        return <FloorTablesTab />;
      case 'kitchens':
        return <KitchensTab />;
      case 'taxes':
        return <TaxesChargesTab />;
      case 'hours':
        return <BusinessHoursTab />;
      case 'holidays':
        return <HolidaysTab />;
      default:
        return <RestaurantProfileTab />;
    }
  };

  return (
    <PageContainer className="max-w-full">
      {/* Header */}
      <PageHeader
        title="Restaurant Settings"
        description="Configure hardware mapping, floor tables architect plans, branch profiles, and financial parameters before operations."
        action={
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50/50 rounded-xl border border-primary/10 text-xs font-extrabold text-primary">
            <Settings className="w-4 h-4 text-primary shrink-0 animate-spin" />
            <span>Settings Mode</span>
          </div>
        }
      />

      {/* Settings Grid Panel: Left sidebar, Right forms */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        {/* Left Side Links */}
        <div className="bg-white p-3 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-1 select-none">
          <span className="text-[9px] font-extrabold text-textColor-light uppercase tracking-wider px-3.5 py-2">
            Setup Workstations
          </span>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as SettingsTab)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-200 outline-none ${
                  isSelected
                    ? 'bg-primary text-white shadow-premium'
                    : 'text-textColor-muted hover:bg-primary/5 hover:text-primary'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-primary'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Side Settings Area */}
        <div className="md:col-span-3 min-h-[500px]">
          {renderActiveTabContent()}
        </div>
      </div>
    </PageContainer>
  );
};
