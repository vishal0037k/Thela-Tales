import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import logoFooter from '../../assets/logo.png';

const Footer = ({ setIsMenuOpen }) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
        {/* Logo Section */}
        <div className="footer-logo">
          <img className='footer-img' src={logoFooter} alt="Thela Tales" />
          <h2>Thela Tales</h2>
          <p>Your perfect spot for great food and conversations since 2025.</p>
        </div>

        <div className="line"></div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/" onClick={() => setIsMenuOpen && setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/about" onClick={() => setIsMenuOpen && setIsMenuOpen(false)}>About</Link></li>
            <li><Link to="/menu" onClick={() => setIsMenuOpen && setIsMenuOpen(false)}>Menu</Link></li>
            <li><Link to="/contact" onClick={() => setIsMenuOpen && setIsMenuOpen(false)}>Contact</Link></li>
          </ul>
        </div>

        <div className="line"></div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Near Main Market Palampur</p>
          <p>+91 ***** *****</p>
          <p>thelatales37@gmail.com</p>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2025 by Innojs Infotech. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
