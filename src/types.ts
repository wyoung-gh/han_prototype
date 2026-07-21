/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductCategory = 'one-pieces' | 'bikinis' | 'resortwear';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  colorName: string;
  colorHex?: string;
  image: string;
  description: string;
  details?: string[];
  isCurated?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export type ActiveTab = 'home' | 'shop' | 'our-story' | 'contact' | 'swim-classes';

export interface FilterOptions {
  category: 'all' | 'one-pieces' | 'bikinis' | 'resortwear';
  color: string;
  priceRange: [number, number];
}

export type SortOption = 'featured' | 'price-low-high' | 'price-high-low' | 'name-asc';
