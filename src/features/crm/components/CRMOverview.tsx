import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { Calendar, Users, Award, ShieldAlert, Clock, Star, Heart, Compass, Sparkles, MessageSquare } from 'lucide-react';

export const CRMOverview: React.FC = () => {
  const { customers, coupons, feedbackLogs, campaigns, activeBranch, setActiveTab } = useCRMStore();

  const totalClientsCount = activeBranch === 'T. Nagar' ? 1800 : activeBranch === 'K.K. Nagar' ? 840 : 1240;

  // Highlights
  const goldAndUpCount = customers.filter(c => c.tier === 'Gold' || c.tier === 'Platinum' || c.tier === 'Diamond').length;
  const recentFbRating = feedbackLogs[0] ? ((feedbackLogs[0].foodRating + feedbackLogs[0].serviceRating + feedbackLogs[0].ambienceRating + feedbackLogs[0].valueRating) / 4).toFixed(1) : '4.8';

  // Customer Journey stages
  const journeyTimeline = [
    { label: 'Reservation Booked', desc: 'Table 4 reserved for 08:30 PM.', status: 'Done' },
    { label: 'Guest Arrived', desc: 'Greeted by host, seated in AC Hall.', status: 'Done' },
    { label: 'Dishes Ordered', desc: 'Masala Dosa & traditional filter coffee.', status: 'Done' },
    { label: 'Loyalty Points Earned', desc: '+100 points added to balance.', status: 'Done' },
    { label: 'Feedback Submitted', desc: 'Guest rated dining experience 5 Stars.', status: 'Done' },
    { label: 'Coupon Offer Issued', desc: 'Issued promo code ANNADESSERT.', status: 'Active' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* 1. Daily Customer Snapshot Summary (CEO first-view) */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Today's CRM & Guest Operations Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('customers')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{totalClientsCount.toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Total Directory</span>
            <span className="text-[7.5px] font-black text-success uppercase tracking-wider block mt-1">▲ +8% vs Yes.</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('loyalty')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{goldAndUpCount}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Loyalty Members</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Gold & Platinum tiers</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('feedback')}>
            <h4 className="text-xl font-black text-primary leading-none">★ {recentFbRating}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Satisfaction Score</span>
            <span className="text-[7.5px] font-black text-primary uppercase tracking-wider block mt-1">Excellent tier</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('campaigns')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{campaigns.length}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Active Campaigns</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">SMS & WhatsApp blasts</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('coupons')}>
            <h4 className="text-xl font-black text-danger leading-none">{coupons.length}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Active Coupons</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">{coupons.filter(c => c.status === 'Active').length} vouchers active</span>
          </div>
        </div>
      </div>

      {/* 2. Customer Health Score & VIP Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Customer Health scorecard */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Guest Retention Health
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <h3 className="text-3xl font-black text-slate-850">94</h3>
                </div>
                <p className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted mt-1">
                  Status: <span className="text-success font-black">Excellent</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-success leading-none">Healthy</span>
                <span className="text-[7.5px] font-black text-textColor-light block uppercase tracking-wider mt-0.5">vs Churn rate</span>
              </div>
            </div>

            {/* Health parameters breakdown */}
            <div className="flex flex-col gap-2 border-t border-primary/5 pt-3.5 text-[8.5px] font-black text-textColor-light uppercase tracking-wider">
              <div className="flex justify-between items-center">
                <span>Customer Retention</span>
                <span className="text-success font-black">91%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>VIP Membership Growth</span>
                <span className="text-success font-black">+8% Month</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Satisfaction Index</span>
                <span className="text-slate-855 font-black">4.8 Stars</span>
              </div>
            </div>
          </div>
        </div>

        {/* VIP Spotlight Card */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Compass className="w-4 h-4 text-primary shrink-0 animate-spin" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              ⭐ VIP Guest Spotlight Rankings
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] font-bold text-textColor-light uppercase">
            {customers.map((c, idx) => (
              <div key={c.id} className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-base">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                  <img src={c.photo} alt={c.name} className="w-9 h-9 rounded-full object-cover border border-primary/10" />
                  <div>
                    <span className="text-slate-805 font-black text-[11px] block">{c.name}</span>
                    <span className="text-[8px] text-textColor-muted block mt-0.5">{c.tier} Member</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-slate-850 font-black block">₹{c.lifetimeValue.toLocaleString()}</span>
                  <span className="text-[8px] text-textColor-muted block mt-0.5">LTV spent</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Customer Journey Timeline & Favorite Dishes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Customer Journey Timeline */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Customer Journey & Lifecycle Timeline
            </h4>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 text-[9.5px] font-bold text-textColor-light uppercase">
            {journeyTimeline.map((item, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-805 font-black truncate max-w-[120px]">{item.label}</span>
                  <span className="text-success text-[10px]">✓</span>
                </div>
                <span className="text-[8px] text-textColor-muted block font-semibold mt-0.5 leading-snug">
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Favorite Dishes visual ranking splits */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Heart className="w-4 h-4 text-primary shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Favorite Dishes Rank
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>Masala Dosa</span>
              <span className="text-slate-805 font-black">28 Orders</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Filter Coffee</span>
              <span className="text-slate-805 font-black">24 Orders</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Veg Meals</span>
              <span className="text-slate-805 font-black">18 Orders</span>
            </div>
          </div>
        </div>

      </div>

      {/* 4. CRM Alerts, AI Suggestions panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* CRM Alerts panel */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-danger shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              CRM Alerts & Birthdays Milestones
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[9px] font-bold text-textColor-light uppercase">
            <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl flex items-center gap-2 text-primary font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <span>🎂 5 Guest birthdays scheduled this week</span>
            </div>

            <div className="p-3 bg-purple-50 border border-purple-100 rounded-xl flex items-center gap-2 text-purple-700 font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0" />
              <span>💎 3 Customers eligible for Platinum Upgrade</span>
            </div>

            <div className="p-3 bg-danger/5 border border-danger/10 rounded-xl flex items-center gap-2 text-danger font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0 animate-pulse" />
              <span>⚠️ 8 VIP Customers haven't visited in 30 days</span>
            </div>

            <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex items-center gap-2 text-slate-800 font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
              <span>🎁 12 Discount coupons expire tomorrow</span>
            </div>
          </div>
        </div>

        {/* AI Recommendations panel */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              AI CRM Suggestions
            </h4>
          </div>

          <div className="p-3.5 bg-primary/5 border border-primary/15 rounded-xl text-[9.5px] font-bold text-textColor-light">
            <div className="flex items-center gap-1.5">
              <span className="text-base shrink-0">🤖</span>
              <div>
                <span className="text-slate-850 font-black block">Recommend 10% Dessert coupon to Priya M.</span>
                <span className="text-[8.5px] text-textColor-muted mt-1 block leading-relaxed font-semibold uppercase">
                  Reason: Customer dining cycle peaks on Friday nights. Expected conversions rate increase: 22%.
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
