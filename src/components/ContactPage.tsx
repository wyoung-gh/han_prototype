/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormState({ name: '', email: '', message: '' });
        alert('Thank you for contacting Haneeza Concierge.\n\nYour message has been safely logged. A dedicated boutique assistant will reach out to your inbox within 12-24 hours.');
      }, 1500);
    }
  };

  return (
    <div id="contact-page-container" className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-16 text-center animate-fade-in-up">
        <span className="font-sans text-xs tracking-[0.4em] text-brand-primary font-bold mb-4 block">BOUTIQUE SERVICES</span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-brand-on-surface mb-4 font-normal tracking-wide">
          Contact Concierge
        </h1>
        <p className="font-sans text-sm sm:text-base text-brand-secondary max-w-xl mx-auto leading-relaxed font-light mt-4">
          For sizing assistance, custom orders, order changes, or retail collaborations, our boutique team is at your immediate service.
        </p>
        <div className="mt-6 w-16 h-px bg-brand-primary mx-auto" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16 items-start">
        
        {/* Left Column: Coordinates */}
        <div className="md:col-span-5 space-y-8 bg-brand-container/20 border border-brand-outline-variant/15 p-8 rounded-sm">
          <h2 className="font-serif text-xl text-brand-on-surface font-semibold mb-6">
            Boutique Coordinates
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <Mail className="text-brand-primary mt-1" size={18} />
              <div>
                <span className="font-sans text-[10px] tracking-widest text-brand-secondary block uppercase">EMAIL CONCIERGE</span>
                <a href="mailto:concierge@haneeza.com" className="font-serif text-sm font-medium text-brand-on-surface hover:text-brand-primary transition-colors">
                  concierge@haneeza.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Phone className="text-brand-primary mt-1" size={18} />
              <div>
                <span className="font-sans text-[10px] tracking-widest text-brand-secondary block uppercase">WHATSAPP DIRECT</span>
                <span className="font-serif text-sm font-medium text-brand-on-surface">
                  +39 (02) 8472-1920
                </span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <MapPin className="text-brand-primary mt-1" size={18} />
              <div>
                <span className="font-sans text-[10px] tracking-widest text-brand-secondary block uppercase">HEADQUARTERS</span>
                <span className="font-sans text-xs text-brand-on-surface leading-relaxed font-light">
                  HANEEZA S.r.l.<br />
                  Via Montenapoleone, 8<br />
                  20121 Milano, Italy
                </span>
              </div>
            </div>
          </div>

          <div className="h-px bg-brand-outline-variant/20 pt-4" />

          <div>
            <span className="font-sans text-[10px] tracking-widest text-brand-secondary block uppercase mb-2">OPERATING HOUR</span>
            <p className="font-sans text-[11px] text-brand-on-surface-variant font-medium leading-relaxed">
              Monday – Friday: 09:00 – 18:00 CET<br />
              Saturday – Sunday: Closed for Shore escape
            </p>
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div className="md:col-span-7">
          <form id="contact-concierge-form" onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="font-sans text-xs tracking-wider text-brand-on-surface font-semibold block mb-2 uppercase">
                Your Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                className="w-full bg-brand-container-low/50 border border-brand-outline-variant/40 focus:border-brand-primary focus:ring-0 p-3 rounded-sm font-sans text-xs sm:text-sm text-brand-on-surface outline-none"
                placeholder="Enter your name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="font-sans text-xs tracking-wider text-brand-on-surface font-semibold block mb-2 uppercase">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                className="w-full bg-brand-container-low/50 border border-brand-outline-variant/40 focus:border-brand-primary focus:ring-0 p-3 rounded-sm font-sans text-xs sm:text-sm text-brand-on-surface outline-none"
                placeholder="Enter email address"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="font-sans text-xs tracking-wider text-brand-on-surface font-semibold block mb-2 uppercase">
                Inquiry Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                className="w-full bg-brand-container-low/50 border border-brand-outline-variant/40 focus:border-brand-primary focus:ring-0 p-3 rounded-sm font-sans text-xs sm:text-sm text-brand-on-surface outline-none resize-none"
                placeholder="How may our concierge help you?"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>

            <button
              id="submit-contact-btn"
              type="submit"
              disabled={submitted}
              className="w-full py-4 bg-brand-on-surface text-brand-surface font-sans text-xs tracking-[0.2em] font-semibold hover:bg-brand-primary transition-all uppercase rounded-sm shadow-md flex items-center justify-center space-x-2"
            >
              <Send size={14} />
              <span>{submitted ? 'SENDING INQUIRY...' : 'SEND MESSAGE TO CONCIERGE'}</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
