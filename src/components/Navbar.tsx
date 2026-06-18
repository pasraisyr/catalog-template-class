import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

/**
 * Clean Code Principle: Small, focused component.
 * It is only responsible for rendering the brand navigation header and triggering
 * the state to open the cart. It receives the count and open handler as props.
 */
export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartOpen }) => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <div className="brand-logo">
          <span className="logo-icon">🌿</span>
          <span className="logo-text">AuraCatalog</span>
        </div>

        {/* Shopping Cart Trigger */}
        <button 
          className="cart-trigger-btn" 
          onClick={onCartOpen}
          aria-label="Open Shopping Cart"
        >
          <div className="icon-wrapper">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="cart-badge animate-scale">
                {cartCount}
              </span>
            )}
          </div>
          <span className="cart-text">Cart</span>
        </button>
      </div>
    </header>
  );
};
