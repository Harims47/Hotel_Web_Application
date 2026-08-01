import React, { useState } from 'react';
import { useCRMStore, MarketingCampaign } from '../store/crmStore';
import { Send, Plus, CheckCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const MarketingCampaigns: React.FC = () => {
  const { campaigns, createCampaign } = useCRMStore();

  const [name, setName] = useState('');
  const [channel, setChannel] = useState<MarketingCampaign['channel']>('WhatsApp');
  const [audience, setAudience] = useState('All Customers');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      toast.error('Please enter a campaign name.');
      return;
    }

    createCampaign({
      name,
      channel,
      audience
    });

    toast.success(`Marketing Campaign "${name}" scheduled successfully using ${channel}.`);
    setName('');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          SMS & WhatsApp Marketing Campaigns
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Launch target coupons campaigns via WhatsApp, SMS, or Email and measure redemption revenues
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create Campaign form */}
        <form onSubmit={handleSubmit} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Schedule Marketing Campaign
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Draft promotional target message
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Campaign Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E.g. Pongal Special Dinner Offer"
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Communication Channel</label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value as any)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
            >
              <option value="WhatsApp">WhatsApp Message</option>
              <option value="SMS">SMS Message Blast</option>
              <option value="Email">Email Newsletter</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Target Audience Segment</label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
            >
              <option value="All Customers">All Customers Directory</option>
              <option value="Gold & Platinum Members">Gold & Platinum members only</option>
              <option value="Weekend Diners Segment">Weekend Family Diners Segment</option>
              <option value="Dormant Customers (30 Days)">Dormant Customers (30 days inactivity)</option>
            </select>
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium outline-none mt-1"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Launch Campaign Blast</span>
          </button>
        </form>

        {/* Campaign performance logs */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <CheckCircle className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Campaigns History & ROI Performance
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Campaign Name</th>
                  <th className="py-2.5 text-center">Channel</th>
                  <th className="py-2.5 text-center">Delivered / Opened</th>
                  <th className="py-2.5 text-center">Redeemed Coupons</th>
                  <th className="py-2.5 text-center">Revenue Generated</th>
                  <th className="py-2.5 text-right pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4">
                      <div>
                        <span className="text-slate-805 font-black block">{c.name}</span>
                        <span className="text-[8px] text-textColor-muted font-bold block mt-1 uppercase">Target: {c.audience}</span>
                      </div>
                    </td>
                    <td className="py-3 text-center text-primary font-extrabold">{c.channel}</td>
                    <td className="py-3 text-center text-slate-700">
                      {c.delivered} / <span className="text-success font-extrabold">{c.opened}</span>
                    </td>
                    <td className="py-3 text-center text-primary font-black">{c.redeemed} conversions</td>
                    <td className="py-3 text-center text-slate-800 font-black">₹{c.revenue.toLocaleString()}</td>
                    <td className="py-3 text-right pr-4">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        c.status === 'Sent'
                          ? 'bg-success/10 text-success'
                          : 'bg-amber-500/10 text-amber-605 animate-pulse'
                      }`}>
                        {c.status}
                      </span>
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
