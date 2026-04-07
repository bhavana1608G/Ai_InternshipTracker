import React from 'react';
import './CtaSection.css';

const CtaSection = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-box">
          <h2 className="cta-title">Ready to land your dream internship?</h2>
          <p className="cta-subtitle">
            Centralize, manage, and explore internship opportunities in one platform. Stop using spreadsheets and start tracking professionally today.
          </p>
          <div className="cta-buttons">
            <button className="btn-primary btn-lg cta-main-btn">
              Start Tracking Your Internships
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
