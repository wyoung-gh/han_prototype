/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ShoppingBag, ShieldAlert, BadgeCheck, HelpCircle } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [addFeedback, setAddFeedback] = useState(false);

  if (!product) return null;

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAddFeedback(true);
    setTimeout(() => {
      setAddFeedback(false);
      onClose();
    }, 1500);
  };

  return (
    <div id="product-detail-modal-wrapper" className="fixed inset-0 z-[90] overflow-y-auto">
      {/* Backdrop */}
      <div
        id="detail-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-brand-on-surface/50 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Container */}
      <div className="flex items-center justify-center min-h-screen p-4 md:p-6 relative z-10">
        <div id="detail-modal-card" className="bg-brand-surface max-w-4xl w-full rounded-sm shadow-2xl relative overflow-hidden animate-fade-in-up border border-brand-outline-variant/25">
          
          {/* Close button */}
          <button
            id="close-detail-modal"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-brand-surface/80 hover:bg-brand-container text-brand-on-surface p-1.5 rounded-full transition-colors"
            aria-label="Close details"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left Column: Image with high quality */}
            <div className="relative aspect-[3/4] md:aspect-auto md:h-[600px] bg-brand-container">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-on-surface/5 mix-blend-overlay" />
            </div>

            {/* Right Column: Information details */}
            <div className="p-8 md:p-12 flex flex-col justify-between">
              <div>
                <span className="font-sans text-[10px] tracking-[0.3em] text-brand-primary font-bold block mb-2 uppercase">
                  {product.category.replace('-', ' ')}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-brand-on-surface mb-2 font-normal">
                  {product.name}
                </h3>
                <p className="font-sans text-lg font-semibold text-brand-primary mb-6">
                  ${product.price.toFixed(2)} USD
                </p>

                <div className="h-px bg-brand-outline-variant/20 my-4" />

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-brand-secondary leading-relaxed mb-6 font-light">
                  {product.description}
                </p>

                {/* Size Selector */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-sans text-xs tracking-wider text-brand-on-surface font-semibold uppercase">
                      Select Size
                    </span>
                    <button
                      onClick={() => alert('Bespoke fitting details:\n\nIf you are between sizes, we recommend sizing up for one-pieces due to compression lining, or sizing down for bikini briefs.')}
                      className="text-[10px] tracking-wider text-brand-primary font-medium flex items-center space-x-1 hover:underline"
                    >
                      <HelpCircle size={10} />
                      <span>SIZE GUIDE</span>
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        id={`size-btn-${size}`}
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 rounded-sm font-sans text-xs tracking-widest font-semibold border flex items-center justify-center transition-all ${
                          selectedSize === size
                            ? 'bg-brand-on-surface text-brand-surface border-brand-on-surface'
                            : 'border-brand-outline-variant/40 text-brand-on-surface hover:border-brand-primary hover:text-brand-primary'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color spec */}
                <div className="mb-6 flex items-center space-x-3">
                  <span className="font-sans text-xs tracking-wider text-brand-on-surface font-semibold uppercase">
                    Color:
                  </span>
                  <div className="flex items-center space-x-2 bg-brand-container-low px-3 py-1.5 rounded-full border border-brand-outline-variant/35">
                    {product.colorHex && (
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-brand-on-surface/10 inline-block"
                        style={{ backgroundColor: product.colorHex }}
                      />
                    )}
                    <span className="font-sans text-[10px] tracking-wider font-semibold text-brand-secondary uppercase">
                      {product.colorName}
                    </span>
                  </div>
                </div>

                {/* Structured Fabric Details list */}
                {product.details && (
                  <div className="mb-6">
                    <span className="font-sans text-xs tracking-wider text-brand-on-surface font-semibold uppercase block mb-2">
                      Composition & Features
                    </span>
                    <ul className="space-y-1.5 font-sans text-[11px] text-brand-secondary leading-relaxed font-light list-disc pl-4">
                      {product.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Add To Bag triggers */}
              <div>
                <button
                  id="modal-add-to-cart-btn"
                  onClick={handleAdd}
                  disabled={addFeedback}
                  className={`w-full py-4 font-sans text-xs tracking-[0.25em] font-bold uppercase rounded-sm shadow-md transition-all flex items-center justify-center space-x-2 ${
                    addFeedback
                      ? 'bg-brand-primary text-white'
                      : 'bg-brand-on-surface text-brand-surface hover:bg-brand-primary'
                  }`}
                >
                  <ShoppingBag size={14} />
                  <span>{addFeedback ? 'ADDED TO BAG SUCCESSFULLY ★' : 'ADD TO BAG'}</span>
                </button>
                <p className="text-[10px] text-center text-brand-secondary mt-3">
                  ★ Complimentary carbon-neutral courier shipping on orders over $300.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
