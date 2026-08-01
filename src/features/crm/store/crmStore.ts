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

const SEED_CUSTOMERS: Customer[] = [
  { id: 'CST-601', name: 'Rajesh Kumar K.', phone: '9840911223', email: 'rajesh.k@gmail.com', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=80&h=80&q=80', tier: 'Gold', points: 820, totalVisits: 28, avgSpend: 2940, lifetimeValue: 82400, preferredTable: 'Table 4 (Veg Ground)', favoriteDish: 'Sri Annapoorna Masala Dosa', lastVisit: '2026-07-28' },
  { id: 'CST-602', name: 'Priya Muthuraman', phone: '9840922334', email: 'priya.m@gmail.com', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80', tier: 'Platinum', points: 1420, totalVisits: 45, avgSpend: 1640, lifetimeValue: 74100, preferredTable: 'Table 12 (AC Hall)', favoriteDish: 'Ghee Pongal', lastVisit: '2026-07-29' },
  { id: 'CST-603', name: 'Karthik Raja S.', phone: '9840933445', email: 'karthik.r@gmail.com', photo: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=80&h=80&q=80', tier: 'Silver', points: 410, totalVisits: 12, avgSpend: 1200, lifetimeValue: 14400, preferredTable: 'Table 2 (Veg Ground)', favoriteDish: 'Mini Tiffin', lastVisit: '2026-07-30' }
];

const SEED_COUPONS: CouponItem[] = [
  { id: 'CPN-301', name: 'Welcome Dessert Offer', code: 'ANNADESSERT', discount: 10, expiryDate: '2026-08-15', status: 'Active' },
  { id: 'CPN-302', name: 'Festival Lunch Voucher', code: 'PONGAL15', discount: 15, expiryDate: '2026-07-31', status: 'Active' }
];

const SEED_FEEDBACKS: FeedbackLog[] = [
  { id: 'FDB-501', customerName: 'Rajesh Kumar K.', foodRating: 5, serviceRating: 4, ambienceRating: 5, valueRating: 4, comment: 'Excellent Masala Dosa, service was slightly slow during lunch rush.', date: '2026-07-28' },
  { id: 'FDB-502', customerName: 'Priya Muthuraman', foodRating: 5, serviceRating: 5, ambienceRating: 5, valueRating: 5, comment: 'Loved the Ghee Pongal and filter coffee. Superb service!', date: '2026-07-29' }
];

const SEED_CAMPAIGNS: MarketingCampaign[] = [
  { id: 'CMP-801', name: 'Weekend Family Special Discount', channel: 'WhatsApp', audience: 'Families segment', delivered: 180, opened: 160, redeemed: 48, revenue: 38400, status: 'Sent' },
  { id: 'CMP-802', name: 'August Birthday Voucher Blast', channel: 'SMS', audience: 'August Birthdays', delivered: 85, opened: 72, redeemed: 12, revenue: 9800, status: 'Scheduled' }
];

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
