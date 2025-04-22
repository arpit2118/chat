// Home.jsx
import React from "react";
import './Home.css';
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="homepage">
      <header className="header">
        <h1 className="logo">ModernBot</h1>
        <nav className="nav">
          <Link to="/gif">Gifs</Link>
          <Link to="/image">Image</Link>
          <Link to="/summarize">summarize</Link>
        </nav>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <h2>Welcome to ModernBot</h2>
          <p>Your personal, AI-powered assistant ready to answer all your questions.</p>
          <Link to="/main">
            <button className="cta-button">Ask Query</button>
          </Link>
        </section>
        {/* Remaining sections omitted for brevity */}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} ModernBot. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
