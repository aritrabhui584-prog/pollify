import React from 'react';
import './Importance.css';

const Importance = () => {
  return (
    <section id="importance" className="importance-section">
      <div className="container">
        <div className="section-header text-center">
          <h2>Why Your <span className="text-gradient">Vote Matters</span></h2>
          <p>Every single vote contributes to shaping the future of your community and country.</p>
        </div>

        <div className="importance-grid">
          <div className="impact-card">
            <div className="impact-icon">⚖️</div>
            <h3>Policy Changes</h3>
            <p>Elected officials write and pass laws that directly affect your daily life, from taxes to healthcare.</p>
          </div>
          
          <div className="impact-card">
            <div className="impact-icon">🏫</div>
            <h3>Local Impact</h3>
            <p>Local elections decide funding for schools, road repairs, and community services in your neighborhood.</p>
          </div>
          
          <div className="impact-card">
            <div className="impact-icon">🤝</div>
            <h3>Representation</h3>
            <p>Voting ensures that your values and interests are represented in the government.</p>
          </div>
          
          <div className="impact-card highlight-card">
            <div className="impact-icon">📈</div>
            <h3>Close Margins</h3>
            <p>History is full of elections decided by incredibly small margins. Your single vote can literally be the tie-breaker.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Importance;
