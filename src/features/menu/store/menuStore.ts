import { create } from 'zustand';
import { Category, FoodItem, Variant, Modifier, AddOn, HappyHourConfig } from '../types/menu';
import { localStorageService } from '../../../services/mock/localStorage';

// Seeding static database items
const SEED_CATEGORIES: Category[] = [
  {
    "id": "cat-starters",
    "name": "Starters",
    "emoji": "🍟",
    "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Crispy starters & kids favorites",
    "displayOrder": 1,
    "available": true
  },
  {
    "id": "cat-burger",
    "name": "Burgers",
    "emoji": "🍔",
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Vibrant burgers",
    "displayOrder": 2,
    "available": true
  },
  {
    "id": "cat-pizza",
    "name": "Pizza",
    "emoji": "🍕",
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Delicious hot pizzas",
    "displayOrder": 3,
    "available": true
  },
  {
    "id": "cat-pasta-soup",
    "name": "Pasta & Soup",
    "emoji": "🍜",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Pastas, soups and salads",
    "displayOrder": 4,
    "available": true
  },
  {
    "id": "cat-chinese-delights",
    "name": "Chinese Delights",
    "emoji": "🥟",
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Hakka noodles & gravies",
    "displayOrder": 5,
    "available": true
  },
  {
    "id": "cat-rice-biryani",
    "name": "Rice & Biryani",
    "emoji": "🍛",
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Fried rice & special gravies",
    "displayOrder": 6,
    "available": true
  },
  {
    "id": "cat-arabian-mandi",
    "name": "Arabian & Mandi",
    "emoji": "🌯",
    "image": "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Alfaham, Shawaya & Mandhi",
    "displayOrder": 7,
    "available": true
  },
  {
    "id": "cat-shakes-mocktails",
    "name": "Shakes & Mocktails",
    "emoji": "🥤",
    "image": "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&w=300&h=200&q=80",
    "description": "Chilled drinks & shakes",
    "displayOrder": 8,
    "available": true
  }
];

