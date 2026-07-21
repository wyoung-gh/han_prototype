/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import CuratedEssentials from './components/CuratedEssentials';
import Philosophy from './components/Philosophy';
import Journal from './components/Journal';
import Footer from './components/Footer';
import Catalog from './components/Catalog';
import CartDrawer from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import StoryPage from './components/StoryPage';
import ClassesPage from './components/ClassesPage';
import ContactPage from './components/ContactPage';
import HomeClassesPreview from './components/HomeClassesPreview';
import { ActiveTab, CartItem, Product, ProductCategory } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('haneeza_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategory>('all');

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('haneeza_cart', JSON.stringify(cart));
  }, [cart]);

  // Handle adding product to cart
  const handleAddToCart = (product: Product, size: string) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      if (existingIdx !== -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx] = {
          ...nextCart[existingIdx],
          quantity: nextCart[existingIdx].quantity + 1,
        };
        return nextCart;
      } else {
        return [...prevCart, { product, quantity: 1, selectedSize: size }];
      }
    });

    // Automatically trigger cart side panel on quick addition
    setIsCartOpen(true);
  };

  // Handle updating cart quantities
  const handleUpdateQuantity = (productId: string, size: string, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === size) {
            const nextQty = item.quantity + change;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Handle removing single item line from cart
  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prevCart) => {
      return prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedSize === size)
      );
    });
  };

  // Helper callback when footer selects specific category filter
  const handleFooterCategoryFilter = (category: 'all' | ProductCategory) => {
    setSelectedCategory(category);
    setActiveTab('shop');
    // We can reset scroll to catalog
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper callback to select a swim class and navigate/scroll to it
  const handleSelectClass = (classId: string) => {
    setActiveTab('swim-classes');
    if (classId) {
      setTimeout(() => {
        const el = document.getElementById(`class-card-${classId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const findMoreBtn = document.getElementById(`find-more-btn-${classId}`);
          if (findMoreBtn) {
            findMoreBtn.click();
          }
        }
      }, 350);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-on-surface antialiased selection:bg-brand-primary selection:text-white">
      {/* Absolute top fixed layout navigation banner */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        onProductClick={setSelectedProduct}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Main Content Areas based on selected Navigation ActiveTab */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="animate-fade-in-up">
            {/* Elegant Hero Banner */}
            <Hero 
              onShopClick={() => setActiveTab('shop')} 
              onClassesClick={() => setActiveTab('swim-classes')} 
            />
            
            {/* Aesthetic Narrative intro - Brand Mission statement */}
            <BrandIntro />

            {/* Narrative philosophy detailing materials & brand story */}
            <Philosophy />

            {/* Emphasized Academy Swim Classes showcase */}
            <HomeClassesPreview onClassClick={handleSelectClass} />

            {/* Curated Grid showcasing premium selected models - with reduced image sizes */}
            <CuratedEssentials
              onProductClick={setSelectedProduct}
              onAddToCart={handleAddToCart}
              onViewAllClick={() => setActiveTab('shop')}
            />

            {/* Newsletter Subscription module */}
            <Journal />
          </div>
        )}

        {activeTab === 'shop' && (
          <div className="animate-fade-in-up">
            <Catalog
              onProductClick={setSelectedProduct}
              onAddToCart={handleAddToCart}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </div>
        )}

        {activeTab === 'our-story' && (
          <div className="animate-fade-in-up">
            <StoryPage />
          </div>
        )}

        {activeTab === 'swim-classes' && (
          <div className="animate-fade-in-up">
            <ClassesPage />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="animate-fade-in-up">
            <ContactPage />
          </div>
        )}
      </main>

      {/* Footer block containing helpful support and brand links */}
      <Footer
        onNavClick={setActiveTab}
        onCategoryFilterSelect={handleFooterCategoryFilter}
      />

      {/* Shopping Bag Sliding Drawer Overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* Product Detail overlay modal with sizes, details & description specs */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
