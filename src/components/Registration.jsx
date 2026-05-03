import React from 'react';
import './Registration.css';

const Registration = () => {
  return (
    <section id="registration" className="registration-section">
      <div className="container">
        <div className="registration-content">
          <div className="registration-info">
            <h2>Voter <span className="text-gradient">Registration</span></h2>
            <p className="lead">Your voice matters, but you must be registered to make it heard.</p>
            
            <ul className="req-list">
              <li>
                <div className="req-icon">🎂</div>
                <div className="req-text">
                  <strong>Age Requirement</strong>
                  <span>You must be at least 18 years old on or before Election Day.</span>
                </div>
              </li>
              <li>
                <div className="req-icon">🌍</div>
                <div className="req-text">
                  <strong>Citizenship</strong>
                  <span>You must be a recognized citizen of the country/state holding the election.</span>
                </div>
              </li>
              <li>
                <div className="req-icon">📄</div>
                <div className="req-text">
                  <strong>Documentation</strong>
                  <span>A valid government-issued ID is typically required to verify identity.</span>
                </div>
              </li>
            </ul>
            
            <button className="btn btn-accent mt-4">Check Registration Status (Mock)</button>
          </div>
          
          <div className="registration-graphic">
            <div className="id-card">
              <div className="id-header">VOTER ID CARD</div>
              <div className="id-body">
                <div className="id-photo">👤</div>
                <div className="id-details">
                  <div className="id-line w-100"></div>
                  <div className="id-line w-75"></div>
                  <div className="id-line w-50"></div>
                </div>
              </div>
              <div className="id-seal">✓ Approved</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;
