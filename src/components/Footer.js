import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <h3>ForSight</h3>
            </div>
            <p className="footer-description">
              The intelligent research platform<br />
              for disciplined value investors.
            </p>
          </div>
          <div className="footer-column">
            <h4>Product</h4>
            <a href="/features">Features</a>
            <a href="/pricing">Pricing</a>
            <a href="/login">Log in</a>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/careers">Careers</a>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <a href="/terms">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">© 2025 ForSight, Inc.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
