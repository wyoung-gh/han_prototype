/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface HeroProps {
  onShopClick: () => void;
  onClassesClick: () => void;
}

export default function Hero({ onShopClick, onClassesClick }: HeroProps) {
  return (
    <section id="hero-section" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom animation */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center transition-all duration-[10000ms] scale-100 hover:scale-105"
          style={{ 
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPPKoAHDy5cmjeOPtWVC02KxFo70lB_vQg3hQuZ2yuvkIFrj0KM5jmQ21R84MSRwkHvRvndh6egw58L7yNYDsEOXihK_GuJ8jhgauzGV5u_PjleOzjQtpcmEw3allqOIelx77yn_bJP4pmkvQN_0uu0Bd6ByxHlDjQ2QMhVRmKfltSyiPbLX9I6sEO-zkz_Fs5gc-tf7KALa9ZzZxd6Af_2bAlilQf29RY-ZNteb1qa25IQtjiv4wAr4tynzJYj2Vh1g1r6xA')`,
            animation: 'slowZoom 20s infinite alternate ease-in-out'
          }}
        />
        <div className="absolute inset-0 bg-black/15" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-in-up mt-16">
        <h2 className="font-sans text-xs sm:text-sm text-white mb-4 tracking-[0.3em] uppercase font-medium">
          THE SWIM ACADEMY & COLLECTIONS
        </h2>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-white mb-8 tracking-wide font-normal leading-tight">
          Quiet Elegance by the Shore
        </h1>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            id="hero-classes-btn"
            onClick={onClassesClick}
            className="px-10 py-4 bg-white text-brand-on-surface font-sans text-xs tracking-[0.2em] hover:bg-brand-primary hover:text-white transition-all duration-300 uppercase font-semibold shadow-md cursor-pointer"
          >
            Book Swim Classes
          </button>
          <button
            id="hero-shop-btn"
            onClick={onShopClick}
            className="px-10 py-4 border border-white text-white font-sans text-xs tracking-[0.2em] hover:bg-white hover:text-brand-on-surface transition-all duration-300 uppercase font-medium shadow-md backdrop-blur-sm cursor-pointer"
          >
            Shop Collection
          </button>
        </div>
      </div>

      {/* Inject custom animation styles in place */}
      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.06); }
        }
      `}</style>
    </section>
  );
}
