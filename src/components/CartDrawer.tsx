import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

// Beginner-friendly configuration for WhatsApp Checkout
const WHATSAPP_PHONE_NUMBER = '60123456789'; // Format: Country code + phone number (60 = Malaysia)

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  // 1. Calculate the subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  // 2. Format cart items list for WhatsApp message
  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    // Build the structured WhatsApp message
    let messageText = `*🛍️ NEW ORDER FROM CATALOG*\n`;
    messageText += `=========================\n\n`;

    cartItems.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      messageText += `${index + 1}. *${item.product.name}*\n`;
      messageText += `   Quantity: ${item.quantity} x RM ${item.product.price.toFixed(2)}\n`;
      messageText += `   Subtotal: *RM ${itemTotal.toFixed(2)}*\n\n`;
    });

    messageText += `=========================\n`;
    messageText += `*Total Order Amount: RM ${subtotal.toFixed(2)}*\n\n`;
    messageText += `Sila sahkan pesanan saya ini. Terima kasih! 🙏`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div 
        className="cart-drawer animate-slide-left" 
        onClick={(e) => e.stopPropagation()} // Prevents closing drawer when clicking inside it
      >
        {/* Drawer Header */}
        <div className="cart-header">
          <div className="cart-header-title">
            <h2>Your Cart</h2>
            <span className="items-count-tag">{cartItems.length} items</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Drawer Body / Cart Items list */}
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={48} className="empty-icon" />
              <h3>Your cart is empty</h3>
              <p>Add some products from our catalog to get started.</p>
              <button className="start-shopping-btn" onClick={onClose}>
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div className="cart-item-card" key={item.product.id}>
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="cart-item-image" 
                  />
                  <div className="cart-item-details">
                    <h4 className="cart-item-title">{item.product.name}</h4>
                    <p className="cart-item-price">RM {item.product.price.toFixed(2)}</p>
                    
                    {/* Quantity Adjustment Controls */}
                    <div className="cart-item-actions">
                      <div className="quantity-controller">
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="quantity-btn"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="quantity-btn"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Delete item button */}
                      <button 
                        onClick={() => onRemoveItem(item.product.id)}
                        className="delete-item-btn"
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer / Checkout Actions */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>RM {subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row shipping">
                <span>Delivery / Processing</span>
                <span className="free-badge">FREE</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>RM {subtotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-checkout-actions">
              <button 
                onClick={handleWhatsAppCheckout}
                className="checkout-btn whatsapp-btn"
              >
                <span>Checkout to WhatsApp</span>
                <span className="checkout-total">RM {subtotal.toFixed(2)}</span>
              </button>
              
              <button 
                onClick={onClearCart}
                className="clear-cart-btn"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
