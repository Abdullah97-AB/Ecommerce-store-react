import React from 'react';
import './index.css';

function HeroSection() {
  return (
    <section className="hero-container">
      <div className="hero-text">
        <h1>Build Your<br />Dream Website</h1>
        <p>we provide the best solutions to grow your business and reach new heights.</p>
        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">
            <span className="play-icon">&#9654;</span>Watch Demo
          </button>
        </div>
      </div>
      
      <div className="hero-image-box">
        <img src="/assets/10590.jpg" alt="Working space" />
      </div>
    </section>
  );
}

export default HeroSection;