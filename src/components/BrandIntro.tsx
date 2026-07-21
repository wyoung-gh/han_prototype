/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function BrandIntro() {
  return (
    <section id="brand-intro" className="py-24 sm:py-32 bg-brand-bg relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="font-sans text-xs tracking-[0.4em] text-brand-primary font-medium mb-6 block">
          ESTABLISHED 2024
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-on-surface mb-8 tracking-wide font-normal">
          DESIGNED FOR THE MODERN WOMAN
        </h2>
        <p className="font-sans text-base sm:text-lg md:text-xl text-brand-secondary leading-relaxed max-w-2xl mx-auto italic font-light">
          Haneeza represents a fusion of sculptural silhouettes and enduring quality. Each piece is a testament to the art of minimalism, designed for the woman who finds luxury in simplicity and confidence in clean lines.
        </p>
        <div className="mt-12 w-24 h-px bg-brand-outline-variant/50 mx-auto" />
      </div>

      {/* Decorative details */}
      <div className="absolute top-10 left-10 w-48 h-48 border border-brand-container opacity-20 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-10 right-10 w-72 h-72 border border-brand-container opacity-20 rounded-full translate-x-1/3 translate-y-1/3" />
    </section>
  );
}
