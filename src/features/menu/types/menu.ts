export interface Variant {
  id: string;
  name: string; // e.g. Regular, Large, Family Pack, Mini, Full, Half
  price: number;
  prepTime: number; // in minutes
}

export interface Modifier {
  id: string;
  name: string; // e.g. Extra Ghee, Extra Chutney, Parcel packing
  price: number;
  available: boolean;
}

export interface AddOn {
  id: string;
  name: string; // e.g. Soft Drinks, Water Bottle, Extra Curry
  price: number;
  available: boolean;
}

export interface ComboItem {
  itemId: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  emoji: string; // Visual icon representation (e.g. 🥞, 🥘)
  image: string; // Unsplash preview image URL
  description: string;
  displayOrder: number;
  available: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  tamilName: string; // Tamil Translation (e.g. இட்லி, தோசை)
  category: string; // Category ID
  subCategory: string; // e.g. Dosa, Idli, Pongal
  description: string;
  shortDescription: string;
  price: number;
  prepTime: number; // in minutes
  calories: number;
  image: string; // Food preview image URL
  veg: boolean; // Veg vs Non-Veg
  spicyLevel: 0 | 1 | 2 | 3; // 0=Mild, 1=Medium, 2=Hot, 3=Very Hot
  available: boolean;
  bestSeller: boolean;
  chefSpecial: boolean;
  todaySpecial: boolean;
  recommended: boolean;
  healthy: boolean;
  festival: boolean;
  displayOrder: number;
  variants: Variant[];
  modifiers: Modifier[];
  addOns: AddOn[];
}

export interface HappyHourConfig {
  enabled: boolean;
  startTime: string; // e.g. "15:00"
  endTime: string; // e.g. "18:00"
  discountPercent: number; // e.g. 15%
}
