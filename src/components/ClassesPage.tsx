/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, User, Clock, MapPin, Compass, CheckCircle, ChevronDown, ChevronUp, Mail, Send, Sparkles } from 'lucide-react';

interface AcademyClass {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  instructor: string;
  duration: string;
  price: string;
  location: string;
  highlights: string[];
}

export default function ClassesPage() {
  const [expandedClassId, setExpandedClassId] = useState<string | null>(null);
  const [bookingInputs, setBookingInputs] = useState<Record<string, { name: string; email: string; date: string }>>({});
  const [submittedBookings, setSubmittedBookings] = useState<Record<string, boolean>>({});
  const [submittingId, setSubmittingId] = useState<string | null>(null);

  const academyClasses: AcademyClass[] = [
    {
      id: 'coastal-breathing',
      title: 'Oceanic Breath & Confidence',
      subtitle: 'EXCLUSIVE AQUATIC MASTERCLASS',
      image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=800',
      description: 'A masterclass designed to foster effortless underwater calm. Perfect for overcoming ocean anxiety, aligning rhythmic breathing, and discovering true harmony with coastal currents.',
      instructor: 'Amara Vance, Aquatic Coach & Breath Specialist',
      duration: '4 Sessions • 90 Mins each',
      price: '$280 USD',
      location: 'Amalfi Retreat & Private Shore',
      highlights: [
        'Personalized breath-hold mechanics & lung expansion coaching',
        'Somatic water-mindfulness and oceanic currents navigation',
        'Exclusive private beach access with premium post-session herbal tea'
      ]
    },
    {
      id: 'sculptural-posture',
      title: 'Sculptural Aquatic Alignment',
      subtitle: 'BIOMECHANICS & FORM WORKSHOP',
      image: 'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&q=80&w=800',
      description: 'Optimize your natural swimming form. Learn to lengthen your stroke, glide efficiently, and align your spine through targeted low-impact resistance training.',
      instructor: 'Dante Moretti, Biomechanical Specialist',
      duration: '6 Sessions • 60 Mins each',
      price: '$420 USD',
      location: 'Sardinia Blue Lagoon',
      highlights: [
        'High-speed underwater video capture & form analysis',
        'Spinal decompression swimming techniques for postural relief',
        'Includes custom-tailored resistance swim-fins to take home'
      ]
    },
    {
      id: 'freedive-mindfulness',
      title: 'Mindful Coastal Freediving',
      subtitle: 'IMMERSIVE WEEKEND RETREAT',
      image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=800',
      description: 'An introductory journey into gentle freediving and coastal mindfulness. Learn basic equalization, lung expansion, and quiet meditation underneath the surface waves.',
      instructor: 'Leo Sterling, Certified AIDA Trainer',
      duration: 'Weekend Retreat • 2 Full Days',
      price: '$650 USD',
      location: 'Portofino Marine Reserve',
      highlights: [
        'Introductory AIDA theory & coastal wildlife stewardship',
        'Static & dynamic breathwork coaching in open calm water',
        'Professional underwater high-resolution portrait session'
      ]
    }
  ];

  const toggleExpand = (id: string) => {
    setExpandedClassId(prev => (prev === id ? null : id));
  };

  const handleInputChange = (classId: string, field: string, value: string) => {
    setBookingInputs(prev => ({
      ...prev,
      [classId]: {
        ...(prev[classId] || { name: '', email: '', date: '' }),
        [field]: value
      }
    }));
  };

  const handleBookSubmit = (e: React.FormEvent, item: AcademyClass) => {
    e.preventDefault();
    const classId = item.id;
    const inputs = bookingInputs[classId] || { name: '', email: '', date: '' };
    
    if (!inputs.name.trim() || !inputs.email.trim() || !inputs.date) {
      return;
    }

    setSubmittingId(classId);
    
    setTimeout(() => {
      setSubmittingId(null);
      setSubmittedBookings(prev => ({ ...prev, [classId]: true }));
    }, 1500);
  };

  return (
    <div id="classes-page-container" className="pt-28 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <header className="mb-16 text-center animate-fade-in-up">
        <span className="font-sans text-xs tracking-[0.4em] text-brand-primary font-bold mb-4 block">
          HANEEZA ACADEMY
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-brand-on-surface mb-5 font-normal tracking-wide">
          Swim & Coastal Classes
        </h1>
        <p className="font-sans text-sm sm:text-base text-brand-secondary max-w-2xl mx-auto leading-relaxed font-light mt-4">
          Reconnect with the water. Discover our private ocean sanctuaries and aquatic alignment programs guided by master instructors, curated to cultivate effortless physical grace and confidence.
        </p>
        <div className="mt-8 w-16 h-px bg-brand-primary mx-auto" />
      </header>

      {/* Grid of Classes - Simple First Look */}
      <div className="space-y-10">
        {academyClasses.map((item) => {
          const isExpanded = expandedClassId === item.id;
          const isSubmitted = submittedBookings[item.id];
          const isSubmitting = submittingId === item.id;
          const inputs = bookingInputs[item.id] || { name: '', email: '', date: '' };

          return (
            <div
              key={item.id}
              id={`class-card-${item.id}`}
              className="bg-brand-surface border border-brand-outline-variant/30 rounded-sm overflow-hidden hover:shadow-md transition-all duration-500 flex flex-col"
            >
              {/* First Look Area */}
              <div className="flex flex-col md:flex-row items-stretch">
                {/* Visual Cover (35% width on desktop) */}
                <div className="md:w-[35%] relative min-h-[220px] md:min-h-auto overflow-hidden bg-brand-container">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-surface/90 backdrop-blur-sm px-3 py-1 rounded-sm border border-brand-outline-variant/20 shadow-xs">
                    <span className="font-sans text-[9px] tracking-[0.2em] font-bold text-brand-primary uppercase">
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                {/* Primary Content (65% width on desktop) */}
                <div className="md:w-[65%] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-brand-on-surface font-normal tracking-wide mb-6">
                      {item.title}
                    </h2>

                    {/* Simple essential attributes */}
                    <div className="grid grid-cols-2 gap-4 sm:gap-6 border-b border-brand-outline-variant/20 pb-6 mb-6">
                      <div>
                        <span className="font-sans text-[10px] tracking-widest text-brand-secondary block uppercase mb-1">
                          Duration & Scope
                        </span>
                        <div className="flex items-center space-x-2 text-brand-on-surface">
                          <Clock size={16} className="text-brand-primary" />
                          <span className="font-sans text-xs sm:text-sm font-semibold">
                            {item.duration}
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="font-sans text-[10px] tracking-widest text-brand-secondary block uppercase mb-1">
                          Tuition Fee
                        </span>
                        <div className="flex items-center space-x-2 text-brand-on-surface">
                          <span className="font-serif text-lg sm:text-xl font-bold text-brand-primary">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactivity Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
                    <button
                      id={`find-more-btn-${item.id}`}
                      onClick={() => toggleExpand(item.id)}
                      className="group font-sans text-xs tracking-widest text-brand-primary hover:text-brand-on-surface font-semibold flex items-center space-x-1.5 transition-colors duration-300 py-2 cursor-pointer"
                    >
                      <span>{isExpanded ? 'COLLAPSE DETAILS' : 'FIND OUT MORE'}</span>
                      {isExpanded ? (
                        <ChevronUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
                      ) : (
                        <ChevronDown size={14} className="transition-transform group-hover:translate-y-0.5" />
                      )}
                    </button>

                    <button
                      id={`card-cta-${item.id}`}
                      onClick={() => {
                        setExpandedClassId(item.id);
                        setTimeout(() => {
                          const formEl = document.getElementById(`booking-form-box-${item.id}`);
                          formEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }, 100);
                      }}
                      className="px-6 py-2.5 bg-brand-on-surface text-brand-surface font-sans text-[10px] tracking-widest hover:bg-brand-primary transition-all uppercase font-bold rounded-sm shadow-sm cursor-pointer"
                    >
                      Request Placement
                    </button>
                  </div>
                </div>
              </div>

              {/* Collapsible Expanded Detail Panel */}
              <div
                className={`transition-all duration-500 ease-in-out border-brand-outline-variant/20 overflow-hidden ${
                  isExpanded ? 'max-h-[1200px] border-t bg-brand-container-low/30' : 'max-h-0'
                }`}
              >
                <div className="p-6 sm:p-8 md:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                    
                    {/* Left detailed information */}
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <h3 className="font-sans text-[10px] tracking-[0.2em] text-brand-primary font-bold uppercase mb-2">
                          PROGRAM OVERVIEW
                        </h3>
                        <p className="font-sans text-sm sm:text-base text-brand-on-surface-variant leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-sans text-[10px] tracking-[0.2em] text-brand-primary font-bold uppercase">
                          RETREAT COGNITIVE HIGHLIGHTS
                        </h3>
                        <ul className="space-y-2.5">
                          {item.highlights.map((highlight, index) => (
                            <li key={index} className="flex items-start space-x-3 text-xs sm:text-sm text-brand-on-surface-variant font-light">
                              <CheckCircle size={16} className="text-brand-primary-light flex-shrink-0 mt-0.5" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Instructor & Location info */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-brand-outline-variant/10">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-brand-surface rounded-full border border-brand-outline-variant/20 text-brand-primary">
                            <User size={16} />
                          </div>
                          <div>
                            <span className="font-sans text-[9px] tracking-widest text-brand-secondary block uppercase">
                              MASTER INSTRUCTOR
                            </span>
                            <span className="font-sans text-xs sm:text-sm font-semibold text-brand-on-surface leading-tight">
                              {item.instructor}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-brand-surface rounded-full border border-brand-outline-variant/20 text-brand-primary">
                            <MapPin size={16} />
                          </div>
                          <div>
                            <span className="font-sans text-[9px] tracking-widest text-brand-secondary block uppercase">
                              EXCLUSIVE LOCATION
                            </span>
                            <span className="font-sans text-xs sm:text-sm font-semibold text-brand-on-surface leading-tight">
                              {item.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right interactive reservation system */}
                    <div id={`booking-form-box-${item.id}`} className="lg:col-span-5 bg-brand-surface p-6 sm:p-8 rounded-sm border border-brand-outline-variant/30 shadow-sm relative overflow-hidden flex flex-col justify-center">
                      
                      {isSubmitted ? (
                        <div className="text-center py-6 animate-fade-in-up">
                          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                            <CheckCircle size={24} />
                          </div>
                          <h4 className="font-serif text-xl text-brand-on-surface font-semibold mb-2">
                            Reservation Requested
                          </h4>
                          <p className="font-sans text-xs text-brand-secondary leading-relaxed mb-4 max-w-xs mx-auto">
                            Thank you, <span className="font-bold text-brand-on-surface">{inputs.name || 'valued guest'}</span>. Your enrollment request for <span className="font-bold text-brand-on-surface">{item.title}</span> has been securely registered in our boutique retreat list.
                          </p>
                          <div className="bg-brand-container-low/50 p-3 rounded-xs border border-brand-outline-variant/10 text-left text-[11px] text-brand-on-surface-variant font-mono space-y-1">
                            <div><span className="font-bold text-brand-primary">GUEST:</span> {inputs.email}</div>
                            <div><span className="font-bold text-brand-primary">CLASS:</span> {item.title}</div>
                            <div><span className="font-bold text-brand-primary">TARGET:</span> {new Date(inputs.date).toLocaleDateString(undefined, { dateStyle: 'long' })}</div>
                          </div>
                          <p className="font-sans text-[10px] text-brand-primary font-bold mt-4 animate-pulse">
                            AN ACADEMY CONCIERGE WILL CONTACT YOU IN 24 HOURS.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={(e) => handleBookSubmit(e, item)} className="space-y-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Sparkles size={14} className="text-brand-primary" />
                            <h4 className="font-serif text-lg text-brand-on-surface font-medium uppercase tracking-wider">
                              Placement Registry
                            </h4>
                          </div>
                          <p className="font-sans text-[11px] text-brand-secondary leading-relaxed mb-2">
                            Our class placements are highly exclusive with limited participants. Reserve your consultation path below.
                          </p>
                          
                          <div className="space-y-3">
                            <div>
                              <label className="font-sans text-[9px] tracking-widest text-brand-secondary block uppercase mb-1">
                                Your Full Name
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="E.g., Clara Sterling"
                                value={inputs.name}
                                onChange={(e) => handleInputChange(item.id, 'name', e.target.value)}
                                className="w-full bg-brand-container-low border border-brand-outline-variant/50 focus:border-brand-primary text-brand-on-surface text-xs px-3 py-2 outline-none rounded-sm transition-all"
                              />
                            </div>

                            <div>
                              <label className="font-sans text-[9px] tracking-widest text-brand-secondary block uppercase mb-1">
                                Email Address
                              </label>
                              <input
                                type="email"
                                required
                                placeholder="clara@example.com"
                                value={inputs.email}
                                onChange={(e) => handleInputChange(item.id, 'email', e.target.value)}
                                className="w-full bg-brand-container-low border border-brand-outline-variant/50 focus:border-brand-primary text-brand-on-surface text-xs px-3 py-2 outline-none rounded-sm transition-all"
                              />
                            </div>

                            <div>
                              <label className="font-sans text-[9px] tracking-widest text-brand-secondary block uppercase mb-1">
                                Preferred Retreat Date
                              </label>
                              <input
                                type="date"
                                required
                                value={inputs.date}
                                onChange={(e) => handleInputChange(item.id, 'date', e.target.value)}
                                className="w-full bg-brand-container-low border border-brand-outline-variant/50 focus:border-brand-primary text-brand-on-surface text-xs px-3 py-2 outline-none rounded-sm transition-all font-mono"
                              />
                            </div>
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 bg-brand-primary hover:bg-brand-on-surface text-brand-surface font-sans text-xs tracking-widest font-bold uppercase transition-all rounded-sm flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                          >
                            {isSubmitting ? (
                              <span className="animate-pulse">VERIFYING CREDENTIALS...</span>
                            ) : (
                              <>
                                <Send size={12} />
                                <span>SEND PLACEMENT REQUEST</span>
                              </>
                            )}
                          </button>
                        </form>
                      )}

                    </div>

                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
