/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { STORIES } from '../data';
import { X, Globe, Award, Sparkles } from 'lucide-react';

export default function Philosophy() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const story = STORIES[0];

  return (
    <>
      <section id="philosophy-section" className="relative py-24 sm:py-32 min-h-[600px] flex items-center overflow-hidden">
        {/* Background Coastline */}
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKay0az7IXoly3fjtl1ShE8yhbJbSD0-lTOgwUhrhVZs5GJcq-S-ORzOSP0KPPEdsBH3A2NvpHfJwc4f4qOvj5UpShhPEkm_QWO2hInIkVOyYjFfLz26fhHRfxfUam2vq8YaaNMrKjOyAnN1R8XyvS_QZ8KlGw0vixz5CkCewkL9KH7eM25jhtN8pI7jvaZNQBwbMChKYcoRfGcbV8dLwJENIM1woQGDbm1x100JdM7F7oAN80CMQAJcIXKI7hF25QfEkPNGw')` 
            }}
          />
          <div className="absolute inset-0 bg-brand-on-surface/40 backdrop-brightness-75" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Text block */}
          <div className="text-white max-w-xl">
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-8 tracking-wide font-normal leading-tight">
              {story.title}
            </h3>
            <p className="font-sans text-base sm:text-lg mb-10 opacity-90 leading-relaxed font-light">
              {story.text}
            </p>
            <button
              id="read-story-btn"
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-3.5 border border-white text-white font-sans text-xs tracking-[0.2em] hover:bg-white hover:text-brand-on-surface transition-all duration-300 uppercase font-medium shadow-md"
            >
              READ THE STORY
            </button>
          </div>

          {/* Framed Portrait (Desktop only, responsive alignment) */}
          <div className="hidden md:block">
            <div className="aspect-square w-4/5 ml-auto border border-white/20 p-6 flex items-center justify-center bg-white/5 backdrop-blur-sm shadow-2xl rounded-sm">
              <div className="w-full h-full relative overflow-hidden rounded-sm">
                <img
                  src={story.image}
                  alt="Portrait detailing the philosophy of form"
                  className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-[1500ms] ease-out"
                />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay" />
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 text-center border border-white/10">
                  <p className="text-[9px] tracking-[0.3em] text-white uppercase">Haneeza | Home</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Narrative Story Modal */}
      {isModalOpen && (
        <div id="story-modal" className="fixed inset-0 bg-brand-on-surface/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-brand-surface max-w-2xl w-full rounded-sm shadow-2xl p-8 md:p-12 relative max-h-[90vh] overflow-y-auto animate-fade-in-up border border-brand-outline-variant/30">
            <button
              id="close-story-modal"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-brand-secondary hover:text-brand-on-surface transition-colors"
              aria-label="Close story"
            >
              <X size={24} />
            </button>

            <span className="font-sans text-[10px] tracking-[0.3em] text-brand-primary font-bold block mb-4 uppercase">
              Est. 2024 • Our Heritage
            </span>
            <h4 className="font-serif text-3xl text-brand-on-surface mb-6 font-normal">
              Conscious Swimwear, Sculpted for You
            </h4>

            <div className="space-y-6 font-sans text-sm text-brand-secondary leading-relaxed font-light">
              <p>
                Founded on the sun-bleached shores of the Mediterranean, HANEEZA was born from a desire to strip away the noise of fast fashion and replace it with timeless, structural pieces that celebrate the natural form.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-8 pt-6 border-t border-b border-brand-outline-variant/20 pb-6">
                <div className="text-center">
                  <Globe className="mx-auto text-brand-primary mb-2" size={24} />
                  <p className="font-serif text-sm font-medium text-brand-on-surface mb-1">100% Recycled</p>
                  <p className="text-[11px] text-brand-secondary">Italian Econyl yarn</p>
                </div>
                <div className="text-center">
                  <Award className="mx-auto text-brand-primary mb-2" size={24} />
                  <p className="font-serif text-sm font-medium text-brand-on-surface mb-1">Artisanal Cut</p>
                  <p className="text-[11px] text-brand-secondary">Crafted by hand</p>
                </div>
                <div className="text-center">
                  <Sparkles className="mx-auto text-brand-primary mb-2" size={24} />
                  <p className="font-serif text-sm font-medium text-brand-on-surface mb-1">UV Protection</p>
                  <p className="text-[11px] text-brand-secondary">Sun & oil resistant</p>
                </div>
              </div>

              <p>
                Each silhouette undergoes months of refinement and fit-testing. We integrate double-lined chest support, seamless micro-stitch edges, and delicate custom hardware to ensure every piece fits like a sculpted second skin.
              </p>
              <p>
                By sourcing premium recycled Italian nylon and implementing small-batch boutique manufacturing, we ensure that our impact on the oceans remains as minimal as our designs.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-brand-outline-variant/20 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 bg-brand-on-surface text-brand-surface font-sans text-xs tracking-widest hover:bg-brand-primary transition-colors uppercase font-medium rounded-sm"
              >
                Return to Shop
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
