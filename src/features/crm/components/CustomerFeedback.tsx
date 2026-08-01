import React, { useState } from 'react';
import { useCRMStore } from '../store/crmStore';
import { Star, ShieldAlert, MessageSquare, Check } from 'lucide-react';
import { toast } from 'sonner';

export const CustomerFeedback: React.FC = () => {
  const { feedbackLogs, addFeedback } = useCRMStore();

  const [customerName, setCustomerName] = useState('');
  const [comment, setComment] = useState('');
  const [foodRating, setFoodRating] = useState(5);
  const [serviceRating, setServiceRating] = useState(5);
  const [ambienceRating, setAmbienceRating] = useState(5);
  const [valueRating, setValueRating] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !comment) {
      toast.error('Please enter customer name and comments.');
      return;
    }

    addFeedback({
      customerName,
      comment,
      foodRating,
      serviceRating,
      ambienceRating,
      valueRating
    });

    toast.success('Feedback review logged successfully.');
    setCustomerName('');
    setComment('');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Customer Reviews & Satisfaction Audits
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Log dining reviews, track average quality scores, and inspect customer complaints
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Log Feedback Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Record Table Review
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Log rating from table billing shift
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Customer Name</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="E.g. Rajesh Kumar K."
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Food Rating</label>
              <select
                value={foodRating}
                onChange={(e) => setFoodRating(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Service Rating</label>
              <select
                value={serviceRating}
                onChange={(e) => setServiceRating(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Ambience</label>
              <select
                value={ambienceRating}
                onChange={(e) => setAmbienceRating(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Value Score</label>
              <select
                value={valueRating}
                onChange={(e) => setValueRating(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Comments</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Dining notes..."
              className="h-16 p-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Submit Review
          </button>
        </form>

        {/* Feedback dashboard scorecard */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
              <Star className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
                Average Review Scorecards
              </h4>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center uppercase font-bold text-textColor-light">
              <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-slate-805 text-lg font-black block">4.8</span>
                <span className="text-[7.5px] text-textColor-muted font-bold block mt-1 uppercase tracking-wide">Food Quality</span>
              </div>
              <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-slate-805 text-lg font-black block">4.6</span>
                <span className="text-[7.5px] text-textColor-muted font-bold block mt-1 uppercase tracking-wide">Service speed</span>
              </div>
              <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-slate-805 text-lg font-black block">4.7</span>
                <span className="text-[7.5px] text-textColor-muted font-bold block mt-1 uppercase tracking-wide">Ambience theme</span>
              </div>
              <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-slate-805 text-lg font-black block">4.5</span>
                <span className="text-[7.5px] text-textColor-muted font-bold block mt-1 uppercase tracking-wide">Value for money</span>
              </div>
            </div>
          </div>

          {/* Feedback list */}
          <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
              <MessageSquare className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
                Recent Dining Reviews feed
              </h4>
            </div>

            <div className="flex flex-col gap-3.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
              {feedbackLogs.map((fb) => (
                <div key={fb.id} className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex flex-col gap-1.5 text-[9.5px] font-bold text-textColor-light">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-805 font-black">{fb.customerName}</span>
                    <span className="text-primary font-black">★ {((fb.foodRating + fb.serviceRating + fb.ambienceRating + fb.valueRating) / 4).toFixed(1)}</span>
                  </div>
                  <p className="text-[9px] text-textColor-muted leading-relaxed font-semibold italic">
                    "{fb.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
