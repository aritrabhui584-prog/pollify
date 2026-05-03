import React, { useState, useEffect } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import Process from './components/Process';
import Registration from './components/Registration';
import MockBallot from './components/MockBallot';
import Importance from './components/Importance';
import logoUrl from './assets/logo.png';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Scroll Spy for Nav Links
    const handleScroll = () => {
      const sections = ['home', 'process', 'registration', 'ballot', 'importance'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for Animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-fade-in, .animate-slide-up, .process-step, .impact-card').forEach((el) => {
      el.classList.add('animate-slide-up'); // Ensure they have the base class
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <div className="container header-content">
          <div className="logo">
            <img src={logoUrl} alt="Pollify Logo" className="logo-img" /> Pollify
          </div>
          <nav className="nav-links">
            <a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a>
            <a href="#process" className={`nav-link ${activeSection === 'process' ? 'active' : ''}`}>The Process</a>
            <a href="#registration" className={`nav-link ${activeSection === 'registration' ? 'active' : ''}`}>Register</a>
            <a href="#ballot" className={`nav-link ${activeSection === 'ballot' ? 'active' : ''}`}>Mock Ballot</a>
            <a href="#importance" className={`nav-link ${activeSection === 'importance' ? 'active' : ''}`}>Why It Matters</a>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <LandingPage />
        <Process />
        <Registration />
        <MockBallot />
        <Importance />
      </main>

      <footer className="footer">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.85rem' }}>
            <strong>🔒 Privacy First:</strong> Your mock votes and selections are stored strictly locally on your device. We do not track you or send any data to external servers.
          </div>
          <div>
            <p>&copy; {new Date().getFullYear()} Pollify. Education on the Election Process.</p>
            <p style={{ marginTop: '0.5rem', opacity: 0.7, fontSize: '0.8rem' }}>
              <span title="Creative Commons Zero">CC0 1.0 Universal (Public Domain)</span> • No Copyright • Free to use and distribute.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