const SEED_FOOD_ITEMS: FoodItem[] = [
  {
    "id": "st-1",
    "name": "French Fries",
    "tamilName": "",
    "category": "cat-starters",
    "subCategory": "Veg Starters",
    "description": "Crispy golden fried potato wedges.",
    "shortDescription": "French Fries - Veg Starters",
    "price": 109,
    "prepTime": 6,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 1,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "st-2",
    "name": "Chicken Nuggets",
    "tamilName": "",
    "category": "cat-starters",
    "subCategory": "Non-Veg Starters",
    "description": "Tender chicken nuggets fried golden brown.",
    "shortDescription": "Chicken Nuggets - Non-Veg Starters",
    "price": 119,
    "prepTime": 7,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 2,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "st-3",
    "name": "Loaded Fries",
    "tamilName": "",
    "category": "cat-starters",
    "subCategory": "Veg Starters",
    "description": "Fries topped with cheese sauce & jalapeños.",
    "shortDescription": "Loaded Fries - Veg Starters",
    "price": 189,
    "prepTime": 7,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 3,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "st-4",
    "name": "Paneer Loaded Fries",
    "tamilName": "",
    "category": "cat-starters",
    "subCategory": "Veg Starters",
    "description": "Loaded fries topped with cottage cheese cubes.",
    "shortDescription": "Paneer Loaded Fries - Veg Starters",
    "price": 220,
    "prepTime": 8,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 4,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "st-5",
    "name": "Chicken Popcorn",
    "tamilName": "",
    "category": "cat-starters",
    "subCategory": "Kids Menu",
    "description": "Crispy bite-sized chicken popcorn nuggets.",
    "shortDescription": "Chicken Popcorn - Kids Menu",
    "price": 130,
    "prepTime": 6,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": true,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 5,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "st-6",
    "name": "Chicken Lollipop",
    "tamilName": "",
    "category": "cat-starters",
    "subCategory": "Kids Menu",
    "description": "Vibrant crispy drummettes served with dipping sauces.",
    "shortDescription": "Chicken Lollipop - Kids Menu",
    "price": 219,
    "prepTime": 8,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 6,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "bg-1",
    "name": "NS Special Burger",
    "tamilName": "",
    "category": "cat-burger",
    "subCategory": "Burgers",
    "description": "Our signature double-patty burger loaded with cheese.",
    "shortDescription": "NS Special Burger - Burgers",
    "price": 230,
    "prepTime": 9,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 7,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "bg-2",
    "name": "Chicken Zinger Burger",
    "tamilName": "",
    "category": "cat-burger",
    "subCategory": "Burgers",
    "description": "Extra crispy spicy zinger chicken breast fillet.",
    "shortDescription": "Chicken Zinger Burger - Burgers",
    "price": 179,
    "prepTime": 8,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 8,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "bg-3",
    "name": "BBQ Chicken Burger",
    "tamilName": "",
    "category": "cat-burger",
    "subCategory": "Burgers",
    "description": "Crispy chicken patty glazed in BBQ sauce.",
    "shortDescription": "BBQ Chicken Burger - Burgers",
    "price": 210,
    "prepTime": 8,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 9,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "bg-4",
    "name": "Lava Burger",
    "tamilName": "",
    "category": "cat-burger",
    "subCategory": "Burgers",
    "description": "Warm cheese-filled molten patty burger.",
    "shortDescription": "Lava Burger - Burgers",
    "price": 220,
    "prepTime": 8,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": true,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 10,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "bg-5",
    "name": "Veg Patty Burger",
    "tamilName": "",
    "category": "cat-burger",
    "subCategory": "Burgers",
    "description": "Crispy mixed vegetables patty with lettuce and mayo.",
    "shortDescription": "Veg Patty Burger - Burgers",
    "price": 100,
    "prepTime": 7,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 11,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "pz-1",
    "name": "Chicken Pizza",
    "tamilName": "",
    "category": "cat-pizza",
    "subCategory": "Pizzas",
    "description": "Hot pizza topped with spiced chicken chunks.",
    "shortDescription": "Chicken Pizza - Pizzas",
    "price": 359,
    "prepTime": 12,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 12,
    "variants": [
      {
        "id": "v-chicken-pizza-m",
        "name": "Medium",
        "price": 359
      },
      {
        "id": "v-chicken-pizza-l",
        "name": "Large",
        "price": 429
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "pz-2",
    "name": "BBQ Chicken Pizza",
    "tamilName": "",
    "category": "cat-pizza",
    "subCategory": "Pizzas",
    "description": "Pizza topped with BBQ chicken & red onions.",
    "shortDescription": "BBQ Chicken Pizza - Pizzas",
    "price": 379,
    "prepTime": 12,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 13,
    "variants": [
      {
        "id": "v-bbq-chicken-pizza-m",
        "name": "Medium",
        "price": 379
      },
      {
        "id": "v-bbq-chicken-pizza-l",
        "name": "Large",
        "price": 449
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "pz-3",
    "name": "Peri Peri Chicken Pizza",
    "tamilName": "",
    "category": "cat-pizza",
    "subCategory": "Pizzas",
    "description": "Spicy peri-peri chicken breast chunks pizza.",
    "shortDescription": "Peri Peri Chicken Pizza - Pizzas",
    "price": 389,
    "prepTime": 12,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 14,
    "variants": [
      {
        "id": "v-peri-peri-chicken-pizza-m",
        "name": "Medium",
        "price": 389
      },
      {
        "id": "v-peri-peri-chicken-pizza-l",
        "name": "Large",
        "price": 469
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "pz-4",
    "name": "Paneer Pizza",
    "tamilName": "",
    "category": "cat-pizza",
    "subCategory": "Pizzas",
    "description": "Cottage cheese pieces with capsicum and cheese.",
    "shortDescription": "Paneer Pizza - Pizzas",
    "price": 389,
    "prepTime": 12,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 15,
    "variants": [
      {
        "id": "v-paneer-pizza-m",
        "name": "Medium",
        "price": 389
      },
      {
        "id": "v-paneer-pizza-l",
        "name": "Large",
        "price": 469
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "pz-5",
    "name": "Margarita Pizza",
    "tamilName": "",
    "category": "cat-pizza",
    "subCategory": "Pizzas",
    "description": "Classic double-mozzarella cheese pizza.",
    "shortDescription": "Margarita Pizza - Pizzas",
    "price": 279,
    "prepTime": 11,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 16,
    "variants": [
      {
        "id": "v-margarita-pizza-m",
        "name": "Medium",
        "price": 279
      },
      {
        "id": "v-margarita-pizza-l",
        "name": "Large",
        "price": 349
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "ps-1",
    "name": "Chicken Arabian Pasta",
    "tamilName": "",
    "category": "cat-pasta-soup",
    "subCategory": "Pastas",
    "description": "Penne pasta tossed in garlic tomato sauce.",
    "shortDescription": "Chicken Arabian Pasta - Pastas",
    "price": 179,
    "prepTime": 9,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1621996346565-e3d5d6281292?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 17,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "ps-2",
    "name": "Pink Sauce Pasta",
    "tamilName": "",
    "category": "cat-pasta-soup",
    "subCategory": "Pastas",
    "description": "Pasta cooked in creamy mixed pink sauce.",
    "shortDescription": "Pink Sauce Pasta - Pastas",
    "price": 169,
    "prepTime": 8,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 18,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "ps-3",
    "name": "Veg Classic Alfredo Pasta",
    "tamilName": "",
    "category": "cat-pasta-soup",
    "subCategory": "Pastas",
    "description": "Rich white cheese butter sauce pasta.",
    "shortDescription": "Veg Classic Alfredo Pasta - Pastas",
    "price": 139,
    "prepTime": 8,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 19,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "ps-4",
    "name": "Chicken Broccoli Cream Soup",
    "tamilName": "",
    "category": "cat-pasta-soup",
    "subCategory": "Soups",
    "description": "Rich cream soup with broccoli & chicken.",
    "shortDescription": "Chicken Broccoli Cream Soup - Soups",
    "price": 159,
    "prepTime": 7,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 20,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "cd-1",
    "name": "Chicken Noodles",
    "tamilName": "",
    "category": "cat-chinese-delights",
    "subCategory": "Noodles",
    "description": "Stir fried noodles with egg and shredded chicken.",
    "shortDescription": "Chicken Noodles - Noodles",
    "price": 209,
    "prepTime": 8,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 21,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "cd-2",
    "name": "Schezwan Chicken Noodles",
    "tamilName": "",
    "category": "cat-chinese-delights",
    "subCategory": "Noodles",
    "description": "Spicy Schezwan wok-tossed noodles.",
    "shortDescription": "Schezwan Chicken Noodles - Noodles",
    "price": 219,
    "prepTime": 8,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 22,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "cd-3",
    "name": "Paneer Butter Masala",
    "tamilName": "",
    "category": "cat-chinese-delights",
    "subCategory": "Gravies",
    "description": "Cottage cheese cooked in rich butter gravy.",
    "shortDescription": "Paneer Butter Masala - Gravies",
    "price": 229,
    "prepTime": 8,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 23,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "cd-4",
    "name": "Gobi 65",
    "tamilName": "",
    "category": "cat-chinese-delights",
    "subCategory": "Dry Items",
    "description": "Spiced crispy deep fried cauliflower florets.",
    "shortDescription": "Gobi 65 - Dry Items",
    "price": 189,
    "prepTime": 6,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1601050690597-df056f70950?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 24,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "rb-1",
    "name": "Schezwan Chicken Fried Rice",
    "tamilName": "",
    "category": "cat-rice-biryani",
    "subCategory": "Rice",
    "description": "Spicy Schezwan chicken stir fried rice.",
    "shortDescription": "Schezwan Chicken Fried Rice - Rice",
    "price": 209,
    "prepTime": 8,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 25,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "rb-2",
    "name": "Chicken 65 Biryani",
    "tamilName": "",
    "category": "cat-rice-biryani",
    "subCategory": "Rice",
    "description": "Fragrant biryani rice served with crispy chicken 65.",
    "shortDescription": "Chicken 65 Biryani - Rice",
    "price": 260,
    "prepTime": 9,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 26,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "rb-3",
    "name": "Ghee Rice",
    "tamilName": "",
    "category": "cat-rice-biryani",
    "subCategory": "Rice",
    "description": "Fragrant rice cooked in pure cow ghee with cashews.",
    "shortDescription": "Ghee Rice - Rice",
    "price": 119,
    "prepTime": 5,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 27,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "rb-4",
    "name": "Butter Chicken Gravy",
    "tamilName": "",
    "category": "cat-rice-biryani",
    "subCategory": "Gravies",
    "description": "Rich creamy tomato butter chicken chunks gravy.",
    "shortDescription": "Butter Chicken Gravy - Gravies",
    "price": 249,
    "prepTime": 9,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 28,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "am-1",
    "name": "Chicken Mandhi (Half)",
    "tamilName": "",
    "category": "cat-arabian-mandi",
    "subCategory": "Mandi Specials",
    "description": "Traditional Mandhi rice served with grilled chicken half portion.",
    "shortDescription": "Chicken Mandhi (Half) - Mandi Specials",
    "price": 389,
    "prepTime": 12,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 29,
    "variants": [
      {
        "id": "v-chicken-mandhi-q",
        "name": "Quarter",
        "price": 209
      },
      {
        "id": "v-chicken-mandhi-h",
        "name": "Half",
        "price": 389
      },
      {
        "id": "v-chicken-mandhi-f",
        "name": "Full",
        "price": 729
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "am-2",
    "name": "Peri Peri Alfaham",
    "tamilName": "",
    "category": "cat-arabian-mandi",
    "subCategory": "Alfaham",
    "description": "Spicy peri peri charcoal grilled chicken.",
    "shortDescription": "Peri Peri Alfaham - Alfaham",
    "price": 269,
    "prepTime": 11,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 2,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 30,
    "variants": [
      {
        "id": "v-peri-peri-alfaham-q",
        "name": "Quarter",
        "price": 169
      },
      {
        "id": "v-peri-peri-alfaham-h",
        "name": "Half",
        "price": 269
      },
      {
        "id": "v-peri-peri-alfaham-f",
        "name": "Full",
        "price": 489
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "am-3",
    "name": "Regular Shawaya Chicken",
    "tamilName": "",
    "category": "cat-arabian-mandi",
    "subCategory": "Shawaya",
    "description": "Classic Arabian charcoal roasted chicken.",
    "shortDescription": "Regular Shawaya Chicken - Shawaya",
    "price": 230,
    "prepTime": 10,
    "calories": 540,
    "image": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
    "veg": false,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 31,
    "variants": [
      {
        "id": "v-regular-shawaya-q",
        "name": "Quarter",
        "price": 140
      },
      {
        "id": "v-regular-shawaya-h",
        "name": "Half",
        "price": 230
      },
      {
        "id": "v-regular-shawaya-f",
        "name": "Full",
        "price": 410
      }
    ],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "sm-1",
    "name": "Virgin Mojito",
    "tamilName": "",
    "category": "cat-shakes-mocktails",
    "subCategory": "Mojitos",
    "description": "Refreshing carbonated key-lime mint cooler.",
    "shortDescription": "Virgin Mojito - Mojitos",
    "price": 100,
    "prepTime": 4,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": true,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": true,
    "healthy": false,
    "festival": false,
    "displayOrder": 32,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "sm-2",
    "name": "Blue Berry Mojito",
    "tamilName": "",
    "category": "cat-shakes-mocktails",
    "subCategory": "Mojitos",
    "description": "Refreshing carbonated blueberry cooler.",
    "shortDescription": "Blue Berry Mojito - Mojitos",
    "price": 110,
    "prepTime": 4,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 33,
    "variants": [],
    "modifiers": [],
    "addOns": []
  },
  {
    "id": "sm-3",
    "name": "Kitkat Shake",
    "tamilName": "",
    "category": "cat-shakes-mocktails",
    "subCategory": "Special Shakes",
    "description": "Thick milk shake blended with crunchy Kitkat wafer bars.",
    "shortDescription": "Kitkat Shake - Special Shakes",
    "price": 119,
    "prepTime": 5,
    "calories": 320,
    "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80",
    "veg": true,
    "spicyLevel": 1,
    "available": true,
    "bestSeller": false,
    "chefSpecial": false,
    "todaySpecial": false,
    "recommended": false,
    "healthy": false,
    "festival": false,
    "displayOrder": 34,
    "variants": [],
    "modifiers": [],
    "addOns": []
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

const ITEMS_DB_KEY = 'dineflow_menu_items_v5';
const CAT_DB_KEY = 'dineflow_categories_v5';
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
