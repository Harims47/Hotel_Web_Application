import { create } from 'zustand';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  photo: string;
  tier: 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  points: number;
  totalVisits: number;
  avgSpend: number;
  lifetimeValue: number;
  preferredTable: string;
  favoriteDish: string;
  lastVisit: string;
}

export interface CouponItem {
  id: string;
  name: string;
  code: string;
  discount: number; // %
  expiryDate: string;
  status: 'Active' | 'Expired' | 'Redeemed';
}

export interface FeedbackLog {
  id: string;
  customerName: string;
  foodRating: number; // 1-5
  serviceRating: number; // 1-5
  ambienceRating: number; // 1-5
  valueRating: number; // 1-5
  comment: string;
  date: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  channel: 'SMS' | 'WhatsApp' | 'Email';
  audience: string;
  delivered: number;
  opened: number;
  redeemed: number;
  revenue: number;
  status: 'Scheduled' | 'Sent';
}

export interface CRMState {
  customers: Customer[];
  coupons: CouponItem[];
  feedbackLogs: FeedbackLog[];
  campaigns: MarketingCampaign[];
  
  activeBranch: string;
  activeTab: string;
  
  // Actions
  setActiveBranch: (branch: string) => void;
  setActiveTab: (tab: string) => void;
  
  issueCoupon: (coupon: Omit<CouponItem, 'id' | 'status'>) => void;
  addPoints: (id: string, points: number) => void;
  addFeedback: (fb: Omit<FeedbackLog, 'id' | 'date'>) => void;
  createCampaign: (camp: Omit<MarketingCampaign, 'id' | 'status' | 'delivered' | 'opened' | 'redeemed' | 'revenue'>) => void;
}

const SEED_CUSTOMERS: Customer[] = [];
const SEED_COUPONS: CouponItem[] = [];
const SEED_FEEDBACKS: FeedbackLog[] = [];
const SEED_CAMPAIGNS: MarketingCampaign[] = [];

export const useCRMStore = create<CRMState>((set, get) => {
  // Sync state with local storage
  if (!localStorage.getItem('sri_crm_customers')) {
    localStorage.setItem('sri_crm_customers', JSON.stringify(SEED_CUSTOMERS));
  }
  if (!localStorage.getItem('sri_crm_coupons')) {
    localStorage.setItem('sri_crm_coupons', JSON.stringify(SEED_COUPONS));
  }
  if (!localStorage.getItem('sri_crm_feedback')) {
    localStorage.setItem('sri_crm_feedback', JSON.stringify(SEED_FEEDBACKS));
  }
  if (!localStorage.getItem('sri_crm_campaigns')) {
    localStorage.setItem('sri_crm_campaigns', JSON.stringify(SEED_CAMPAIGNS));
  }

  const loadedCustomers = JSON.parse(localStorage.getItem('sri_crm_customers') || '[]');
  const loadedCoupons = JSON.parse(localStorage.getItem('sri_crm_coupons') || '[]');
  const loadedFeedbacks = JSON.parse(localStorage.getItem('sri_crm_feedback') || '[]');
  const loadedCampaigns = JSON.parse(localStorage.getItem('sri_crm_campaigns') || '[]');

  return {
    customers: loadedCustomers,
    coupons: loadedCoupons,
    feedbackLogs: loadedFeedbacks,
    campaigns: loadedCampaigns,
    
    activeBranch: 'Gandhipuram',
    activeTab: 'overview',

    setActiveBranch: (branch) => set({ activeBranch: branch }),
    setActiveTab: (tab) => set({ activeTab: tab }),

    issueCoupon: (coupon) => {
      const newCpn: CouponItem = {
        ...coupon,
        id: `CPN-${Math.round(Math.random() * 900 + 100)}`,
        status: 'Active'
      };
      const updated = [...get().coupons, newCpn];
      localStorage.setItem('sri_crm_coupons', JSON.stringify(updated));
      set({ coupons: updated });
    },

    addPoints: (id, points) => {
      const updated = get().customers.map(c => {
        if (c.id === id) {
          const totalPoints = c.points + points;
          
          // Membership tier upgrade logic
          let tier = c.tier;
          if (totalPoints >= 1500) tier = 'Diamond' as const;
          else if (totalPoints >= 1000) tier = 'Platinum' as const;
          else if (totalPoints >= 500) tier = 'Gold' as const;

          return {
            ...c,
            points: totalPoints,
            tier
          };
        }
        return c;
      });
      localStorage.setItem('sri_crm_customers', JSON.stringify(updated));
      set({ customers: updated });
    },

    addFeedback: (fb) => {
      const newFb: FeedbackLog = {
        ...fb,
        id: `FDB-${Math.round(Math.random() * 900 + 100)}`,
        date: new Date().toISOString().split('T')[0]
      };
      const updated = [...get().feedbackLogs, newFb];
      localStorage.setItem('sri_crm_feedback', JSON.stringify(updated));
      set({ feedbackLogs: updated });
    },

    createCampaign: (camp) => {
      const newCamp: MarketingCampaign = {
        ...camp,
        id: `CMP-${Math.round(Math.random() * 900 + 100)}`,
        delivered: 120,
        opened: 98,
        redeemed: 15,
        revenue: 12500,
        status: 'Scheduled'
      };
      const updated = [...get().campaigns, newCamp];
      localStorage.setItem('sri_crm_campaigns', JSON.stringify(updated));
      set({ campaigns: updated });
    }
  };
});
