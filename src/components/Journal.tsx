/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function Journal() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);
    }
  };

  return (
    <section id="journal-newsletter" className="py-24 bg-brand-container relative overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <h3 className="font-serif text-3xl text-brand-on-surface mb-4 tracking-wide font-normal">
          The Journal
        </h3>
        <p className="font-sans text-sm text-brand-on-surface-variant mb-10 tracking-wide max-w-md mx-auto">
          Join our inner circle for exclusive previews, new boutique launches, and coastal inspiration.
        </p>

        {isSubscribed ? (
          <div id="newsletter-success-alert" className="bg-brand-surface/80 border border-brand-primary/20 rounded-sm p-6 max-w-md mx-auto animate-fade-in-up flex flex-col items-center">
            <CheckCircle2 className="text-brand-primary mb-3" size={32} />
            <p className="font-serif text-base text-brand-on-surface font-medium mb-1">Welcome to the Inner Circle</p>
            <p className="font-sans text-xs text-brand-secondary">A confirmation email has been sent to your address.</p>
          </div>
        ) : (
          <form id="newsletter-form" onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-grow relative border-b border-brand-outline">
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent text-brand-on-surface focus:ring-0 font-sans text-xs tracking-wider py-4 placeholder:text-brand-outline-variant outline-none border-none uppercase p-0"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
            </div>
            <button
              id="newsletter-submit"
              type="submit"
              className="font-sans text-xs tracking-[0.2em] text-brand-primary hover:text-brand-on-surface font-semibold py-4 px-6 sm:px-2 transition-colors uppercase whitespace-nowrap"
            >
              SUBSCRIBE
            </button>
          </form>
        )}
      </div>

      {/* Background aesthetics */}
      <div className="absolute top-1/2 left-0 w-32 h-px bg-gradient-to-r from-brand-outline-variant/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-32 h-px bg-gradient-to-l from-brand-outline-variant/30 to-transparent" />
    </section>
  );
}
