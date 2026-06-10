import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="footer-brand-name">
            <span className="footer-brand-icon">🔍</span>
            CityFind
          </div>
          <p className="footer-tagline">
            Pakistan's most connected lost &amp; found platform. Helping reunite people with their belongings, one report at a time.
          </p>
          <div className="footer-socials">
            <span className="footer-social-btn" title="GitHub">⌥</span>
            <span className="footer-social-btn" title="Twitter">𝕏</span>
            <span className="footer-social-btn" title="LinkedIn">in</span>
          </div>
        </div>

        {/* Browse */}
        <div>
          <h4>Browse</h4>
          <ul>
            <li><Link to="/items?type=lost">Lost Items</Link></li>
            <li><Link to="/items?type=found">Found Items</Link></li>
            <li><Link to="/items">All Reports</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        {/* Actions */}
        <div>
          <h4>Actions</h4>
          <ul>
            <li><Link to="/report">Report an Item</Link></li>
            <li><Link to="/track">Track Your Report</Link></li>
            <li><Link to="/items?status=resolved">Success Stories</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} CityFind — Smart City Lost &amp; Found Portal</p>
        <div className="footer-bottom-links">
          <span>Built with React &amp; Express</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
