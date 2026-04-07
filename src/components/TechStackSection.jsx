import React from 'react';
import './TechStackSection.css';

const TechStackSection = () => {
  return (
    <section className="section techstack-section">
      <div className="container">
        <h2 className="section-title">Built with Modern Technologies</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <div className="tech-icon react">React</div>
            <h4>React.js</h4>
            <p>Responsive, component-driven frontend architecture.</p>
          </div>
          
          <div className="tech-item">
            <div className="tech-icon node">Node</div>
            <h4>Node.js + Express</h4>
            <p>Roboust and scalable backend RESTful API infrastructure.</p>
          </div>
          
          <div className="tech-item">
            <div className="tech-icon mongo">Mongo</div>
            <h4>MongoDB</h4>
            <p>Flexible NoSQL database for structured storage of user data and applications.</p>
          </div>
          
          <div className="tech-item">
            <div className="tech-icon adzuna">API</div>
            <h4>Adzuna API</h4>
            <p>Real-time integration for live internship listings and Jobsworth salary estimates.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
