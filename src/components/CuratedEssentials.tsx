/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { Eye, Plus } from 'lucide-react';

interface CuratedEssentialsProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  onViewAllClick: () => void;
}

export default function CuratedEssentials({
  onProductClick,
  onAddToCart,
  onViewAllClick,
}: CuratedEssentialsProps) {
  // Get curated items from our catalog
  const largeProduct = PRODUCTS.find((p) => p.id === 'sculpt-one-piece') || PRODUCTS[0];
  const rightTopProduct = PRODUCTS.find((p) => p.id === 'high-waist-brief') || PRODUCTS[5];
  const rightBottomProduct = PRODUCTS.find((p) => p.id === 'linear-bralette') || PRODUCTS[6];

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product, 'M'); // Default size M for quick add
  };

  return (
    <section id="curated-essentials" className="py-24 bg-brand-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header bar */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-brand-on-surface font-normal">
              Curated Essentials
            </h3>
            <p className="font-sans text-xs sm:text-sm text-brand-on-surface-variant mt-2 tracking-wide">
              Selected silhouettes for the discerning traveler.
            </p>
          </div>
          <button
            id="view-all-curated"
            onClick={onViewAllClick}
            className="font-sans text-xs tracking-widest text-brand-primary border-b border-brand-primary/30 pb-1 hover:border-brand-primary transition-all uppercase font-medium cursor-pointer"
          >
            VIEW ALL PRODUCTS
          </button>
        </div>

        {/* Compact Grid with Reduced Image Sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1 */}
          <div 
            id={`curated-featured-${largeProduct.id}`}
            onClick={() => onProductClick(largeProduct)}
            className="group cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[3/4] max-h-[340px] overflow-hidden bg-brand-surface shadow-xs rounded-sm border border-brand-outline-variant/20">
              <img
                src={largeProduct.image}
                alt={largeProduct.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-xs opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex justify-between items-center shadow-md rounded-sm">
                <span className="font-sans text-[9px] text-brand-primary tracking-wider font-bold">VIEW DETAILED FIT</span>
                <div className="flex space-x-1.5">
                  <button
                    onClick={(e) => handleQuickAdd(e, largeProduct)}
                    className="p-1.5 bg-brand-primary text-white rounded-full hover:bg-brand-primary/90 transition-colors shadow-sm"
                    title="Quick Add Size M"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    className="p-1.5 bg-brand-bg text-brand-on-surface rounded-full hover:bg-brand-container transition-colors shadow-sm"
                    title="View details"
                  >
                    <Eye size={12} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-between items-start px-1">
              <div>
                <h4 className="font-serif text-base text-brand-on-surface group-hover:text-brand-primary transition-colors duration-300 font-normal leading-snug">
                  {largeProduct.name}
                </h4>
                <p className="font-sans text-[10px] text-brand-secondary mt-0.5 uppercase tracking-widest">{largeProduct.colorName}</p>
              </div>
              <p className="font-sans text-sm text-brand-on-surface-variant font-semibold">
                ${largeProduct.price.toFixed(2)} USD
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div 
            id={`curated-side-${rightTopProduct.id}`}
            onClick={() => onProductClick(rightTopProduct)}
            className="group cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[3/4] max-h-[340px] overflow-hidden bg-brand-surface shadow-xs rounded-sm border border-brand-outline-variant/20">
              <img
                src={rightTopProduct.image}
                alt={rightTopProduct.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-xs opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex justify-between items-center shadow-md rounded-sm">
                <span className="font-sans text-[9px] text-brand-primary tracking-wider font-bold">VIEW DETAILED FIT</span>
                <div className="flex space-x-1.5">
                  <button
                    onClick={(e) => handleQuickAdd(e, rightTopProduct)}
                    className="p-1.5 bg-brand-primary text-white rounded-full hover:bg-brand-primary/90 transition-colors shadow-sm"
                    title="Quick Add Size M"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    className="p-1.5 bg-brand-bg text-brand-on-surface rounded-full hover:bg-brand-container transition-colors shadow-sm"
                    title="View details"
                  >
                    <Eye size={12} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-between items-start px-1">
              <div>
                <h4 className="font-serif text-base text-brand-on-surface group-hover:text-brand-primary transition-colors duration-300 font-normal leading-snug">
                  {rightTopProduct.name}
                </h4>
                <p className="font-sans text-[10px] text-brand-secondary mt-0.5 uppercase tracking-widest">{rightTopProduct.colorName}</p>
              </div>
              <p className="font-sans text-sm text-brand-on-surface-variant font-semibold">
                ${rightTopProduct.price.toFixed(2)} USD
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div 
            id={`curated-side-${rightBottomProduct.id}`}
            onClick={() => onProductClick(rightBottomProduct)}
            className="group cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[3/4] max-h-[340px] overflow-hidden bg-brand-surface shadow-xs rounded-sm border border-brand-outline-variant/20">
              <img
                src={rightBottomProduct.image}
                alt={rightBottomProduct.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-xs opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex justify-between items-center shadow-md rounded-sm">
                <span className="font-sans text-[9px] text-brand-primary tracking-wider font-bold">VIEW DETAILED FIT</span>
                <div className="flex space-x-1.5">
                  <button
                    onClick={(e) => handleQuickAdd(e, rightBottomProduct)}
                    className="p-1.5 bg-brand-primary text-white rounded-full hover:bg-brand-primary/90 transition-colors shadow-sm"
                    title="Quick Add Size M"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    className="p-1.5 bg-brand-bg text-brand-on-surface rounded-full hover:bg-brand-container transition-colors shadow-sm"
                    title="View details"
                  >
                    <Eye size={12} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-between items-start px-1">
              <div>
                <h4 className="font-serif text-base text-brand-on-surface group-hover:text-brand-primary transition-colors duration-300 font-normal leading-snug">
                  {rightBottomProduct.name}
                </h4>
                <p className="font-sans text-[10px] text-brand-secondary mt-0.5 uppercase tracking-widest">{rightBottomProduct.colorName}</p>
              </div>
              <p className="font-sans text-sm text-brand-on-surface-variant font-semibold">
                ${rightBottomProduct.price.toFixed(2)} USD
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
