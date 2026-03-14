import React from 'react';
import Navbar from './Components/Navbar';
import './App.css';

function App() {
  return (
    <div className="app-main">
      <Navbar />
      
      {/* HERO SECTION */}
      <section id="home" className="section hero">
        <div className="container hero-content">
          <div className="badge">Task 01: SkillCraft Technology</div>
          <h1>Interactive <span>Navigation Showcase</span></h1>
          <p>Developed by <strong>Prajot Dwivedi</strong></p>
          <div className="instruction-box">
            <p>👇 Scroll to see the Navbar effect!</p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="section alt-bg">
        <div className="container">
          <h2>Technical Features</h2>
          <div className="grid">
            <div className="card">
              <h3>Whole Nav Hover</h3>
              <p>The entire bar expands and lightens on hover.</p>
            </div>
            <div className="card">
              <h3>Item Scaling</h3>
              <p>Menu links grow by 20% when hovered.</p>
            </div>
            <div className="card">
              <h3>Contact Pop</h3>
              <p>The Contact button uses a bounce-style animation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SUBMISSION SECTION */}
      <section id="contact" className="section submission-area">
        <div className="container">
          <div className="submission-card">
            <h2>Submission Details</h2>
            <p><strong>Intern:</strong> Prajot Dwivedi</p>
            <p><strong>Org:</strong> SkillCraft Technology</p>
            <p><strong>Project:</strong> Responsive Landing Page</p>
            
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="github-btn">
              View Code on GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;