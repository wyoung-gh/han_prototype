/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, size: string, change: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  if (!isOpen) return null;

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 300;
  const shippingLeft = freeShippingThreshold - subtotal;

  const handleCheckout = () => {
    setCheckoutStatus('processing');
    setTimeout(() => {
      setCheckoutStatus('success');
    }, 2000);
  };

  return (
    <div id="cart-overlay-wrapper" className="fixed inset-0 z-[100] overflow-hidden">
      {/* Backdrop */}
      <div
        id="cart-overlay-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-brand-on-surface/50 backdrop-blur-sm transition-opacity"
      />

      {/* Cart Container Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div id="cart-drawer-panel" className="w-screen max-w-md bg-brand-surface border-l border-brand-outline-variant/30 shadow-2xl flex flex-col animate-fade-in-up h-full">
          
          {/* Header */}
          <div className="px-6 py-6 border-b border-brand-outline-variant/20 flex items-center justify-between">
            <div className="flex items-center space-x-3 text-brand-on-surface">
              <ShoppingBag size={20} className="text-brand-primary" />
              <h2 className="font-serif text-lg font-semibold tracking-wide">Shopping Bag</h2>
              <span className="text-xs bg-brand-container-low text-brand-primary px-2 py-0.5 rounded-full font-sans font-medium">
                {cart.reduce((total, item) => total + item.quantity, 0)} items
              </span>
            </div>
            <button
              id="close-cart-btn"
              onClick={onClose}
              className="text-brand-secondary hover:text-brand-on-surface transition-colors p-1"
              aria-label="Close cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Checkout Success screen */}
          {checkoutStatus === 'success' ? (
            <div id="checkout-success-container" className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-brand-container/20">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary mb-6">
                <ShieldCheck size={36} />
              </div>
              <h3 className="font-serif text-2xl text-brand-on-surface font-semibold mb-2">Order Confirmed</h3>
              <p className="font-sans text-sm text-brand-secondary max-w-xs mb-8 leading-relaxed">
                Thank you for choosing HANEEZA. Your order has been registered, and a confirmation email has been dispatched with tracking credentials.
              </p>
              <button
                id="continue-after-checkout-btn"
                onClick={() => {
                  setCheckoutStatus('idle');
                  onClose();
                }}
                className="w-full bg-brand-on-surface text-brand-surface py-3.5 font-sans text-xs tracking-widest font-semibold hover:bg-brand-primary transition-colors uppercase rounded-sm"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <>
              {/* Promo free shipping slider */}
              {cart.length > 0 && (
                <div id="free-shipping-progress" className="bg-brand-container/50 px-6 py-3 border-b border-brand-outline-variant/10 text-center">
                  <p className="font-sans text-[11px] text-brand-secondary">
                    {shippingLeft > 0 ? (
                      <span>Spend <strong className="text-brand-primary">${shippingLeft.toFixed(2)}</strong> more to unlock <strong>FREE WORLDWIDE SHIPPING</strong></span>
                    ) : (
                      <span className="text-brand-primary font-medium">★ CONGRATULATIONS! YOU UNLOCKED FREE WORLDWIDE SHIPPING ★</span>
                    )}
                  </p>
                  <div className="w-full h-1 bg-brand-outline-variant/30 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-brand-primary transition-all duration-500"
                      style={{ width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-brand-outline-variant/10">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="py-6 flex items-start space-x-4">
                      {/* Thumbnail */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover rounded-sm border border-brand-outline-variant/10 flex-shrink-0"
                      />
                      
                      {/* Item Details */}
                      <div className="flex-1 flex flex-col justify-between h-24">
                        <div>
                          <div className="flex justify-between text-sm">
                            <h4 className="font-serif text-brand-on-surface font-semibold pr-2">
                              {item.product.name}
                            </h4>
                            <span className="font-sans font-medium text-brand-on-surface">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                          <p className="text-[10px] tracking-widest text-brand-secondary mt-0.5 uppercase">
                            {item.product.colorName} • SIZE {item.selectedSize || 'M'}
                          </p>
                        </div>

                        {/* Actions (Quantity adjustments + Remove) */}
                        <div className="flex justify-between items-center">
                          {/* Selector */}
                          <div className="flex items-center border border-brand-outline-variant/40 rounded-sm">
                            <button
                              id={`decrease-qty-${item.product.id}`}
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedSize || 'M', -1)}
                              className="p-1.5 hover:text-brand-primary text-brand-secondary transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-2.5 font-sans text-xs font-semibold text-brand-on-surface">
                              {item.quantity}
                            </span>
                            <button
                              id={`increase-qty-${item.product.id}`}
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedSize || 'M', 1)}
                              className="p-1.5 hover:text-brand-primary text-brand-secondary transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Remove Trigger */}
                          <button
                            id={`remove-item-${item.product.id}`}
                            onClick={() => onRemoveItem(item.product.id, item.selectedSize || 'M')}
                            className="text-brand-secondary hover:text-red-500 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <ShoppingBag size={48} className="text-brand-outline-variant/60 mb-4" />
                    <h3 className="font-serif text-lg text-brand-on-surface mb-2">Your bag is empty</h3>
                    <p className="font-sans text-xs text-brand-secondary max-w-xs mb-8">
                      Add items to your bag from our custom-tailored swim range to continue.
                    </p>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 bg-brand-on-surface text-brand-surface hover:bg-brand-primary font-sans text-xs tracking-widest transition-colors uppercase rounded-sm font-semibold"
                    >
                      Start Shopping
                    </button>
                  </div>
                )}
              </div>

              {/* Footer Summary (Shows only if items exist) */}
              {cart.length > 0 && (
                <div className="px-6 py-6 border-t border-brand-outline-variant/20 bg-brand-container-low">
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-xs text-brand-secondary">
                      <span>Subtotal</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-brand-secondary">
                      <span>Shipping</span>
                      <span className="font-medium">
                        {subtotal >= freeShippingThreshold ? 'FREE' : '$15.00'}
                      </span>
                    </div>
                    <div className="h-px bg-brand-outline-variant/10 my-1" />
                    <div className="flex justify-between text-sm text-brand-on-surface font-semibold">
                      <span>Estimated Total</span>
                      <span className="text-brand-primary">
                        ${(subtotal + (subtotal >= freeShippingThreshold ? 0 : 15)).toFixed(2)} USD
                      </span>
                    </div>
                  </div>

                  <button
                    id="checkout-trigger-btn"
                    onClick={handleCheckout}
                    disabled={checkoutStatus === 'processing'}
                    className="w-full bg-brand-on-surface text-brand-surface py-4 font-sans text-xs tracking-[0.2em] font-semibold hover:bg-brand-primary transition-colors uppercase rounded-sm shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    <span>{checkoutStatus === 'processing' ? 'PROCESSING SECURE PORTAL...' : 'SECURE CHECKOUT'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
