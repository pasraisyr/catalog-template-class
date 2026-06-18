import type { Product } from '../types';

/**
 * Clean Code Principle: Static/Mock data should be decoupled from components and hooks.
 * This makes it simple to swap the mock data for an API call in the future without
 * modifying component layouts or structure.
 */
export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Minimalist Leather Wallet',
    description: 'Ultra-slim wallet made from premium full-grain vegetable-tanned leather. Holds up to 8 cards and folded cash.',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    category: 'Fashion'
  },
  {
    id: 'prod-2',
    name: 'Wireless Ergonomic Keyboard',
    description: 'Split mechanical keyboard designed for maximum typing comfort. Features silent brown switches and backlighting.',
    price: 349.00,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    category: 'Gadgets'
  },
  {
    id: 'prod-3',
    name: 'Insulated Stainless Steel Flask',
    description: 'Double-wall vacuum insulated bottle. Keeps your cold brew icy for 24 hours or your latte steaming hot for 12 hours.',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    category: 'Lifestyle'
  },
  {
    id: 'prod-4',
    name: 'Premium Single-Origin Coffee Beans',
    description: 'Ethiopian Yirgacheffe medium roast. Notes of bergamot, floral jasmine, and bright lemon acidity. 250g bag.',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80',
    category: 'Food & Drinks'
  },
  {
    id: 'prod-5',
    name: 'Active Noise Cancelling Headphones',
    description: 'Over-ear headphones with hybrid ANC technology, pristine audio quality, and up to 40 hours of battery life.',
    price: 499.00,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    category: 'Gadgets'
  },
  {
    id: 'prod-6',
    name: 'Classic Linen Button-Up Shirt',
    description: 'Tailored fit shirt crafted from 100% organic European linen. Breathable, pre-washed, and perfect for warm weather.',
    price: 159.00,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
    category: 'Fashion'
  },
  {
    id: 'prod-7',
    name: 'Matte Ceramic Coffee Mug',
    description: 'Handcrafted stoneware mug with a tactile matte finish. Holds 350ml of your favorite morning brew.',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    category: 'Lifestyle'
  },
  {
    id: 'prod-8',
    name: 'Organic Matcha Green Tea Powder',
    description: 'Ceremonial grade stone-ground Uji matcha. Rich in antioxidants with a smooth, sweet, and vibrant umami flavor. 40g.',
    price: 79.00,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
    category: 'Food & Drinks'
  }
];

// Helper to get unique categories for the filters
export const categories = ['All', ...new Set(products.map(p => p.category))];
