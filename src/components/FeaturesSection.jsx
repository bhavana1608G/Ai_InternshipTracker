import React from 'react';
import { Search, Database, LayoutDashboard, MousePointerClick } from 'lucide-react';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const steps = [
    {
      id: 1,
      icon: <Search size={28} />,
      title: 'Search & Add',
      desc: 'User searches internships or manually adds them to the tracker.',
      colorClass: 'feature-color-blue'
    },
    {
      id: 2,
      icon: <Database size={28} />,
      title: 'Secure Storage',
      desc: 'Backend securely stores your data and fetches listings from Adzuna API.',
      colorClass: 'feature-color-purple'
    },
    {
      id: 3,
      icon: <LayoutDashboard size={28} />,
      title: 'Visualize',
      desc: 'Frontend dashboard beautifully displays status and actionable analytics.',
      colorClass: 'feature-color-pink'
    },
    {
      id: 4,
      icon: <MousePointerClick size={28} />,
      title: 'Take Action',
      desc: 'Click \'Apply\' to go directly to the original internship listing.',
      colorClass: 'feature-color-orange'
    }
  ];

  return (
    <section id="features" className="section features-section">
      <div className="container">
        <div className="features-header">
          <span className="badge">Workflow</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            A seamless, highly optimized workflow designed from the ground up to make your internship hunt efficient and effortless.
          </p>
        </div>

        <div className="features-grid">
          {steps.map((step) => (
            <div key={step.id} className="feature-card">
              <div className={`feature-icon-wrapper ${step.colorClass}`}>
                {step.icon}
              </div>
              <div className="feature-content">
                <div className="feature-step">Step {step.id}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              <div className="feature-hover-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
