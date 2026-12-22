import type { BasketEntry, CategoryId, FoodItem, HeroDish, MenuCategory, MenuTag } from '../types/menu';

/* Approved refined Menu Classification. M076 intentionally remains unpublished. */
export const categories: MenuCategory[] = [
  { id: 'breakfast-egg', name: 'BREAKFAST & EGGS', description: 'Eggs, plantain, yam and Indomie dishes.' },
  { id: 'rice-pasta', name: 'RICE & PASTA', description: 'Rice dishes, white-rice meals and pasta.' },
  { id: 'soups', name: 'SOUPS', description: 'Classic, mixed, pepper and seafood soups.' },
  { id: 'stews-sauces', name: 'STEWS & SAUCES', description: 'Meat, fish, vegetable and seafood stews.' },
  { id: 'grills-proteins', name: 'GRILLS & PROTEINS', description: 'Barbecue, suya, protein dishes and extras.' },
  { id: 'nigerian-specials', name: 'NIGERIAN SPECIALS', description: 'Local favourites from the approved menu.' },
  { id: 'swallows', name: 'SWALLOWS', description: 'Traditional swallow varieties for your soup.' },
  { id: 'sides-salads', name: 'SIDES & SALADS', description: 'Extra sides and fresh salads.' }
];

type SeedItem = [id: string, name: string, category: CategoryId, subcategory: string, price: number | null, tags?: MenuTag[]];

const seed: SeedItem[] = [
  ['M001', 'Omelette Special', 'breakfast-egg', 'Eggs & Indomie', 3000], ['M002', 'Fried Eggs & Plantain', 'breakfast-egg', 'Eggs & Indomie', 6000],
  ['M003', 'Boiled Plantain & Egg Sauce', 'breakfast-egg', 'Eggs & Indomie', 6000], ['M004', 'Vegetable Indomie & Fried Eggs', 'breakfast-egg', 'Eggs & Indomie', 6000],
  ['M005', 'Egg Sauce & White Rice', 'breakfast-egg', 'Eggs & Indomie', 6000], ['M006', 'Fried Yam & Egg Sauce', 'breakfast-egg', 'Eggs & Indomie', 10000],
  ['M007', 'Boiled Yam & Egg Sauce', 'breakfast-egg', 'Eggs & Indomie', 10000], ['M008', 'Fried Eggs & Yam', 'breakfast-egg', 'Eggs & Indomie', 10000],

  ['M009', 'Jollof Rice', 'rice-pasta', 'Rice Dishes', 7000], ['M010', 'Fried Rice', 'rice-pasta', 'Rice Dishes', 7000],
  ['M011', 'Vegetable Jollof Rice', 'rice-pasta', 'Rice Dishes', 7500], ['M012', 'Pilau Rice', 'rice-pasta', 'Rice Dishes', 5000],
  ['M013', 'Coconut Rice', 'rice-pasta', 'Rice Dishes', 7000], ['M014', 'Nigerian Red Oil Rice', 'rice-pasta', 'Rice Dishes', 8000, ['Seafood']],
  ['M015', 'Jollof Rice with Turkey', 'rice-pasta', 'Rice Dishes', 9000, ['Turkey']], ['M016', 'Fried Rice with Turkey', 'rice-pasta', 'Rice Dishes', 9000, ['Turkey']],
  ['M017', 'White Rice & Stew with Beans', 'rice-pasta', 'White Rice with Stew', 8000], ['M018', 'White Rice & Vegetable Stew', 'rice-pasta', 'White Rice with Stew', 8000],
  ['M019', 'Banga Stew with White Rice', 'rice-pasta', 'White Rice with Stew', 9000], ['M020', 'Jollof Spaghetti', 'rice-pasta', 'Pasta', 5000],
  ['M021', 'Jollof Macaroni', 'rice-pasta', 'Pasta', 5000], ['M022', 'White Macaroni with Stew', 'rice-pasta', 'Pasta', 8000], ['M023', 'White Spaghetti with Stew', 'rice-pasta', 'Pasta', 8000],

  ['M024', 'Egusi Soup', 'soups', 'Classic Soups', 6000], ['M025', 'Okro Soup', 'soups', 'Classic Soups', 6000], ['M026', 'White Soup', 'soups', 'Classic Soups', 7000],
  ['M027', 'Vegetable Soup', 'soups', 'Classic Soups', 6000], ['M028', 'Bitter Leaf Soup', 'soups', 'Classic Soups', 7000], ['M029', 'Ogbono Soup', 'soups', 'Classic Soups', 6000],
  ['M030', 'Efo Riro', 'soups', 'Classic Soups', 6000], ['M031', 'Afang Soup', 'soups', 'Classic Soups', 6000], ['M032', 'Banga Soup', 'soups', 'Classic Soups', 7000],
  ['M033', 'Egusi & Ogbono Mix', 'soups', 'Mixed Soups', 7000], ['M034', 'Ogbono & Okro Mix', 'soups', 'Mixed Soups', 7000],
  ['M035', 'Vegetable & Egusi Mix', 'soups', 'Mixed Soups', 7000], ['M036', 'Bitter Leaf & Egusi Mix', 'soups', 'Mixed Soups', 7000],
  ['M037', 'Goat Meat Pepper Soup', 'soups', 'Pepper Soups', 7000], ['M038', 'Chicken Pepper Soup', 'soups', 'Pepper Soups', 7000],
  ['M039', 'Fish Pepper Soup', 'soups', 'Pepper Soups', 7000, ['Seafood']], ['M040', 'Turkey Pepper Soup', 'soups', 'Pepper Soups', 10000, ['Turkey']],
  ['M041', 'Banga Soup with Periwinkles', 'soups', 'Seafood Soups', 10000, ['VIP', 'Seafood']], ['M042', 'Vegetable Soup with Periwinkles', 'soups', 'Seafood Soups', 10000, ['VIP', 'Seafood']],
  ['M043', 'Afang Soup with Periwinkles', 'soups', 'Seafood Soups', 18000, ['VIP', 'Seafood']],

  ['M044', 'Chicken Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 6000], ['M045', 'Beef Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 6000],
  ['M046', 'Goat Meat Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 6000], ['M047', 'Fish Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 6000, ['Seafood']],
  ['M048', 'Tilapia Fish Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 7000, ['Seafood']], ['M049', 'Cow Leg / Cow Skin Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 6000],
  ['M050', 'Cow Assorted Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 6000], ['M051', 'Turkey Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 10000, ['Turkey']],
  ['M052', 'Vegetable Stew', 'stews-sauces', 'Meat, Fish & Vegetable Stews', 6000], ['M053', 'Ofada Stew with Prawns', 'stews-sauces', 'Seafood Stews', 10000, ['VIP', 'Seafood']],
  ['M054', 'Efo Riro with Prawns', 'stews-sauces', 'Seafood Stews', 10000, ['VIP', 'Seafood']],

  ['M055', 'Barbecue Chicken', 'grills-proteins', 'Barbecue & Suya', 12000], ['M056', 'Barbecue Fish', 'grills-proteins', 'Barbecue & Suya', 10000, ['Seafood']],
  ['M057', 'Beef Suya', 'grills-proteins', 'Barbecue & Suya', 10000], ['M058', 'Peppered Goat Meat', 'grills-proteins', 'Protein Dishes', 7000],
  ['M059', 'Peppered Turkey', 'grills-proteins', 'Protein Dishes', 10000, ['Turkey']], ['M060', 'Fried Turkey', 'grills-proteins', 'Protein Dishes', 4000, ['Turkey']],
  ['M061', 'Chicken', 'grills-proteins', 'Extra Proteins', 1500], ['M062', 'Beef', 'grills-proteins', 'Extra Proteins', 1000],
  ['M063', 'Fried Goat Meat', 'grills-proteins', 'Extra Proteins', 1000], ['M064', 'Fish', 'grills-proteins', 'Extra Proteins', 1000, ['Seafood']],
  ['M065', 'Kpomo', 'grills-proteins', 'Extra Proteins', 1000], ['M066', 'Cow Leg', 'grills-proteins', 'Extra Proteins', 1000],
  ['M067', 'Fried Gizzard', 'grills-proteins', 'Extra Proteins', 2500], ['M068', 'Peppered Gizzard', 'grills-proteins', 'Extra Proteins', 4000],

  ['M069', 'Moi-Moi', 'nigerian-specials', 'Local Favourites', 6000], ['M070', 'Jollof Plantain & Beans', 'nigerian-specials', 'Local Favourites', 7000],
  ['M071', 'Roasted Plantain & Ukpaka Sauce', 'nigerian-specials', 'Local Favourites', 8000],
  ['M072', 'Garri (Eba)', 'swallows', 'Swallow Varieties', 2000], ['M073', 'Semovite', 'swallows', 'Swallow Varieties', 1500],
  ['M074', 'Cassava Fufu', 'swallows', 'Swallow Varieties', 1500], ['M075', 'Poundo', 'swallows', 'Swallow Varieties', 5000],
  ['M076', 'White Rice', 'sides-salads', 'Sides', null], ['M077', 'Boiled Yam', 'sides-salads', 'Sides', 5000],
  ['M078', 'Fried Plantain', 'sides-salads', 'Sides', 1000], ['M079', 'Plantain (Extra)', 'sides-salads', 'Sides', 1000],
  ['M080', 'Coleslaw', 'sides-salads', 'Salads', 2000], ['M081', 'Coleslaw with Chicken', 'sides-salads', 'Salads', 3000], ['M082', 'Nigerian Salad', 'sides-salads', 'Salads', 1000]
];

