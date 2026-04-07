import React from 'react';
import { Target, Compass, BarChart2, Briefcase, Users } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  const scrollToTrack = () => {
    const trackSection = document.getElementById('track');
    if (trackSection) {
      trackSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const scrollToExplore = () => {
    const exploreSection = document.getElementById('explore');
    if (exploreSection) {
      exploreSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="badge">Welcome to Career Success</span>
          <h1 className="hero-title">
            Internship Tracker <span>Dashboard</span>
          </h1>
          <p className="hero-subtitle">
            Track, analyze, and explore internship opportunities in one centralized platform. Never miss a deadline again.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary btn-lg" onClick={scrollToTrack}>
              Track Internship <Target size={20} />
            </button>
            <button className="btn-outline btn-lg" onClick={scrollToExplore}>
              Explore Jobs <Compass size={20} />
            </button>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="dashboard-mockup">
            <div className="top-bar">
              <div className="circles">
                <span className="circle red"></span>
                <span className="circle yellow"></span>
                <span className="circle green"></span>
              </div>
            </div>
            <div className="mockup-content">
              <div className="mockup-sidebar">
                <div className="mockup-nav-item active"><BarChart2 size={16} /></div>
                <div className="mockup-nav-item"><Briefcase size={16} /></div>
                <div className="mockup-nav-item"><Users size={16} /></div>
              </div>
              <div className="mockup-main">
                <div className="mockup-header">
                  <div className="mockup-title">Dashboard Overview</div>
                  <div className="mockup-user"></div>
                </div>
                <div className="mockup-stats">
                  <div className="mockup-stat-card">
                    <span className="stat-label">Applications</span>
                    <span className="stat-value">24</span>
                  </div>
                  <div className="mockup-stat-card">
                    <span className="stat-label">Interviews</span>
                    <span className="stat-value">5</span>
                  </div>
                  <div className="mockup-stat-card">
                    <span className="stat-label">Offers</span>
                    <span className="stat-value">2</span>
                  </div>
                </div>
                <div className="mockup-chart">
                  <div className="chart-bar h-60"></div>
                  <div className="chart-bar h-80"></div>
                  <div className="chart-bar h-40"></div>
                  <div className="chart-bar h-100"></div>
                  <div className="chart-bar h-70"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
