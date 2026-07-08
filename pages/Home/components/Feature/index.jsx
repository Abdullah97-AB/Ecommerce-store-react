import React from 'react';
import './index.css';

function Feature() {
  return (
    <section className="features-section">
      <h4>FEATURES</h4>
      <h2>Why Choose Us</h2>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">&#9889;</div>
          <h3>Fast Performance</h3>
          <p>We deliver fast and optimized solution for your business.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">&#128737;</div>
          <h3>Secure & Reliable</h3>
          <p>Your data is safe with us. We follow the best security practices.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">&#11088;</div>
          <h3>Modern Design</h3>
          <p>Beautiful and modern design that you will love.</p>
        </div>
      </div>
    </section>
  );
}

export default Feature;