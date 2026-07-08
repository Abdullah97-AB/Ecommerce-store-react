import React from 'react';
import { Link } from 'react-router-dom';
import './index.css'; 

function Header() {
  return (
    <nav className="navbar">
      
      <div className="logo">My Portfolio</div>

      <div className="nav-buttons">
        <Link to="/" className="nav-btn">Home</Link>
        <Link to="/about" className="nav-btn">About Us</Link>
        <Link to="/contact" className="cta-header-btn">Get Started</Link>
      </div>
    </nav>
  );
}

export default Header;