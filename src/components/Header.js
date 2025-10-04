import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>ForSight</h1>
        </div>
        <nav className="nav">
          <div className="nav-links">
            <a href="#features">Product</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
          </div>
          <button className="cta-button">Start Free Trial</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
