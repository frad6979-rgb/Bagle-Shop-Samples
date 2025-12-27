import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Bagels (The Base)
  {
    id: 'b1',
    name: 'Hot Everything',
    price: 3.00,
    description: 'Fresh out the oven. The gold standard.',
    category: 'Bagels',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b2',
    name: 'Sesame Supreme',
    price: 3.00,
    description: 'Coated top and bottom. Maximum crunch.',
    category: 'Bagels',
    image: 'https://images.unsplash.com/photo-1558024920-b41e1887dc32?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b3',
    name: 'Truffle Salt Salt',
    price: 3.50,
    description: 'Sea salt infused with black truffle. Decadent.',
    category: 'Bagels',
    image: 'https://images.unsplash.com/photo-1598155523122-3842334d6c10?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b4',
    name: 'Cheddar Jalapeño',
    price: 3.50,
    description: 'Bubbling cheese crust with a spicy kick.',
    category: 'Bagels',
    image: 'https://images.unsplash.com/photo-1614746603429-c6628b36873c?auto=format&fit=crop&q=80&w=800'
  },

  // Sandwiches (The Creations)
  {
    id: 's1',
    name: 'The Sunday Lox',
    price: 16.00,
    description: 'House-cured beet lox, dill cream cheese, capers, pickled onions.',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1512152272829-e3139601d179?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'BEC 2.0',
    price: 11.00,
    description: 'Thick-cut maple bacon, soft scramble, sharp cheddar, chili crisp.',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's3',
    name: 'The Avo Mash',
    price: 12.50,
    description: 'Smashed avocado, chili flakes, lemon zest, radishes on open face.',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's4',
    name: 'Whitefish Salad',
    price: 13.00,
    description: 'Smoked whitefish, scallions, tomato, on a toasted pumpernickel.',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&q=80&w=800'
  },

  // Coffee & Drinks
  {
    id: 'c1',
    name: 'Nitro Cold Brew',
    price: 5.50,
    description: 'Velvety texture, high caffeine. No ice needed.',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-48dbf1399192?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c2',
    name: 'Iced Matcha Latte',
    price: 6.00,
    description: 'Ceremonial grade matcha, oat milk, dash of vanilla.',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1515825838458-f2a94b20105a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c3',
    name: 'Fresh Squeezed OJ',
    price: 5.00,
    description: 'Juiced every morning. 100% oranges.',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800'
  },

  // Schmears (Dozen)
  {
    id: 'x1',
    name: 'Scallion Tub',
    price: 8.00,
    description: '8oz tub of our famous scallion cream cheese.',
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&q=80&w=800'
  }
];

export const CATEGORIES = ['All', 'Bagels', 'Sandwiches', 'Coffee', 'Sides'];

// Custom Builder Options
export const BAGEL_BASES = [
  'Everything', 'Plain', 'Sesame', 'Poppy', 'Pumpernickel', 'Cinnamon Raisin', 'Whole Wheat', 'Egg', 'Salt'
];

export const BUILDER_INGREDIENTS = [
  // Spreads
  { id: 'spread_plain', name: 'Plain Cream Cheese', price: 0, category: 'Spreads' },
  { id: 'spread_scallion', name: 'Scallion Cream Cheese', price: 0.5, category: 'Spreads' },
  { id: 'spread_veggie', name: 'Veggie Cream Cheese', price: 0.5, category: 'Spreads' },
  { id: 'spread_lox', name: 'Lox Spread', price: 1.5, category: 'Spreads' },
  { id: 'spread_butter', name: 'Butter', price: 0, category: 'Spreads' },
  
  // Proteins
  { id: 'prot_nova', name: 'Nova Lox', price: 6.0, category: 'Proteins' },
  { id: 'prot_bacon', name: 'Bacon', price: 3.0, category: 'Proteins' },
  { id: 'prot_egg', name: 'Fried Egg', price: 2.0, category: 'Proteins' },
  { id: 'prot_turkey', name: 'Turkey', price: 3.0, category: 'Proteins' },

  // Veggies
  { id: 'veg_avo', name: 'Avocado', price: 2.5, category: 'Veggies' },
  { id: 'veg_tomato', name: 'Tomato', price: 0.5, category: 'Veggies' },
  { id: 'veg_redonion', name: 'Red Onion', price: 0, category: 'Veggies' },
  { id: 'veg_capers', name: 'Capers', price: 0, category: 'Veggies' },
  { id: 'veg_cuke', name: 'Cucumber', price: 0.5, category: 'Veggies' }
];