export type CategoryId =
  | "smartphones"
  | "laptops"
  | "tablets"
  | "audio"
  | "gaming"
  | "cameras"
  | "smart-home"
  | "accessories";

export type StockStatus = "in-stock" | "low-stock" | "preorder" | "sold-out";

export interface Category {
  id: CategoryId;
  /** Display name, always set in caps by the UI. */
  name: string;
  /** Editorial one-liner used on the category index. */
  line: string;
  /** Image that fills the stage when this category is hovered. */
  image: string;
  index: string;
}

export interface ColorOption {
  name: string;
  /** Swatch fill. Two stops read as a finish, not a flat chip. */
  hex: string;
  hexAlt?: string;
}

export interface VariantOption {
  /** e.g. "256GB", "M4 Pro / 24GB" */
  label: string;
  /** Added to the base price. */
  priceDelta: number;
}

export interface SpecGroup {
  /** DISPLAY, PERFORMANCE, … */
  title: string;
  items: { label: string; value: string }[];
}

export interface StoryBlock {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  category: CategoryId;
  /** Short descriptor shown under the name on cards. */
  descriptor: string;
  /** One editorial sentence for the product hero. */
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  rating: number;
  reviews: number;
  stock: number;
  status: StockStatus;
  badges?: string[];
  /** Filterable capability tags. */
  features: string[];
  colors: ColorOption[];
  variants: VariantOption[];
  specs: SpecGroup[];
  story: StoryBlock[];
  /** Drives "new arrivals" ordering. ISO date. */
  released: string;
  featured?: boolean;
}

export interface CartLine {
  key: string;
  productId: string;
  color: string;
  variant: string;
  quantity: number;
  /** Unit price captured at add-time (base + variant delta). */
  unitPrice: number;
}

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

export interface Filters {
  categories: CategoryId[];
  brands: string[];
  features: string[];
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
}
