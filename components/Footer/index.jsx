import React from 'react';
import './index.css';

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-grid">
        
        <div className="footer-col">
          <h3 className="footer-logo">Brand.</h3>
          <p>We provide the best solution for grow your business.</p>
          
          <div className="social-icons">
            <button><i className="fa-brands fa-facebook-f"></i></button>
            <button><i className="fa-brands fa-x-twitter"></i></button>
            <button><i className="fa-brands fa-instagram"></i></button>
            <button><i className="fa-brands fa-linkedin-in"></i></button>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><button>Home</button></li>
            <li><button>Features</button></li>
            <li><button>About</button></li>
            <li><button>Services</button></li>
            <li><button>Contact</button></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Newsletter</h3>
          <p>Subcribe for updates.</p>
          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email" />
            <button type="button">&#10142;</button>
          </div>
        </div>

      </div>

      <div className="copyright-bar">
        &copy; 2026 brand. All Right Reserved.
      </div>
    </footer>
  );
}

export default Footer;