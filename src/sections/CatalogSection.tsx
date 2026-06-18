import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { products, categories } from '../data/products';
import type { Product } from '../types';

interface CatalogSectionProps {
  onAddToCart: (product: Product) => void;
}

/**
 * Clean Code Principle: Localized State & Component Composition.
 * This section manages the category filtering state ('selectedCategory') locally,
 * keeping the parent 'CatalogPage' free from UI-specific filter details.
 * It maps through the filtered products and renders individual 'ProductCard' components.
 */
export const CatalogSection: React.FC<CatalogSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <section className="catalog-section" id="catalog">
      <div className="section-header">
        <h2 className="section-title">Explore Our Catalog</h2>
        <p className="section-subtitle">Choose from our selected premium items</p>
      </div>

      {/* Category Navigation Tabs */}
      <div className="categories-tabs">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`tab-btn ${selectedCategory === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Card Grid Display */}
      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="no-products-found">
          <p>No products available in this category.</p>
        </div>
      )}
    </section>
  );
};
