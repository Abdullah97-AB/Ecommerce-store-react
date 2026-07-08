import React from 'react';
import './index.css';

function AboutUs() {
  return (
    <>
      <section className="about-section">
        <div className="about-text">
          <h4>ABOUT US</h4>
          <h2>WE Help You Grow<br />Your Business</h2>
          <p>We are a team of passionate designers and developers who loves creating amazing digital experiences.</p>
          <button className="btn-learn-more">Learn More</button>
        </div>

        <div className="about-image-box">
          <img src="/assets/empty-room-with-chairs-desks.jpg" alt="Modern Office Space" />
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-left">
          <h2>Ready to Get Started?</h2>
          <p>join thousand of happy customers and grow your business with us.</p>
        </div>
        <button className="btn-white">Get Started Now</button>
      </section>
    </>
  );
}

export default AboutUs;