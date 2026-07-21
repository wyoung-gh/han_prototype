/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ActiveTab, ProductCategory } from '../types';

interface FooterProps {
  onNavClick: (tab: ActiveTab) => void;
  onCategoryFilterSelect?: (category: 'all' | ProductCategory) => void;
}

export default function Footer({ onNavClick, onCategoryFilterSelect }: FooterProps) {
  
  const handleShopCategoryClick = (category: 'all' | ProductCategory) => {
    onNavClick('shop');
    if (onCategoryFilterSelect) {
      onCategoryFilterSelect(category);
    }
  };

  const handleSupportLinkClick = (title: string, content: string) => {
    alert(`${title}\n\n${content}`);
  };

  return (
    <footer id="site-footer" className="w-full py-24 bg-brand-container-low border-t border-brand-outline-variant/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Profile */}
        <div className="md:col-span-1">
          <span className="font-serif text-3xl text-brand-on-surface mb-6 block tracking-tighter font-semibold">
            HANEEZA
          </span>
          <p className="font-sans text-xs text-brand-secondary leading-relaxed max-w-xs mb-8">
            Elevating beachwear through conscious design and impeccable quality. Designed for the modern woman who values style and sustainability.
          </p>
          <div className="flex space-x-6 text-[10px] tracking-widest font-semibold text-brand-secondary">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors uppercase">INSTAGRAM</a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors uppercase">FACEBOOK</a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors uppercase">PINTEREST</a>
          </div>
        </div>

        {/* Shop Quick Filters */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-sans text-xs tracking-[0.2em] text-brand-primary font-bold uppercase mb-2">SHOP</h4>
          <ul className="space-y-3 font-sans text-xs text-brand-on-surface-variant">
            <li>
              <button 
                onClick={() => handleShopCategoryClick('all')}
                className="hover:text-brand-primary transition-colors text-left"
              >
                All Products
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleShopCategoryClick('one-pieces')}
                className="hover:text-brand-primary transition-colors text-left"
              >
                One Pieces
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleShopCategoryClick('bikinis')}
                className="hover:text-brand-primary transition-colors text-left text-brand-on-surface-variant"
              >
                Bikinis
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleShopCategoryClick('resortwear')}
                className="hover:text-brand-primary transition-colors text-left"
              >
                Resort Wear
              </button>
            </li>
          </ul>
        </div>

        {/* Brand Assistance Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-sans text-xs tracking-[0.2em] text-brand-primary font-bold uppercase mb-2">ASSISTANCE</h4>
          <ul className="space-y-3 font-sans text-xs text-brand-on-surface-variant">
            <li>
              <button
                onClick={() => handleSupportLinkClick(
                  'Shipping & Returns Policy',
                  'We offer complimentary worldwide shipping on all orders over $300. Orders are dispatched within 24 hours. Returns or exchanges can be made within 14 days of delivery in pristine, unworn condition with tags attached.'
                )}
                className="hover:text-brand-primary transition-colors text-left"
              >
                Shipping & Returns
              </button>
            </li>
            <li>
              <button
                onClick={() => handleSupportLinkClick(
                  'Boutique FAQ',
                  'Where are products manufactured?\nAll HANEEZA pieces are custom designed in Italy and ethically hand-cut using certified recycled premium Italian yarns.\n\nHow do I wash my swimwear?\nHand wash with cool freshwater after wear. Dry flat in shade. Avoid hot machine cycles to protect hardware integrity.'
                )}
                className="hover:text-brand-primary transition-colors text-left"
              >
                FAQ
              </button>
            </li>
            <li>
              <button
                onClick={() => handleSupportLinkClick(
                  'Bespoke Size Guide',
                  'Our pieces fit true to standard European sizes. Double lining gives supportive compression.\n\nSize S: Bust 82-86cm | Waist 64-68cm | Hips 90-94cm\nSize M: Bust 87-91cm | Waist 69-73cm | Hips 95-99cm\nSize L: Bust 92-96cm | Waist 74-78cm | Hips 100-104cm'
                )}
                className="hover:text-brand-primary transition-colors text-left"
              >
                Size Guide
              </button>
            </li>
          </ul>
        </div>

        {/* Brand Connect Details */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-sans text-xs tracking-[0.2em] text-brand-primary font-bold uppercase mb-2">LEGAL CONNECT</h4>
          <ul className="space-y-3 font-sans text-xs text-brand-on-surface-variant">
            <li>
              <button
                onClick={() => handleSupportLinkClick(
                  'Privacy Policy',
                  'We protect your details like our designs. Your email, addresses, and order history are kept with banking-grade security and never shared with third-party tracking services.'
                )}
                className="hover:text-brand-primary transition-colors text-left"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                onClick={() => handleSupportLinkClick(
                  'Terms of Service',
                  'By ordering from our boutique, you agree to our standard terms of conscious and authentic purchase. Designs are copyright protected under European and International Swimwear frameworks.'
                )}
                className="hover:text-brand-primary transition-colors text-left"
              >
                Terms of Service
              </button>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-brand-outline-variant/10 text-center">
        <p className="font-sans text-[10px] tracking-[0.25em] text-brand-secondary/60 uppercase">
          © 2024 HANEEZA. DESIGNED FOR THE MODERN WOMAN.
        </p>
      </div>
    </footer>
  );
}
