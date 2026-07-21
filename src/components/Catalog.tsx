/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { Product, SortOption, ProductCategory } from '../types';
import { PRODUCTS } from '../data';

interface CatalogProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  selectedCategory: 'all' | ProductCategory;
  setSelectedCategory: (category: 'all' | ProductCategory) => void;
}

export default function Catalog({
  onProductClick,
  onAddToCart,
  selectedCategory,
  setSelectedCategory,
}: CatalogProps) {
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedSort, setSelectedSort] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<number>(350);

  // Extract unique colors for filtering
  const colors = useMemo(() => {
    const allColors = PRODUCTS.map((p) => p.colorName);
    return ['all', ...Array.from(new Set(allColors))];
  }, []);

  // Filter and Sort the products
  const processedProducts = useMemo(() => {
    let list = [...PRODUCTS];

    // Filter by Category
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    // Filter by Color
    if (selectedColor !== 'all') {
      list = list.filter((p) => p.colorName === selectedColor);
    }

    // Filter by Price range
    list = list.filter((p) => p.price <= priceRange);

    // Sort
    if (selectedSort === 'price-low-high') {
      list.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-high-low') {
      list.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [selectedCategory, selectedColor, selectedSort, priceRange]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedColor('all');
    setPriceRange(350);
    setSelectedSort('featured');
  };

  return (
    <div id="catalog-container" className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Title Section */}
      <header className="mb-12 text-center animate-fade-in-up">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-brand-on-surface mb-3 font-normal tracking-wide">
          Shop All
        </h1>
        <p className="font-sans text-sm sm:text-base text-brand-secondary max-w-2xl mx-auto leading-relaxed font-light">
          A curated selection of artisanal swimwear designed for the modern woman. Embracing quiet luxury through sustainable fabrics and timeless silhouettes.
        </p>
      </header>

      {/* Main Responsive Grid: Left Sidebar (1/4) & Right Product Grid (3/4) */}
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* LEFT COLUMN: SIDEBAR */}
        <aside id="catalog-sidebar" className="w-full lg:w-64 flex-shrink-0 bg-brand-surface lg:sticky lg:top-28 z-20 border border-brand-outline-variant/30 lg:border-none p-5 lg:p-0 rounded-sm">
          
          {/* 1. Category Indicator (Shows current collection) */}
          <div className="mb-6 pb-6 border-b border-brand-outline-variant/30">
            <span className="font-sans text-[10px] tracking-[0.25em] text-brand-primary font-bold block mb-1.5 uppercase">
              CURRENTLY SHOPPING
            </span>
            <h2 className="font-serif text-2xl text-brand-on-surface font-semibold capitalize tracking-wide">
              {selectedCategory === 'all' ? 'All Collections' : selectedCategory.replace('-', ' ')}
            </h2>
            <p className="font-sans text-xs text-brand-secondary mt-2 leading-relaxed">
              {selectedCategory === 'all' && "Explore our complete range of premium Italian-sculpted swimwear and resort essentials."}
              {selectedCategory === 'one-pieces' && "Flattering silhouettes with sculpted, high-compression support and clean seams."}
              {selectedCategory === 'bikinis' && "Timeless, minimalist two-piece essentials designed for perfect sunlines."}
              {selectedCategory === 'resortwear' && "Effortless, flowy fabrics transitioning perfectly from shoreline to evening cocktails."}
            </p>
          </div>

          {/* 2. Collections Filter list */}
          <div className="mb-6 pb-6 border-b border-brand-outline-variant/30">
            <h3 className="font-sans text-xs tracking-widest text-brand-on-surface font-bold uppercase mb-3">
              COLLECTIONS
            </h3>
            <div className="flex flex-col space-y-1">
              {[
                { id: 'all', label: 'All Swim & Resort' },
                { id: 'one-pieces', label: 'One Pieces' },
                { id: 'bikinis', label: 'Bikinis' },
                { id: 'resortwear', label: 'Resort Wear' }
              ].map((item) => (
                <button
                  key={item.id}
                  id={`sidebar-collection-item-${item.id}`}
                  onClick={() => setSelectedCategory(item.id as any)}
                  className={`text-left font-sans text-xs tracking-wider uppercase py-2 border-l-2 pl-3 transition-all cursor-pointer ${
                    selectedCategory === item.id
                      ? 'border-brand-primary text-brand-primary font-semibold bg-brand-container/30'
                      : 'border-transparent text-brand-on-surface-variant hover:text-brand-primary hover:border-brand-primary-light/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Color Filter list */}
          <div className="mb-6 pb-6 border-b border-brand-outline-variant/30">
            <h3 className="font-sans text-xs tracking-widest text-brand-on-surface font-bold uppercase mb-3.5">
              COLORWAY
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {colors.map((color) => (
                <button
                  key={color}
                  id={`sidebar-color-item-${color}`}
                  onClick={() => setSelectedColor(color)}
                  className={`font-sans text-[10px] tracking-wider py-1.5 px-3 rounded-full uppercase border transition-all cursor-pointer ${
                    selectedColor === color
                      ? 'bg-brand-primary text-white border-brand-primary shadow-sm font-medium'
                      : 'bg-brand-surface text-brand-on-surface-variant border-brand-outline-variant/40 hover:border-brand-primary'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Price Slider */}
          <div className="mb-6 pb-6 lg:border-none border-b border-brand-outline-variant/30">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-sans text-xs tracking-widest text-brand-on-surface font-bold uppercase">
                MAX PRICE
              </h3>
              <span className="font-sans text-xs font-semibold text-brand-primary">${priceRange} USD</span>
            </div>
            <input
              id="sidebar-price-range"
              type="range"
              min="100"
              max="350"
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-1 bg-brand-outline-variant rounded-lg appearance-none cursor-pointer accent-brand-primary"
            />
            <div className="flex justify-between text-[10px] text-brand-secondary mt-2 font-mono">
              <span>$100</span>
              <span>$350</span>
            </div>
          </div>

          {/* 5. Clear Filters Action */}
          {(selectedCategory !== 'all' || selectedColor !== 'all' || priceRange < 350) && (
            <button
              id="sidebar-clear-filters"
              onClick={handleResetFilters}
              className="w-full py-2.5 bg-brand-container hover:bg-brand-outline-variant/20 text-brand-primary hover:text-brand-on-surface font-sans text-[11px] tracking-widest font-semibold flex items-center justify-center space-x-2 transition-all rounded-sm border border-brand-outline-variant/30 uppercase cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>CLEAR FILTERS</span>
            </button>
          )}

        </aside>

        {/* RIGHT COLUMN: PRODUCT GRID AND SORT PANEL */}
        <div className="flex-grow w-full">
          
          {/* Grid control bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-brand-outline-variant/30 pb-4 mb-8 gap-4">
            
            {/* Sorting */}
            <div className="relative">
              <select
                id="catalog-sort-select"
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value as SortOption)}
                className="appearance-none bg-transparent pr-8 pl-4 py-2 border border-brand-outline-variant/50 text-brand-on-surface-variant hover:text-brand-primary hover:border-brand-primary rounded-sm font-sans text-xs tracking-widest outline-none cursor-pointer uppercase"
              >
                <option value="featured">SORT BY: FEATURED</option>
                <option value="price-low-high">PRICE: LOW TO HIGH</option>
                <option value="price-high-low">PRICE: HIGH TO LOW</option>
                <option value="name-asc">NAME: A-Z</option>
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-secondary" />
            </div>

            {/* Counter */}
            <div className="font-sans text-[10px] tracking-widest text-brand-secondary font-medium">
              {processedProducts.length} ARTICLES DISPLAYED
            </div>
          </div>

          {/* Product Grid */}
          <section id="product-grid" className="mb-24">
            {processedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-16">
                {processedProducts.map((p) => (
                  <div
                    key={p.id}
                    id={`product-card-${p.id}`}
                    className="group cursor-pointer flex flex-col h-full"
                    onClick={() => onProductClick(p)}
                  >
                    {/* Image Container with aspect ratio [3/4] */}
                    <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-brand-container shadow-sm rounded-sm">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 ease-out"
                        loading="lazy"
                      />
                      
                      {/* Hover Quick Add Action Bar */}
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <button
                          id={`quick-add-${p.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(p, 'M'); // Add default size M
                          }}
                          className="w-full bg-brand-on-surface text-brand-surface py-3 font-sans text-[11px] tracking-widest font-semibold hover:bg-brand-primary transition-colors uppercase rounded-sm shadow-md cursor-pointer"
                        >
                          QUICK ADD
                        </button>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="text-center mt-auto">
                      <h3 className="font-serif text-lg group-hover:text-brand-primary transition-colors duration-300 font-medium mb-1 text-brand-on-surface">
                        {p.name}
                      </h3>
                      <p className="font-sans text-[10px] tracking-widest text-brand-secondary mb-2 uppercase">
                        {p.colorName}
                      </p>
                      <p className="font-sans text-sm text-brand-on-surface font-medium">
                        ${p.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-brand-container/10 border border-dashed border-brand-outline-variant/50 rounded-sm">
                <p className="font-serif text-xl text-brand-on-surface mb-2">No Swimwear Found</p>
                <p className="font-sans text-xs text-brand-secondary mb-6">Try adjusting your filters or color selection.</p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-brand-on-surface text-brand-surface hover:bg-brand-primary font-sans text-xs tracking-widest transition-colors uppercase rounded-sm font-semibold cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </section>

        </div>

      </div>

    </div>
  );
}
