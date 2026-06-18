import React from 'react';
import { ShoppingBag, ArrowRight, MessageSquareCode } from 'lucide-react';

/**
 * Clean Code Principle: Layout / Section Division.
 * Grouping relevant UI blocks like the Hero banner into its own section
 * keeps the page file clean and readable. This section handles static intro details.
 */
export const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title animate-fade-in">
          Curated Goods, <br />
          <span className="gradient-text">Direct Checkout to WhatsApp</span>
        </h1>
        <p className="hero-subtitle">
          Browse through our premium catalog, add items to your cart, and checkout instantly. No complex registrations or payment portals required.
        </p>

        {/* 3-Step Process Walkthrough */}
        <div className="steps-container">
          <div className="step-card">
            <div className="step-number-badge">1</div>
            <div className="step-icon-wrapper">
              <ShoppingBag size={24} />
            </div>
            <h4>Explore & Choose</h4>
            <p>Browse our catalog and pick your favorite items.</p>
          </div>

          <div className="step-arrow">
            <ArrowRight size={20} />
          </div>

          <div className="step-card">
            <div className="step-number-badge">2</div>
            <div className="step-icon-wrapper">
              <ShoppingBag size={24} />
            </div>
            <h4>Add to Cart</h4>
            <p>Build your order list and adjust item quantities.</p>
          </div>

          <div className="step-arrow">
            <ArrowRight size={20} />
          </div>

          <div className="step-card">
            <div className="step-number-badge">3</div>
            <div className="step-icon-wrapper">
              <MessageSquareCode size={24} />
            </div>
            <h4>Direct WhatsApp</h4>
            <p>Send your cart list directly to our team via WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
