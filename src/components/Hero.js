import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Find Great Companies.<br />Invest with Confidence.</h1>
          <p className="hero-subtitle">A new standard in AI-powered investment research, designed to give you clarity and control over your financial decisions.</p>
          <div className="hero-cta-buttons">
            <button className="hero-cta-primary">Start Free Trial</button>
            <button className="hero-cta-secondary">How It Works</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
