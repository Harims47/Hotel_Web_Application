import React, { useState } from 'react';
import { useRestaurantStore } from '../store/restaurantStore';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';
import { Percent, Info } from 'lucide-react';

export const TaxesChargesTab: React.FC = () => {
  const taxConfig = useRestaurantStore((state) => state.taxConfig);
  const updateTaxConfig = useRestaurantStore((state) => state.updateTaxConfig);

  const [cgst, setCgst] = useState(taxConfig.cgst.toString());
  const [sgst, setSgst] = useState(taxConfig.sgst.toString());
  const [igst, setIgst] = useState(taxConfig.igst.toString());
  const [serviceTax, setServiceTax] = useState(taxConfig.serviceTax.toString());
  const [enableServiceCharge, setEnableServiceCharge] = useState(taxConfig.enableServiceCharge);
  const [serviceChargePercent, setServiceChargePercent] = useState(taxConfig.serviceChargePercent.toString());

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cgstVal = parseFloat(cgst) || 0;
    const sgstVal = parseFloat(sgst) || 0;
    const igstVal = parseFloat(igst) || 0;
    const serviceTaxVal = parseFloat(serviceTax) || 0;
    const serviceChargePercentVal = parseFloat(serviceChargePercent) || 0;

    updateTaxConfig({
      cgst: cgstVal,
      sgst: sgstVal,
      igst: igstVal,
      serviceTax: serviceTaxVal,
      enableServiceCharge,
      serviceChargePercent: serviceChargePercentVal,
    });

    toast.success('Tax rules and service fee margins saved successfully!');
  };

  const handleReset = () => {
    setCgst(taxConfig.cgst.toString());
    setSgst(taxConfig.sgst.toString());
    setIgst(taxConfig.igst.toString());
    setServiceTax(taxConfig.serviceTax.toString());
    setEnableServiceCharge(taxConfig.enableServiceCharge);
    setServiceChargePercent(taxConfig.serviceChargePercent.toString());
    toast.info('Taxes configurations reset to active schema.');
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6 select-none max-w-3xl animate-fadeIn">
      <div>
        <h3 className="text-base font-extrabold text-textColor">Tax & Service Charges</h3>
        <p className="text-xs text-textColor-muted mt-0.5">
          Configure active GST, SGST, CGST bounds, and optional service fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Taxes Grid Card */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
            GST & Government Levies
          </span>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="CGST (%)"
              type="number"
              step="0.01"
              value={cgst}
              onChange={(e) => setCgst(e.target.value)}
              placeholder="e.g. 2.5"
              required
            />
            <Input
              label="SGST (%)"
              type="number"
              step="0.01"
              value={sgst}
              onChange={(e) => setSgst(e.target.value)}
              placeholder="e.g. 2.5"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="IGST (%)"
              type="number"
              step="0.01"
              value={igst}
              onChange={(e) => setIgst(e.target.value)}
              placeholder="e.g. 5.0"
              required
            />
            <Input
              label="Service Tax (%)"
              type="number"
              step="0.01"
              value={serviceTax}
              onChange={(e) => setServiceTax(e.target.value)}
              placeholder="e.g. 0.0"
              required
            />
          </div>

          <div className="flex gap-2 p-3 bg-[#FFF8F2]/30 border border-primary/5 rounded-xl mt-1.5 items-start">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-[10px] text-textColor-muted leading-relaxed font-medium">
              Note: CGST + SGST represent Local sales levies (e.g. 5% total vegetarian tax). IGST governs out-of-state operations.
            </p>
          </div>
        </div>

        {/* Service Charges Card */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
            Restaurant Service Surcharge
          </span>

          <div className="flex items-center justify-between p-3 border border-primary/5 rounded-xl bg-[#FFF8F2]/20">
            <div>
              <p className="text-xs font-bold text-textColor">Enable Service Charge</p>
              <p className="text-[10px] text-textColor-muted mt-0.5">
                Automatically append a service fee to final bills
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEnableServiceCharge(!enableServiceCharge)}
              className={`w-11 h-6 rounded-full transition-colors relative outline-none border border-primary/10 ${
                enableServiceCharge ? 'bg-primary' : 'bg-textColor-light/20'
              }`}
            >
              <span
                className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform ${
                  enableServiceCharge ? 'translate-x-5.5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          <Input
            label="Service Charge Percentage (%)"
            type="number"
            step="0.1"
            value={serviceChargePercent}
            onChange={(e) => setServiceChargePercent(e.target.value)}
            disabled={!enableServiceCharge}
            placeholder="e.g. 5.0"
            required
          />

          <div className="flex gap-2 p-3 bg-[#FFF8F2]/30 border border-primary/5 rounded-xl items-start mt-4">
            <Percent className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-[10px] text-textColor-muted leading-relaxed font-medium">
              Service charges are optional gratuity fees appended directly to the subtotal before GST calculation.
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-end border-t border-primary/5 pt-4">
        <Button type="button" variant="outline" onClick={handleReset} className="rounded-xl h-11">
          Reset Configs
        </Button>
        <Button type="submit" className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark">
          Save Rules
        </Button>
      </div>
    </form>
  );
};
