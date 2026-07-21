/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Search, ShoppingBag, User, ArrowRight, ChevronDown } from 'lucide-react';
import { ActiveTab, CartItem, Product, ProductCategory } from '../types';
import { PRODUCTS } from '../data';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cart: CartItem[];
  setIsCartOpen: (isOpen: boolean) => void;
  onProductClick: (product: Product) => void;
  selectedCategory?: 'all' | ProductCategory;
  setSelectedCategory?: (category: 'all' | ProductCategory) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  cart,
  setIsCartOpen,
  onProductClick,
  selectedCategory,
  setSelectedCategory,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = searchQuery.trim()
    ? PRODUCTS.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.colorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <header id="site-header" className="fixed top-0 left-0 w-full z-50 bg-brand-surface/90 backdrop-blur-md border-b border-brand-outline-variant/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        
        {/* Left Links (Desktop) */}
        <div className="hidden md:flex items-center space-x-8">
          <button
            id="nav-swim-classes"
            onClick={() => handleNavClick('swim-classes')}
            className={`font-sans text-xs tracking-[0.15em] font-medium transition-all pb-1 border-b ${
              activeTab === 'swim-classes'
                ? 'text-brand-primary border-brand-primary'
                : 'text-brand-on-surface-variant hover:text-brand-primary border-transparent'
            }`}
          >
            SWIM CLASSES
          </button>

          <div className="relative group py-2">
            <button
              id="nav-shop"
              onClick={() => {
                if (setSelectedCategory) setSelectedCategory('all');
                handleNavClick('shop');
              }}
              className={`font-sans text-xs tracking-[0.15em] font-medium transition-all pb-1 border-b flex items-center space-x-1 cursor-pointer ${
                activeTab === 'shop'
                  ? 'text-brand-primary border-brand-primary'
                  : 'text-brand-on-surface-variant hover:text-brand-primary border-transparent'
              }`}
            >
              <span>SHOP</span>
              <ChevronDown size={10} className="transition-transform duration-300 group-hover:rotate-180" />
            </button>

            {/* Premium Hover Dropdown Menu */}
            <div className="absolute top-full left-0 mt-1 bg-brand-surface border border-brand-outline-variant/30 py-4 px-5 shadow-xl rounded-sm w-60 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out z-50">
              <span className="font-sans text-[9px] tracking-[0.25em] text-brand-primary font-bold block mb-3 uppercase">
                COLLECTIONS
              </span>
              <div className="flex flex-col space-y-1">
                {[
                  { id: 'all', label: 'All Swim & Resort' },
                  { id: 'one-pieces', label: 'One Pieces' },
                  { id: 'bikinis', label: 'Bikinis' },
                  { id: 'resortwear', label: 'Resort Wear' }
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`nav-collection-item-${item.id}`}
                    onClick={() => {
                      if (setSelectedCategory) setSelectedCategory(item.id as any);
                      handleNavClick('shop');
                    }}
                    className={`text-left font-sans text-xs tracking-wider uppercase py-1.5 border-l-2 pl-3 transition-all cursor-pointer ${
                      selectedCategory === item.id && activeTab === 'shop'
                        ? 'border-brand-primary text-brand-primary font-semibold bg-brand-container/30'
                        : 'border-transparent text-brand-on-surface-variant hover:text-brand-primary hover:border-brand-primary-light/50 hover:bg-brand-container/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-brand-on-surface p-1 hover:text-brand-primary transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Logo / Brand Name */}
        <button
          id="nav-home"
          onClick={() => handleNavClick('home')}
          className="font-serif text-2xl sm:text-3xl tracking-tighter text-brand-on-surface font-semibold hover:opacity-90 transition-opacity absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
        >
          HANEEZA
        </button>

        {/* Right Actions & Narrative Links */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <div className="hidden md:flex items-center space-x-8 mr-4">
            <button
              id="nav-story"
              onClick={() => handleNavClick('our-story')}
              className={`font-sans text-xs tracking-[0.15em] font-medium transition-all pb-1 border-b ${
                activeTab === 'our-story'
                  ? 'text-brand-primary border-brand-primary'
                  : 'text-brand-on-surface-variant hover:text-brand-primary border-transparent'
              }`}
            >
              OUR STORY
            </button>
            <button
              id="nav-contact"
              onClick={() => handleNavClick('contact')}
              className={`font-sans text-xs tracking-[0.15em] font-medium transition-all pb-1 border-b ${
                activeTab === 'contact'
                  ? 'text-brand-primary border-brand-primary'
                  : 'text-brand-on-surface-variant hover:text-brand-primary border-transparent'
              }`}
            >
              CONTACT
            </button>
          </div>

          {/* Search Toggle */}
          <div className="relative">
            <button
              id="header-search-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-brand-primary p-1.5 hover:scale-110 transition-transform duration-300"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </div>

          {/* User Account Placeholder */}
          <button
            id="header-user-btn"
            onClick={() => alert('Account authentication is integrated. Standard accounts are coming in future releases.')}
            className="text-brand-primary p-1.5 hover:scale-110 transition-transform duration-300"
            aria-label="Account"
          >
            <User size={18} />
          </button>

          {/* Cart Icon with real state */}
          <button
            id="header-cart-btn"
            onClick={() => setIsCartOpen(true)}
            className="text-brand-primary p-1.5 hover:scale-110 transition-transform duration-300 relative"
            aria-label="Cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span id="cart-badge" className="absolute -top-1 -right-1 bg-brand-primary text-brand-surface text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expanded Search Bar */}
      {isSearchOpen && (
        <div id="search-dropdown-container" className="absolute top-full left-0 w-full bg-brand-surface border-b border-brand-outline-variant/30 shadow-lg px-4 py-6 animate-fade-in-up">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center border-b border-brand-outline pb-2">
              <Search size={20} className="text-brand-outline mr-3" />
              <input
                id="search-input"
                type="text"
                placeholder="SEARCH HANEEZA CATALOGUE... (e.g. Sculpt, Terracotta, One Piece)"
                className="w-full bg-transparent outline-none text-brand-on-surface placeholder:text-brand-outline-variant tracking-wider text-sm font-sans uppercase border-none focus:ring-0 p-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button
                id="search-close-btn"
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery('');
                }}
                className="text-brand-outline hover:text-brand-on-surface"
              >
                <X size={18} />
              </button>
            </div>

            {/* Live Search Results */}
            {searchQuery && (
              <div id="search-results" className="mt-4 bg-brand-surface rounded-md border border-brand-outline-variant/20 p-2 divide-y divide-brand-outline-variant/10">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onProductClick(p);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-3 hover:bg-brand-container/50 transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center space-x-4">
                        <img src={p.image} alt={p.name} className="w-10 h-12 object-cover rounded-sm" />
                        <div>
                          <p className="font-serif text-sm font-medium text-brand-on-surface group-hover:text-brand-primary transition-colors">{p.name}</p>
                          <p className="text-[10px] tracking-widest text-brand-secondary uppercase">{p.colorName} • {p.category.replace('-', ' ')}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-brand-primary">
                        <span className="text-xs font-medium">${p.price.toFixed(2)}</span>
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="text-center text-xs text-brand-secondary py-4">No matching swimwear found.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden fixed top-[60px] left-0 w-full h-[calc(100vh-60px)] bg-brand-surface/98 z-40 px-6 py-8 flex flex-col space-y-6 overflow-y-auto animate-fade-in-up">
          <button
            id="mobile-nav-home"
            onClick={() => handleNavClick('home')}
            className={`text-left font-serif text-2xl tracking-tight transition-colors ${
              activeTab === 'home' ? 'text-brand-primary' : 'text-brand-on-surface'
            }`}
          >
            Home Overview
          </button>
          
          <div className="h-px bg-brand-outline-variant/30 my-2"></div>

          <button
            id="mobile-nav-classes"
            onClick={() => handleNavClick('swim-classes')}
            className={`text-left font-sans text-sm tracking-[0.2em] font-medium transition-colors ${
              activeTab === 'swim-classes' ? 'text-brand-primary' : 'text-brand-on-surface-variant'
            }`}
          >
            SWIM CLASSES
          </button>

          <button
            id="mobile-nav-shop"
            onClick={() => {
              if (setSelectedCategory) setSelectedCategory('all');
              handleNavClick('shop');
            }}
            className={`text-left font-sans text-sm tracking-[0.2em] font-medium transition-colors ${
              activeTab === 'shop' ? 'text-brand-primary' : 'text-brand-on-surface-variant'
            }`}
          >
            SHOP ALL PRODUCTS
          </button>

          {/* Mobile sub-collections navigation */}
          <div className="pl-4 flex flex-col space-y-3.5 border-l border-brand-outline-variant/30">
            {[
              { id: 'all', label: 'All Collections' },
              { id: 'one-pieces', label: 'One Pieces' },
              { id: 'bikinis', label: 'Bikinis' },
              { id: 'resortwear', label: 'Resort Wear' }
            ].map((subItem) => (
              <button
                key={subItem.id}
                id={`mobile-nav-collection-${subItem.id}`}
                onClick={() => {
                  if (setSelectedCategory) setSelectedCategory(subItem.id as any);
                  handleNavClick('shop');
                }}
                className={`text-left font-sans text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                  activeTab === 'shop' && selectedCategory === subItem.id
                    ? 'text-brand-primary font-semibold'
                    : 'text-brand-secondary hover:text-brand-primary'
                }`}
              >
                — {subItem.label}
              </button>
            ))}
          </div>
          <button
            id="mobile-nav-story"
            onClick={() => handleNavClick('our-story')}
            className={`text-left font-sans text-sm tracking-[0.2em] font-medium transition-colors ${
              activeTab === 'our-story' ? 'text-brand-primary' : 'text-brand-on-surface-variant'
            }`}
          >
            OUR STORY
          </button>
          <button
            id="mobile-nav-contact"
            onClick={() => handleNavClick('contact')}
            className={`text-left font-sans text-sm tracking-[0.2em] font-medium transition-colors ${
              activeTab === 'contact' ? 'text-brand-primary' : 'text-brand-on-surface-variant'
            }`}
          >
            CONTACT
          </button>

          <div className="pt-8 mt-auto text-center border-t border-brand-outline-variant/20">
            <p className="text-[10px] tracking-widest text-brand-secondary">© 2024 HANEEZA. DESIGNED FOR THE MODERN WOMAN.</p>
          </div>
        </div>
      )}
    </header>
  );
}
