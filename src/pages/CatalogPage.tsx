import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../sections/HeroSection';
import { CatalogSection } from '../sections/CatalogSection';
import { CartDrawer } from '../components/CartDrawer';
import type { Product, CartItem } from '../types';

/**
 * Clean Code Principle: Single Source of Truth.
 * This Page component is the 'smart' container that manages the application state.
 * All other child components are 'dumb' presentational components that receive
 * data and callback handlers via props. This keeps components reusable and easy to test.
 */
export const CatalogPage: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load cart from localStorage on mount (a nice extra feature to show beginners)
  useEffect(() => {
    const savedCart = localStorage.getItem('catalog_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to load cart from localStorage', e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('catalog_cart', JSON.stringify(cart));
  }, [cart]);

  // 1. Add item to cart
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      // Check if item already exists in the cart
      const existingItem = prevCart.find((item) => item.product.id === product.id);

      if (existingItem) {
        // Increment quantity (clean state update using map)
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Add new item
      return [...prevCart, { product, quantity: 1 }];
    });

    // Auto-open cart drawer when adding item (improves user experience)
    setIsCartOpen(true);
  };

  // 2. Update item quantity (increment/decrement)
  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // 3. Remove item from cart
  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // 4. Clear the whole cart
  const handleClearCart = () => {
    if (window.confirm('Adakah anda pasti mahu mengosongkan troli?')) {
      setCart([]);
    }
  };

  // 5. Total number of items in the cart (for the badge)
  const totalCartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="page-wrapper">
      {/* 1. Header Navigation */}
      <Navbar 
        cartCount={totalCartCount} 
        onCartOpen={() => setIsCartOpen(true)} 
      />

      {/* 2. Main Page Layout */}
      <main className="main-content">
        {/* Banner Section */}
        <HeroSection />

        {/* Catalog Section with Filtering and Product cards */}
        <CatalogSection onAddToCart={handleAddToCart} />
      </main>

      {/* 3. Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p>© {new Date().getFullYear()} AuraCatalog. Built with React for Clean Code Learning.</p>
          <div className="footer-links">
            <a href="#catalog">Catalog</a>
            <a href="https://wa.me/60123456789" target="_blank" rel="noreferrer">Contact Us</a>
          </div>
        </div>
      </footer>

      {/* 4. Sliding Cart Sidebar Overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
};
