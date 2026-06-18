import React from 'react';
import { Plus } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

/**
 * Clean Code Principle: Single Responsibility.
 * This component is only responsible for displaying a single product's details
 * and providing a button to add this product to the shopping cart.
 */
export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { name, description, price, image, category } = product;

  return (
    <div className="product-card">
      {/* Product Image Wrapper */}
      <div className="product-image-container">
        <img 
          src={image} 
          alt={name} 
          className="product-image"
          loading="lazy" 
        />
        <span className="product-category-badge">{category}</span>
      </div>

      {/* Product Content Details */}
      <div className="product-details">
        <h3 className="product-title">{name}</h3>
        <p className="product-description">{description}</p>
        
        <div className="product-footer">
          <div className="product-price">
            <span className="currency">RM</span>
            <span className="price-amount">{price.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="add-to-cart-btn"
            title={`Add ${name} to Cart`}
          >
            <Plus size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
