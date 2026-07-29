import { create } from 'zustand';
import { Category, FoodItem, Variant, Modifier, AddOn, HappyHourConfig } from '../types/menu';
import { localStorageService } from '../../../services/mock/localStorage';

// Seeding static database items
const SEED_CATEGORIES: Category[] = [
  { id: 'cat-breakfast', name: 'Breakfast', emoji: '🍽', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&h=200&q=80', description: 'Fresh morning South Indian breakfast items', displayOrder: 1, available: true },
  { id: 'cat-meals', name: 'Meals', emoji: '🥘', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&h=200&q=80', description: 'Traditional heavy platters & rice varieties', displayOrder: 2, available: true },
  { id: 'cat-dinner', name: 'Dinner', emoji: '🍛', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&h=200&q=80', description: 'Parottas, rotis, and evening curries', displayOrder: 3, available: true },
  { id: 'cat-beverages', name: 'Beverages', emoji: '🥤', image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=300&h=200&q=80', description: 'Hot filter coffee, ginger tea, and juices', displayOrder: 4, available: true },
  { id: 'cat-desserts', name: 'Desserts', emoji: '🍰', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=300&h=200&q=80', description: 'Authentic payasams, kesaris, and sweets', displayOrder: 5, available: true },
];

const SEED_FOOD_ITEMS: FoodItem[] = [
  // Breakfast
  {
    id: 'br-1',
    name: 'Masala Dosa',
    tamilName: 'மசாலா தோசை',
    category: 'cat-breakfast',
    subCategory: 'Dosa',
    description: 'Crispy rice crepe stuffed with spiced potato masala, served with 3 chutneys and hot sambar.',
    shortDescription: 'Crispy potato-stuffed crepe.',
    price: 110,
    prepTime: 8,
    calories: 320,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 1,
    available: true,
    bestSeller: true,
    chefSpecial: false,
    todaySpecial: true,
    recommended: true,
    healthy: false,
    festival: false,
    displayOrder: 1,
    variants: [
      { id: 'v-1', name: 'Regular', price: 110, prepTime: 8 },
      { id: 'v-2', name: 'Cheese Masala', price: 140, prepTime: 10 }
    ],
    modifiers: [
      { id: 'm-1', name: 'Extra Potato Masala', price: 25, available: true },
      { id: 'm-2', name: 'Ghee Roast Splash', price: 20, available: true }
    ],
    addOns: [
      { id: 'a-1', name: 'Filter Coffee Combo', price: 30, available: true },
      { id: 'a-2', name: 'Medu Vada (1 Pc)', price: 35, available: true }
    ]
  },
  {
    id: 'br-2',
    name: 'Ghee Pongal',
    tamilName: 'நெய் பொங்கல்',
    category: 'cat-breakfast',
    subCategory: 'Pongal',
    description: 'Steaming hot rice and lentil mash cooked with clarified butter, cumin, pepper, and cashews.',
    shortDescription: 'Clarified butter rice and lentils.',
    price: 95,
    prepTime: 6,
    calories: 380,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 0,
    available: true,
    bestSeller: false,
    chefSpecial: true,
    todaySpecial: false,
    recommended: true,
    healthy: false,
    festival: true,
    displayOrder: 2,
    variants: [],
    modifiers: [
      { id: 'm-3', name: 'Extra Cashews', price: 30, available: true },
      { id: 'm-4', name: 'Extra Sambar Splash', price: 0, available: true }
    ],
    addOns: []
  },
  {
    id: 'br-3',
    name: 'Medu Vada (Plate)',
    tamilName: 'மெதுவடை',
    category: 'cat-breakfast',
    subCategory: 'Vada',
    description: 'Crispy fried black gram donuts infused with onions, ginger, green chilies, and pepper.',
    shortDescription: 'Crispy savory fritters.',
    price: 70,
    prepTime: 5,
    calories: 220,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 1,
    available: true,
    bestSeller: true,
    chefSpecial: false,
    todaySpecial: false,
    recommended: false,
    healthy: false,
    festival: false,
    displayOrder: 3,
    variants: [],
    modifiers: [],
    addOns: []
  },
  {
    id: 'br-4',
    name: 'Steamed Idli (2 Pcs)',
    tamilName: 'இட்லி',
    category: 'cat-breakfast',
    subCategory: 'Idli',
    description: 'Soft, fluffy steamed rice-lentil cakes served with sambar and traditional spicy podi.',
    shortDescription: 'Soft steamed rice cakes.',
    price: 50,
    prepTime: 4,
    calories: 140,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 0,
    available: true,
    bestSeller: false,
    chefSpecial: false,
    todaySpecial: false,
    recommended: false,
    healthy: true,
    festival: false,
    displayOrder: 4,
    variants: [],
    modifiers: [
      { id: 'm-5', name: 'Ghee Podi Toss', price: 20, available: true }
    ],
    addOns: []
  },
  {
    id: 'br-7',
    name: 'Mini Tiffin Special',
    tamilName: 'மினி டிபன்',
    category: 'cat-breakfast',
    subCategory: 'Combo',
    description: 'A grand breakfast sampler platter: 1 Mini Idli, 1 Mini Pongal, 1 Mini Rava Kesari, and 1 Mini Masala Dosa.',
    shortDescription: 'South Indian breakfast combo sampler.',
    price: 140,
    prepTime: 8,
    calories: 450,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 1,
    available: true,
    bestSeller: true,
    chefSpecial: true,
    todaySpecial: true,
    recommended: true,
    healthy: false,
    festival: false,
    displayOrder: 5,
    variants: [],
    modifiers: [],
    addOns: [
      { id: 'a-3', name: 'Filter Coffee Cup', price: 25, available: true }
    ]
  },
  
  // Meals
  {
    id: 'ml-1',
    name: 'South Indian Meals',
    tamilName: 'தென்னிந்திய சாப்பாடு',
    category: 'cat-meals',
    subCategory: 'Rice Platters',
    description: 'Authentic Tamil Nadu meals: Ponni Rice, Sambar, Rasam, Vatha Kuzhambu, Poriyal, Kootu, Appalam, Pickle, and thick Curd.',
    shortDescription: 'Grand South Indian lunch platter.',
    price: 180,
    prepTime: 12,
    calories: 780,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 1,
    available: true,
    bestSeller: true,
    chefSpecial: false,
    todaySpecial: false,
    recommended: true,
    healthy: false,
    festival: false,
    displayOrder: 1,
    variants: [
      { id: 'v-3', name: 'Mini Meals', price: 130, prepTime: 10 },
      { id: 'v-4', name: 'Full Meals', price: 180, prepTime: 12 }
    ],
    modifiers: [
      { id: 'm-6', name: 'Extra Ponni Rice Scoop', price: 30, available: true },
      { id: 'm-7', name: 'Ney (Ghee) Drizzle', price: 15, available: true }
    ],
    addOns: [
      { id: 'a-4', name: 'Sweet Kesari Extra', price: 25, available: true },
      { id: 'a-5', name: 'Masala Vadai (2 Pcs)', price: 30, available: true }
    ]
  },
  {
    id: 'ml-3',
    name: 'Elaneer Payasam Rice Combo',
    tamilName: 'இளநீர் பாயசம் சாப்பாடு',
    category: 'cat-meals',
    subCategory: 'Rice Platters',
    description: 'Mini meals combo featuring choice variety rice served with freshly chilled Elaneer Payasam dessert.',
    shortDescription: 'Meals combo with dessert payasam.',
    price: 150,
    prepTime: 10,
    calories: 620,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 1,
    available: false, // Out of stock to test filter
    bestSeller: false,
    chefSpecial: true,
    todaySpecial: false,
    recommended: false,
    healthy: false,
    festival: true,
    displayOrder: 2,
    variants: [],
    modifiers: [],
    addOns: []
  },

  // Dinner
  {
    id: 'dn-1',
    name: 'Malabar Parotta (2 Pcs)',
    tamilName: 'பரோட்டா',
    category: 'cat-dinner',
    subCategory: 'Breads',
    description: 'Layered flakey flatbread prepared from refined flour, toasted golden, served with delicious vegetable salna.',
    shortDescription: 'Layered flakey parottas.',
    price: 90,
    prepTime: 8,
    calories: 420,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 2,
    available: true,
    bestSeller: true,
    chefSpecial: false,
    todaySpecial: true,
    recommended: true,
    healthy: false,
    festival: false,
    displayOrder: 1,
    variants: [],
    modifiers: [
      { id: 'm-8', name: 'Extra Spicy Salna', price: 0, available: true }
    ],
    addOns: []
  },
  {
    id: 'dn-2',
    name: 'Ceylon Veg Kothu Parotta',
    tamilName: 'கொத்து பரோட்டா',
    category: 'cat-dinner',
    subCategory: 'Kothu',
    description: 'Minced parotta shredded and stir-fried with spiced vegetables, curry leaves, and local street masalas.',
    shortDescription: 'Minced spiced shredded parottas.',
    price: 130,
    prepTime: 10,
    calories: 490,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 3,
    available: true,
    bestSeller: false,
    chefSpecial: true,
    todaySpecial: false,
    recommended: false,
    healthy: false,
    festival: false,
    displayOrder: 2,
    variants: [],
    modifiers: [],
    addOns: []
  },

  // Beverages
  {
    id: 'bv-1',
    name: 'South Indian Filter Coffee',
    tamilName: 'பில்டர் காபி',
    category: 'cat-beverages',
    subCategory: 'Coffee',
    description: 'Traditional frothed chicory coffee brewed in a brass filter, served hot in a dabarah cup set.',
    shortDescription: 'Chicory brewed frothed coffee.',
    price: 40,
    prepTime: 3,
    calories: 120,
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 0,
    available: true,
    bestSeller: true,
    chefSpecial: false,
    todaySpecial: false,
    recommended: true,
    healthy: false,
    festival: false,
    displayOrder: 1,
    variants: [
      { id: 'v-5', name: 'Regular', price: 40, prepTime: 3 },
      { id: 'v-6', name: 'Large Double', price: 60, prepTime: 3 }
    ],
    modifiers: [
      { id: 'm-9', name: 'Less Sugar', price: 0, available: true },
      { id: 'm-10', name: 'Strong Decoction Extra', price: 5, available: true }
    ],
    addOns: []
  },
  
  // Desserts
  {
    id: 'ds-1',
    name: 'Pineapple Kesari',
    tamilName: 'அன்னாசி கேசரி',
    category: 'cat-desserts',
    subCategory: 'Sweets',
    description: 'Semolina dessert cooked with sugar, ghee, cardamom, cashew nuts, and crushed sweet pineapples.',
    shortDescription: 'Sweet semolina pineapple halwa.',
    price: 80,
    prepTime: 5,
    calories: 290,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=300&h=200&q=80',
    veg: true,
    spicyLevel: 0,
    available: true,
    bestSeller: false,
    chefSpecial: false,
    todaySpecial: false,
    recommended: false,
    healthy: false,
    festival: false,
    displayOrder: 1,
    variants: [],
    modifiers: [],
    addOns: []
  }
];

interface MenuState {
  categories: Category[];
  foodItems: FoodItem[];
  happyHour: HappyHourConfig;
  activeSeason: 'summer' | 'winter' | 'festival' | 'holiday' | 'weekend' | 'none';

  // Category Actions
  addCategory: (cat: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, cat: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (newCats: Category[]) => void;

  // Food Items Actions
  addFoodItem: (item: Omit<FoodItem, 'id'>) => void;
  updateFoodItem: (id: string, item: Partial<FoodItem>) => void;
  deleteFoodItem: (id: string) => void;
  duplicateFoodItem: (id: string) => void;
  reorderFoodItems: (newItems: FoodItem[]) => void;

  // Bulk operations
  bulkUpdateAvailability: (ids: string[], available: boolean) => void;
  bulkMoveCategory: (ids: string[], categoryId: string) => void;
  bulkUpdatePrice: (ids: string[], percent: number, absolute?: number) => void;
  bulkDelete: (ids: string[]) => void;

  // Config actions
  setHappyHour: (happyHour: HappyHourConfig) => void;
  setActiveSeason: (season: MenuState['activeSeason']) => void;

  // Analytics helper getters
  getMostSold: () => { name: string; qty: number; total: number }[];
  getLeastSold: () => { name: string; qty: number }[];
  getOutOfStockItems: () => FoodItem[];
  getRecentlyAdded: () => FoodItem[];
  getNeedsImage: () => FoodItem[];
  getPopularCategory: () => { name: string; count: number } | null;
  getRevenueSummary: () => { today: number; week: number; month: number };
}

const ITEMS_DB_KEY = 'dineflow_menu_items';
const CAT_DB_KEY = 'dineflow_categories';
const HAPPY_DB_KEY = 'dineflow_happyhour';
const SEASON_DB_KEY = 'dineflow_season';

export const useMenuStore = create<MenuState>((set, get) => {
  // Initialize and seed from localstorage or load seeds
  const initialCats = localStorageService.get<Category[]>(CAT_DB_KEY, SEED_CATEGORIES);
  const initialItems = localStorageService.get<FoodItem[]>(ITEMS_DB_KEY, SEED_FOOD_ITEMS);
  const initialHappy = localStorageService.get<HappyHourConfig>(HAPPY_DB_KEY, {
    enabled: true,
    startTime: '15:00',
    endTime: '18:00',
    discountPercent: 15
  });
  const initialSeason = localStorageService.get<MenuState['activeSeason']>(SEASON_DB_KEY, 'none');

  // Make sure we write seeds if they were empty
  if (!localStorage.getItem(CAT_DB_KEY)) {
    localStorageService.set(CAT_DB_KEY, SEED_CATEGORIES);
  }
  if (!localStorage.getItem(ITEMS_DB_KEY)) {
    localStorageService.set(ITEMS_DB_KEY, SEED_FOOD_ITEMS);
  }

  return {
    categories: initialCats,
    foodItems: initialItems,
    happyHour: initialHappy,
    activeSeason: initialSeason,

    // Category CRUD
    addCategory: (cat) => {
      set((state) => {
        const id = `cat-${Math.floor(Math.random() * 90000) + 10000}`;
        const nextCats = [...state.categories, { ...cat, id }];
        localStorageService.set(CAT_DB_KEY, nextCats);
        return { categories: nextCats };
      });
    },

    updateCategory: (id, updated) => {
      set((state) => {
        const nextCats = state.categories.map((c) => (c.id === id ? { ...c, ...updated } : c));
        localStorageService.set(CAT_DB_KEY, nextCats);
        return { categories: nextCats };
      });
    },

    deleteCategory: (id) => {
      set((state) => {
        const nextCats = state.categories.filter((c) => c.id !== id);
        // Also untag food items
        const nextItems = state.foodItems.map((f) => f.category === id ? { ...f, category: 'cat-breakfast' } : f);
        localStorageService.set(CAT_DB_KEY, nextCats);
        localStorageService.set(ITEMS_DB_KEY, nextItems);
        return { categories: nextCats, foodItems: nextItems };
      });
    },

    reorderCategories: (newCats) => {
      set(() => {
        const reordered = newCats.map((c, idx) => ({ ...c, displayOrder: idx + 1 }));
        localStorageService.set(CAT_DB_KEY, reordered);
        return { categories: reordered };
      });
    },

    // Food CRUD
    addFoodItem: (item) => {
      set((state) => {
        const id = `food-${Math.floor(Math.random() * 90000) + 10000}`;
        const nextItems = [...state.foodItems, { ...item, id }];
        localStorageService.set(ITEMS_DB_KEY, nextItems);
        return { foodItems: nextItems };
      });
    },

    updateFoodItem: (id, updated) => {
      set((state) => {
        const nextItems = state.foodItems.map((f) => (f.id === id ? { ...f, ...updated } : f));
        localStorageService.set(ITEMS_DB_KEY, nextItems);
        return { foodItems: nextItems };
      });
    },

    deleteFoodItem: (id) => {
      set((state) => {
        const nextItems = state.foodItems.filter((f) => f.id !== id);
        localStorageService.set(ITEMS_DB_KEY, nextItems);
        return { foodItems: nextItems };
      });
    },

    duplicateFoodItem: (id) => {
      set((state) => {
        const target = state.foodItems.find((f) => f.id === id);
        if (!target) return {};
        const duplicatedId = `food-${Math.floor(Math.random() * 90000) + 10000}`;
        const dupeItem: FoodItem = {
          ...target,
          id: duplicatedId,
          name: `${target.name} (Copy)`,
          tamilName: target.tamilName ? `${target.tamilName} (நகல்)` : '',
          displayOrder: target.displayOrder + 1,
        };
        const nextItems = [...state.foodItems];
        const targetIdx = state.foodItems.findIndex((f) => f.id === id);
        nextItems.splice(targetIdx + 1, 0, dupeItem);

        localStorageService.set(ITEMS_DB_KEY, nextItems);
        return { foodItems: nextItems };
      });
    },

    reorderFoodItems: (newItems) => {
      set(() => {
        const reordered = newItems.map((f, idx) => ({ ...f, displayOrder: idx + 1 }));
        localStorageService.set(ITEMS_DB_KEY, reordered);
        return { foodItems: reordered };
      });
    },

    // Bulk Actions
    bulkUpdateAvailability: (ids, available) => {
      set((state) => {
        const next = state.foodItems.map((f) => ids.includes(f.id) ? { ...f, available } : f);
        localStorageService.set(ITEMS_DB_KEY, next);
        return { foodItems: next };
      });
    },

    bulkMoveCategory: (ids, categoryId) => {
      set((state) => {
        const next = state.foodItems.map((f) => ids.includes(f.id) ? { ...f, category: categoryId } : f);
        localStorageService.set(ITEMS_DB_KEY, next);
        return { foodItems: next };
      });
    },

    bulkUpdatePrice: (ids, percent, absolute) => {
      set((state) => {
        const next = state.foodItems.map((f) => {
          if (!ids.includes(f.id)) return f;
          let newPrice = f.price;
          if (absolute !== undefined) {
            newPrice = absolute;
          } else {
            newPrice = Math.round(f.price * (1 + percent / 100));
          }
          // Also apply to variants if they exist
          const nextVariants = f.variants.map((v) => {
            let nPrice = v.price;
            if (absolute !== undefined) {
              nPrice = absolute;
            } else {
              nPrice = Math.round(v.price * (1 + percent / 100));
            }
            return { ...v, price: nPrice };
          });
          return { ...f, price: newPrice, variants: nextVariants };
        });
        localStorageService.set(ITEMS_DB_KEY, next);
        return { foodItems: next };
      });
    },

    bulkDelete: (ids) => {
      set((state) => {
        const next = state.foodItems.filter((f) => !ids.includes(f.id));
        localStorageService.set(ITEMS_DB_KEY, next);
        return { foodItems: next };
      });
    },

    setHappyHour: (happyHour) => {
      set(() => {
        localStorageService.set(HAPPY_DB_KEY, happyHour);
        return { happyHour };
      });
    },

    setActiveSeason: (activeSeason) => {
      set(() => {
        localStorageService.set(SEASON_DB_KEY, activeSeason);
        return { activeSeason };
      });
    },

    // Analytics Getters (Faking based on seed data keys)
    getMostSold: () => [
      { name: 'Masala Dosa', qty: 245, total: 26950 },
      { name: 'Filter Coffee', qty: 180, total: 7200 },
      { name: 'South Indian Meals', qty: 142, total: 25560 },
      { name: 'Malabar Parotta', qty: 110, total: 9900 },
    ],

    getLeastSold: () => [
      { name: 'Pineapple Kesari', qty: 12 },
      { name: 'Steamed Idli (2 Pcs)', qty: 18 },
    ],

    getOutOfStockItems: () => {
      const items = get().foodItems;
      return items.filter((f) => !f.available);
    },

    getRecentlyAdded: () => {
      const items = get().foodItems;
      // return last 3 items
      return items.slice(-3);
    },

    getNeedsImage: () => {
      const items = get().foodItems;
      // Filter out standard Unsplash placeholders or return empty
      return items.filter((f) => !f.image || f.image.includes('placeholder'));
    },

    getPopularCategory: () => {
      const items = get().foodItems;
      const cats = get().categories;
      const counts: Record<string, number> = {};
      items.forEach((it) => {
        counts[it.category] = (counts[it.category] || 0) + 1;
      });
      let maxCatId = '';
      let maxCount = 0;
      Object.entries(counts).forEach(([catId, count]) => {
        if (count > maxCount) {
          maxCount = count;
          maxCatId = catId;
        }
      });
      const matched = cats.find((c) => c.id === maxCatId);
      return matched ? { name: matched.name, count: maxCount } : null;
    },

    getRevenueSummary: () => {
      // Fake revenue math
      return {
        today: 43250,
        week: 285400,
        month: 1125800
      };
    }
  };
});
