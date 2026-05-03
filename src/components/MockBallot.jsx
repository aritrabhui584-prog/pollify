import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import './MockBallot.css';

const MockBallot = () => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [viewingDetails, setViewingDetails] = useState(null);

  useEffect(() => {
    // Load from local database (LocalStorage) for privacy-first persistence
    const savedVote = localStorage.getItem('pollify_mock_vote');
    if (savedVote) {
      setHasVoted(true);
      setSelectedCandidate(parseInt(savedVote, 10));
    }
  }, []);

  const candidates = [
    { 
      id: 1, 
      name: "Eleanor Roosevelt", 
      party: "Progressive Party", 
      icon: "🕊️",
      achievements: "Spearheaded universal human rights declarations. Advocated for women's workplace equality. Expanded national youth programs. Championed civil rights legislation. Served as UN delegate focusing on humanitarian aid."
    },
    { 
      id: 2, 
      name: "Winston Churchill", 
      party: "Conservative Party", 
      icon: "🦁",
      achievements: "Led national defense initiatives and wartime alliances. Authored comprehensive historical texts. Implemented post-war rebuilding strategies. Strengthened international diplomatic relations. Reformed national pension schemes."
    },
    { 
      id: 3, 
      name: "Nelson Mandela", 
      party: "Unity Party", 
      icon: "🤝",
      achievements: "Negotiated end to institutionalized segregation. Established Truth and Reconciliation Commission. Enacted new democratic constitution. Expanded access to healthcare and education. Promoted international peace and pan-African unity."
    }
  ];

  const handleVote = () => {
    if (selectedCandidate) {
      setHasVoted(true);
      // Save to local database
      localStorage.setItem('pollify_mock_vote', selectedCandidate.toString());
      
      // Trigger confetti
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#f43f5e', '#eab308']
      });
    }
  };

  const resetBallot = () => {
    setHasVoted(false);
    setSelectedCandidate(null);
    localStorage.removeItem('pollify_mock_vote');
  };

  return (
    <section id="ballot" className="ballot-section">
      <div className="container">
        <div className="section-header text-center">
          <h2>Interactive <span className="text-gradient">Mock Ballot</span></h2>
          <p>Experience the mechanics of casting a vote in a safe, simulated environment.</p>
        </div>

        <div className="ballot-container card">
          {hasVoted ? (
            <div className="vote-success text-center animate-slide-up">
              <div className="success-icon">🎉</div>
              <h3>Vote Cast Successfully!</h3>
              <p>In a real election, your vote would be securely recorded and counted.</p>
              <button className="btn btn-outline mt-4" onClick={resetBallot}>Try Again</button>
            </div>
          ) : (
            <div className="ballot-form animate-fade-in">
              <div className="ballot-instructions">
                Select one candidate for the position of <strong>Global Representative</strong>.
              </div>
              
              <div className="candidate-list">
                {candidates.map(candidate => (
                  <div key={candidate.id} className="candidate-wrapper">
                    <label 
                      className={`candidate-option ${selectedCandidate === candidate.id ? 'selected' : ''}`}
                    >
                      <input 
                        type="radio" 
                        name="candidate" 
                        value={candidate.id}
                        onChange={() => setSelectedCandidate(candidate.id)}
                        checked={selectedCandidate === candidate.id}
                      />
                      <div className="candidate-info">
                        <span className="candidate-icon">{candidate.icon}</span>
                        <div>
                          <strong>{candidate.name}</strong>
                          <span>{candidate.party}</span>
                        </div>
                      </div>
                      <div className="candidate-actions">
                        <button 
                          className="btn-analysis"
                          onClick={(e) => {
                            e.preventDefault();
                            setViewingDetails(viewingDetails === candidate.id ? null : candidate.id);
                          }}
                        >
                          {viewingDetails === candidate.id ? 'Hide Analysis' : '5-Year Analysis'}
                        </button>
                        <div className="custom-radio"></div>
                      </div>
                    </label>
                    {viewingDetails === candidate.id && (
                      <div className="candidate-analysis animate-fade-in">
                        <h4>Past 5 Years Performance</h4>
                        <p>{candidate.achievements}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="ballot-actions">
                <button 
                  className={`btn ${selectedCandidate ? 'btn-primary' : 'btn-disabled'}`}
                  onClick={handleVote}
                  disabled={!selectedCandidate}
                >
                  Cast Your Vote
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MockBallot;
