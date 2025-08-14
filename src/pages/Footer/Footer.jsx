import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import logoFooter from '../../assets/logo.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img className='footer-img' src={logoFooter} alt="Thela Tales" />
          <h2>Thela Tales</h2>
          <p>Your perfect spot for great food and conversations since 2025.</p>
        </div>
<div className="line"></div>
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
             <Link to="/menu" onClick={() => setIsMenuOpen(false)}>Menu</Link>
        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </ul>
        </div>
<div className="line"></div>
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Near Main Market Palampur</p>
          <p>+91 ***** *****</p>
          <p>thelatales37@gmail.com</p>
        </div>
      </div>
      <br />
<hr />
      <div className="footer-bottom">
        <p>© 2025 by Innojs Infotech. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;