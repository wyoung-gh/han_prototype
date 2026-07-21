/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function StoryPage() {
  return (
    <div id="story-page-container" className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title */}
      <header className="mb-16 text-center animate-fade-in-up">
        <span className="font-sans text-xs tracking-[0.4em] text-brand-primary font-bold mb-4 block">OUR NARRATIVE</span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-brand-on-surface mb-4 font-normal tracking-wide">
          Our Story & Legacy
        </h1>
        <div className="mt-6 w-16 h-px bg-brand-primary mx-auto" />
      </header>

      {/* Main Body Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 items-center">
        <div className="aspect-[3/4] overflow-hidden bg-brand-container shadow-lg rounded-sm">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOR_hoETIQCXkCNLmG4da6xOlD_ZTldIN6_mSY0FFJb_UL_4ca8_fJBuWUGqFnKTI9VcOMuyz-VrW-fKau00aErGNpWXQUEyz1sRykuWgXeUW5l60yqvPKWS1yAAwArRnkfQUgLYSrMqvPPA8BsfRBZykbp1-grb9RFshknI80lcuoPuCIAZmEMd-HS6pJCFPlKOVmovgv3lo0izJaV1vS78szhZtMRCMazMMpRDy5ptT_znTOJHjR3THrU6vpRYNSIbj4oZI"
            alt="Mediterranean coastal luxury"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="space-y-6 font-sans text-sm text-brand-secondary leading-relaxed font-light">
          <h2 className="font-serif text-2xl text-brand-on-surface font-normal">
            Sculptural Minimalist Philosophy
          </h2>
          <p>
            Established in 2024, HANEEZA represents a fusion of sculptural silhouettes and enduring quality. Each piece is designed as a direct testament to the art of minimalism, catering to the modern woman who finds absolute luxury in simplicity.
          </p>
          <p>
            Our core mission centers on craftsmanship and architectural honesty. Rather than following transient trends, we prioritize long-lasting contours that trace and support the body gracefully.
          </p>
          <p>
            Every single swimwear piece is double-lined using premium certified regenerated nylon yarns directly from northern Italy. By maintaining a highly-vetted supply chain and production partners, we ensure small-batch perfection and ethical, carbon-neutral practices.
          </p>
          
          <div className="pt-6 border-t border-brand-outline-variant/30">
            <p className="font-serif text-base text-brand-primary italic">
              "We believe what you wear to the water should be as meticulously considered as what you wear to the city."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
