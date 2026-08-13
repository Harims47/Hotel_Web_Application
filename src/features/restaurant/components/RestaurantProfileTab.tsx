import React, { useState } from 'react';
import { useRestaurantStore } from '../store/restaurantStore';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';
import { Upload, X, RotateCw, Image as ImageIcon } from 'lucide-react';

export const RestaurantProfileTab: React.FC = () => {
  const profile = useRestaurantStore((state) => state.profile);
  const updateProfile = useRestaurantStore((state) => state.updateProfile);

  const [formData, setFormData] = useState(profile);
  const [logoPreview, setLogoPreview] = useState<string | undefined>(profile.logoUrl);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Image size must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setLogoPreview(dataUrl);
        setFormData((prev) => ({ ...prev, logoUrl: dataUrl }));
        toast.success('Logo uploaded and ready to save!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropMock = () => {
    toast.success('Simulated: Logo cropped to 1:1 aspect ratio perfectly!');
  };

  const handleRemoveLogo = () => {
    setLogoPreview(undefined);
    setFormData((prev) => ({ ...prev, logoUrl: undefined }));
    toast.info('Logo queued for removal.');
  };

  const handleResetProfile = () => {
    setFormData(profile);
    setLogoPreview(profile.logoUrl);
    toast.info('Form fields reset to current settings.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('Restaurant name is required');
      return;
    }
    updateProfile(formData);
    toast.success('Restaurant profile updated successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 select-none max-w-4xl animate-fadeIn">
      <div>
        <h3 className="text-base font-extrabold text-textColor">Restaurant Profile</h3>
        <p className="text-xs text-textColor-muted mt-0.5">
          Configure corporate credentials, FSSAI licensing, and branding symbols.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Logo preview and controls */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col items-center justify-center text-center gap-4">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
            Brand Logo
          </span>

          <div className="relative w-28 h-28 rounded-2xl border-2 border-dashed border-primary/20 flex items-center justify-center overflow-hidden bg-[#FFF8F2]/20 group">
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="Logo preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <ImageIcon className="w-10 h-10 text-textColor-light/50" />
            )}
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="w-full">
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <span className="flex items-center justify-center gap-1.5 px-3 py-2 border border-primary/15 rounded-xl text-xs font-bold text-textColor hover:bg-primary/5 cursor-pointer transition-all duration-150">
                <Upload className="w-3.5 h-3.5 text-primary" />
                <span>Upload Logo</span>
              </span>
            </label>

            {logoPreview && (
              <div className="grid grid-cols-2 gap-1.5 w-full">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCropMock}
                  className="rounded-lg text-[10px] h-8 font-extrabold"
                >
                  Crop Image
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRemoveLogo}
                  className="rounded-lg text-[10px] h-8 font-extrabold border-danger/20 hover:bg-danger/5 text-danger"
                >
                  Remove
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Form fields */}
        <div className="md:col-span-2 bg-white p-5 rounded-2xl border border-primary/10 shadow-premium grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Restaurant Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g. Sri Annapoorna"
            className="sm:col-span-2"
          />
          
          <Input
            label="Business Type"
            name="businessType"
            value={formData.businessType}
            onChange={handleChange}
            placeholder="e.g. Fine Dining"
          />

          <Input
            label="GST Number"
            name="gstNumber"
            value={formData.gstNumber}
            onChange={handleChange}
            placeholder="e.g. 33AAAAA1111A1Z1"
          />

          <Input
            label="FSSAI License Number"
            name="fssaiNumber"
            value={formData.fssaiNumber}
            onChange={handleChange}
            placeholder="14-digit license number"
          />

          <Input
            label="Contact Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Landline or mobile"
          />

          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="contact@restaurant.com"
          />

          <Input
            label="Website URL"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="https://restaurant.com"
          />

          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Street Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={2}
              className="w-full px-3.5 py-2.5 rounded-xl border border-primary/10 bg-white text-xs font-semibold text-textColor focus:outline-none focus:border-primary/30 shadow-sm"
              placeholder="Full address details"
            />
          </div>

          <Input
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Coimbatore"
          />

          <Input
            label="State"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="Tamil Nadu"
          />

          <Input
            label="Postal Code"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="641002"
          />

          <Input
            label="Country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="India"
          />

          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Description / Bio
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-3.5 py-2.5 rounded-xl border border-primary/10 bg-white text-xs font-semibold text-textColor focus:outline-none focus:border-primary/30 shadow-sm"
              placeholder="Brief description of the restaurant heritage..."
            />
          </div>
        </div>
      </div>

      {/* Action triggers */}
      <div className="flex gap-3 justify-end border-t border-primary/5 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleResetProfile}
          className="rounded-xl h-11"
        >
          Reset Form
        </Button>
        <Button
          type="submit"
          className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark"
        >
          Save Profile Changes
        </Button>
      </div>
    </form>
  );
};
