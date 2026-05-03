import React from 'react';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <section id="home" className="landing-section">
      <div className="container landing-content">
        <div className="landing-text animate-slide-up">
          <h1 className="landing-title">
            Your Voice, <br />
            <span className="text-gradient">Your Power.</span>
          </h1>
          <p className="landing-subtitle">
            Demystifying the election process. Understand how your vote shapes the future and learn everything from registration to results.
          </p>
          <div className="landing-actions">
            <a href="#process" className="btn btn-primary">How it Works</a>
            <a href="#ballot" className="btn btn-outline">Try Mock Ballot</a>
          </div>
        </div>
        <div className="landing-visual animate-float">
          <div className="visual-circle">
            <span className="visual-icon">🗳️</span>
          </div>
          <div className="visual-badge badge-1">Register</div>
          <div className="visual-badge badge-2">Vote</div>
          <div className="visual-badge badge-3">Impact</div>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
