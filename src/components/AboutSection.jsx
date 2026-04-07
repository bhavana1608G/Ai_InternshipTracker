import React from 'react';
import { Target, Shield, CalendarCheck } from 'lucide-react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">Why Internship Tracker?</h2>
        <p className="section-subtitle">
          Many students apply to multiple internships across platforms like LinkedIn, Internshala, and company websites. 
          Tracking applications, deadlines, and statuses is difficult. Our Internship Tracker Dashboard centralizes all this 
          information in a single platform, helping students manage their internship journey effectively.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <div className="icon-wrapper">
              <Shield className="feature-icon" />
            </div>
            <h3>Secure & Centralized</h3>
            <p>User registration and secure login to keep your internship data private and accessible only to you.</p>
          </div>
          
          <div className="feature-card">
            <div className="icon-wrapper">
              <Target className="feature-icon" />
            </div>
            <h3>Track Everything</h3>
            <p>Add and manage internship applications with status, company details, personalized notes, and applied dates.</p>
          </div>
          
          <div className="feature-card">
            <div className="icon-wrapper">
              <CalendarCheck className="feature-icon" />
            </div>
            <h3>Never Miss a Deadline</h3>
            <p>Built-in reminder system for upcoming interviews and application deadlines to keep you on schedule.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
