import React from 'react';
import './Process.css';

const Process = () => {
  const steps = [
    { title: "Voter Registration", icon: "📝", desc: "Ensure you are eligible and registered to vote in your designated constituency." },
    { title: "Campaigning", icon: "📢", desc: "Candidates present their platforms, debate issues, and rally support from the public." },
    { title: "Election Day", icon: "🗳️", desc: "Voters go to the polls or mail in their ballots to cast their vote secretly and securely." },
    { title: "Counting", icon: "📊", desc: "Votes are collected and counted under strict supervision to ensure accuracy and fairness." },
    { title: "Results & Transition", icon: "🏛️", desc: "Winners are announced and prepare to take office in a peaceful transfer of power." }
  ];

  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="section-header text-center">
          <h2>The Electoral <span className="text-gradient">Process</span></h2>
          <p>Understanding how a democracy functions step by step.</p>
        </div>
        
        <div className="process-timeline">
          {steps.map((step, index) => (
            <div className="process-step card" key={index}>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <div className="step-number">{index + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
