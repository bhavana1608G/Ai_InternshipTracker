import React from 'react';
import { Layers, ExternalLink, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <Layers className="logo-icon-footer" />
              <span>InternTrack</span>
            </div>
            <p className="footer-desc">
              Internship Tracker Dashboard – pre-final year student project using MERN stack and Adzuna API.
            </p>
          </div>
          
          <div className="footer-links-group">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#explore">Explore Jobs</a>
            <a href="#analytics">Analytics dashboard</a>
          </div>
          
          <div className="footer-links-group">
            <h4>Contact</h4>
            <a href="mailto:mine@example.com" className="contact-link">
              <Mail size={16} /> mine@example.com
            </a>
            <a href="https://github.com/example" target="_blank" rel="noopener noreferrer" className="contact-link">
              <ExternalLink size={16} /> GitHub Repository
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Internship Tracker Dashboard. Built for pre-final year project.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
