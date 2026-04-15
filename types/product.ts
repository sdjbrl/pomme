export type ProductCategory =
  | "phones"
  | "laptops"
  | "desktops"
  | "tablets"
  | "watches"
  | "audio"
  | "accessories";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariant {
  label: string;
  value: string;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  isNew: boolean;
  specs: ProductSpec[];
  colorVariants: ProductVariant[];
  storageVariants: ProductVariant[];
  relatedSlugs: string[];
}

export interface CategoryMeta {
  slug: ProductCategory;
  label: string;
  headline: string;
  description: string;
  startingPrice: number;
  heroImage: string;
}
