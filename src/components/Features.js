import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features-section">
      <div className="features-container">
        <div className="section-header">
          <h2 className="section-title">Your Proven Workflow, Supercharged by Transparent AI</h2>
          <p className="section-subtitle">We integrate powerful AI analysis into the core principles of value investing. Follow a clear, structured path from discovery to decision.</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-visual">
              <div className="feature-image-placeholder">
                <span>Quality Analysis UI</span>
              </div>
            </div>
            <div className="feature-content">
              <h3 className="feature-title">1. Discover Quality First</h3>
              <p className="feature-description">Our algorithms scan thousands of companies, filtering for financial strength, durable competitive advantages, and excellent management. Focus your energy only on high-quality candidates.</p>
              <div className="feature-links">
                <a href="/learn-more" className="feature-link">Learn More →</a>
                <a href="/case-study" className="feature-link">View Case Study →</a>
              </div>
            </div>
          </div>

          <div className="feature-item feature-reverse">
            <div className="feature-visual">
              <div className="feature-image-placeholder">
                <span>Financial Charts</span>
              </div>
            </div>
            <div className="feature-content">
              <h3 className="feature-title">2. Verify the Fundamentals</h3>
              <p className="feature-description">Dive deep into the numbers with our AI-assisted analysis. We break down complex financial statements, highlight key trends, and explain the 'why' behind the data, so you're never in the dark.</p>
              <div className="feature-links">
                <a href="/learn-more" className="feature-link">Learn More →</a>
                <a href="/documentation" className="feature-link">Read Documentation →</a>
              </div>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-visual">
              <div className="feature-image-placeholder">
                <span>Valuation Scale</span>
              </div>
            </div>
            <div className="feature-content">
              <h3 className="feature-title">3. Define Your Margin of Safety</h3>
              <p className="feature-description">Move beyond generic price targets. Our valuation models provide a clear, justifiable intrinsic value range, allowing you to invest with a true margin of safety.</p>
              <div className="feature-links">
                <a href="/learn-more" className="feature-link">Learn More →</a>
                <a href="/models" className="feature-link">Explore Models →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