const variantsByItem: Record<string, FoodItem['variants']> = {
  M055: [{ id: 'half', name: 'Half', price: 12000 }, { id: 'full', name: 'Full', price: 22000 }],
  M056: [{ id: 'half', name: 'Half', price: 10000 }, { id: 'full', name: 'Full', price: 18000 }],
  M057: [{ id: 'half', name: 'Half', price: 10000 }, { id: 'one-kg', name: '1 kg', price: 18000 }]
};

export const menuItems: FoodItem[] = seed.map(([id, name, category, subcategory, price, tags = []]) => ({
  id, name, category, subcategory, description: subcategory, details: `${name} - ${subcategory}.`, image: null, price,
  variants: variantsByItem[id], tags, available: true, published: id !== 'M076'
}));

export const heroDishes: HeroDish[] = [
  { id: 'M009', name: 'Jollof Rice', image: 'https://images.pexels.com/photos/13915043/pexels-photo-13915043.jpeg?auto=compress&cs=tinysrgb&w=700', alt: 'Jollof rice' },
  { id: 'M020', name: 'Jollof Spaghetti', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Plate_of_spaghetti_jollof.jpg?width=700', alt: 'Jollof spaghetti' },
  { id: 'M024', name: 'Egusi Soup', image: 'https://images.pexels.com/photos/35490114/pexels-photo-35490114.jpeg?auto=compress&cs=tinysrgb&w=700', alt: 'Egusi soup' }
];

export const sampleBasket: BasketEntry[] = [{ id: 'M009', quantity: 2 }, { id: 'M024', quantity: 1 }, { id: 'M075', quantity: 1 }, { id: 'M080', quantity: 3 }];
