/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Clock, MapPin, ArrowRight, Sparkles } from 'lucide-react';

interface HomeClassesPreviewProps {
  onClassClick: (classId: string) => void;
}

export default function HomeClassesPreview({ onClassClick }: HomeClassesPreviewProps) {
  const previewClasses = [
    {
      id: 'coastal-breathing',
      title: 'Oceanic Breath & Confidence',
      subtitle: 'EXCLUSIVE AQUATIC MASTERCLASS',
      image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=800',
      duration: '4 Sessions • 90 Mins each',
      price: '$280 USD',
      location: 'Amalfi Private Shore',
      accent: 'Mindfulness & Calm'
    },
    {
      id: 'sculptural-posture',
      title: 'Sculptural Aquatic Alignment',
      subtitle: 'BIOMECHANICS & FORM WORKSHOP',
      image: 'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&q=80&w=800',
      duration: '6 Sessions • 60 Mins each',
      price: '$420 USD',
      location: 'Sardinia Blue Lagoon',
      accent: 'Posture & Strength'
    },
    {
      id: 'freedive-mindfulness',
      title: 'Mindful Coastal Freediving',
      subtitle: 'IMMERSIVE WEEKEND RETREAT',
      image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=800',
      duration: 'Weekend Retreat • 2 Days',
      price: '$650 USD',
      location: 'Portofino Marine Reserve',
      accent: 'Equalization & Calm'
    }
  ];

  return (
    <section id="home-classes-preview" className="py-24 bg-white relative overflow-hidden border-t border-b border-brand-outline-variant/20">
      {/* Decorative vector arches or lines */}
      <div className="absolute top-1/2 left-0 w-96 h-96 border border-brand-container opacity-30 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 border border-brand-container opacity-30 rounded-full translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs tracking-[0.4em] text-brand-primary font-bold mb-4 block uppercase">
            HANEEZA ACADEMY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-on-surface mb-5 font-normal tracking-wide">
            Cultivate Aquatic Grace
          </h2>
          <p className="font-sans text-sm text-brand-secondary leading-relaxed font-light">
            Our exclusive swim and mindfulness courses are curated to align postural biomechanics, build ocean confidence, and establish a profound connection with coastal waters.
          </p>
          <div className="mt-8 w-16 h-px bg-brand-primary/40 mx-auto" />
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {previewClasses.map((item) => (
            <div
              key={item.id}
              onClick={() => onClassClick(item.id)}
              className="group bg-brand-bg border border-brand-outline-variant/35 rounded-sm overflow-hidden hover:shadow-lg transition-all duration-500 cursor-pointer flex flex-col justify-between"
            >
              {/* Image Container with delicate badge */}
              <div className="relative aspect-[3/2] overflow-hidden bg-brand-container">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-on-surface/5 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Accent Badge */}
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-xs border border-brand-outline-variant/10">
                  <span className="font-sans text-[8px] tracking-widest font-semibold text-brand-primary uppercase">
                    {item.accent}
                  </span>
                </div>
              </div>

              {/* Text details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="font-sans text-[9px] tracking-widest text-brand-primary/80 font-bold block mb-2 uppercase">
                    {item.subtitle}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-brand-on-surface group-hover:text-brand-primary transition-colors duration-300 font-normal tracking-wide mb-4 leading-snug">
                    {item.title}
                  </h3>
                </div>

                {/* Micro Meta */}
                <div className="space-y-2.5 pt-4 border-t border-brand-outline-variant/20">
                  <div className="flex items-center text-brand-secondary text-xs">
                    <Clock size={13} className="mr-2 text-brand-primary/70 flex-shrink-0" />
                    <span className="font-sans font-light text-[11px]">{item.duration}</span>
                  </div>
                  <div className="flex items-center text-brand-secondary text-xs">
                    <MapPin size={13} className="mr-2 text-brand-primary/70 flex-shrink-0" />
                    <span className="font-sans font-light text-[11px]">{item.location}</span>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2">
                    <span className="font-serif text-sm font-bold text-brand-primary">{item.price}</span>
                    <span className="font-sans text-[10px] tracking-widest font-semibold text-brand-on-surface group-hover:text-brand-primary flex items-center gap-1 transition-colors">
                      REQUEST PLACEMENT <ArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Classes CTA */}
        <div className="mt-14 text-center">
          <button
            onClick={() => onClassClick('')}
            className="px-10 py-4 bg-brand-primary text-white font-sans text-xs tracking-[0.25em] hover:bg-brand-on-surface transition-all duration-300 uppercase font-semibold shadow-md cursor-pointer"
          >
            Explore Academy & Retreats
          </button>
        </div>

      </div>
    </section>
  );
}
