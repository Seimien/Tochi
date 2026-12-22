export type CategoryId =
  | 'breakfast-egg'
  | 'rice-pasta'
  | 'soups'
  | 'stews-sauces'
  | 'grills-proteins'
  | 'nigerian-specials'
  | 'swallows'
  | 'sides-salads';

export type MenuTag = 'VIP' | 'Turkey' | 'Seafood';

export interface MenuCategory {
  id: CategoryId;
  name: string;
  description: string;
}

export interface MenuVariant {
  id: string;
  name: string;
  price: number;
}

export interface FoodItem {
  /** Stable public identifier from the approved menu classification. */
  id: string;
  name: string;
  category: CategoryId;
  subcategory: string;
  description: string;
  details: string;
  image: string | null;
  /** Null means the restaurant has not confirmed a sellable price. */
  price: number | null;
  variants?: MenuVariant[];
  tags: MenuTag[];
  available: boolean;
  /** Unpublished records stay in source data but are never customer-facing. */
  published: boolean;
}

export interface BasketEntry {
  id: string;
  quantity: number;
  variantId?: string;
  instructions?: string;
}

export interface BasketLine {
  key: string;
  item: FoodItem;
  quantity: number;
  variant?: MenuVariant;
  unitPrice: number;
  instructions?: string;
  subtotal: number;
}

export interface HeroDish {
  id: string;
  name: string;
  image: string;
  alt: string;
}
