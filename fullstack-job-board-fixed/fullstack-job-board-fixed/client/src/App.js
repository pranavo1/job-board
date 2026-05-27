import React from 'react';

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h1>CyberJobs</h1>

        <div>
          <button>Login</button>
          <button>Register</button>
        </div>
      </nav>

      <section className="hero">
        <h1>Find Your Dream Job</h1>
        <p>AI Powered Full Stack Job Board Platform</p>

        <input type="text" placeholder="Search Jobs..." />
      </section>

      <section className="jobs">

        <div className="job-card">
          <h2>Frontend Developer</h2>
          <p>React.js • Remote • ₹12 LPA</p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h2>Backend Developer</h2>
          <p>Node.js • Hybrid • ₹15 LPA</p>
          <button>Apply Now</button>
        </div>

      </section>
    </div>
  );
}

export default App;
