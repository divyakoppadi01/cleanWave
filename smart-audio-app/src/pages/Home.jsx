import React from "react";
import "./Home.css";
import heroImg from "../assets/loginArt1.png";
import logo from "../assets/clearwave.png"; // ✅ logo png
import { Link } from "react-router-dom";

const Home = () => {

  const scrollToFeatures = () => {
    document.getElementById("features").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="home">

      {/* NAVBAR */}
      <nav className="nav">
        {/* LEFT LOGO + NAME */}
        <div className="nav-left">
          <img src={logo} alt="ClearWave Logo" className="nav-logo-img" />
          <h2 className="nav-logo">ClearWave AI</h2>
        </div>

        {/* RIGHT LINKS */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-text">
          <h1>Your Audio.<br />Made Perfect.</h1>

          <p className="hero-desc">
            ClearWave AI removes background noise and converts speech into text using AI.
          </p>

          <div className="hero-buttons">
            <Link to="/login">
              <button className="primary-btn">Try Now</button>
            </Link>

            <button className="outline-btn" onClick={scrollToFeatures}>
              See Features
            </button>
          </div>
        </div>

        <div className="hero-img-box">
          <img src={heroImg} alt="Hero" className="hero-img floating" />
        </div>
      </section>

      {/* ABOUT */}
      {/* ABOUT */}
      <section className="about" id="about">
        <h2 className="section-title">About ClearWave AI</h2>

        <div className="about-content">
          <p>
            ClearWave AI is a modern audio enhancement platform designed to improve
            the quality and clarity of recorded sound. In real-world environments,
            audio recordings often suffer from background noise such as traffic,
            fan sounds, echo, or crowd interference. ClearWave AI uses intelligent
            algorithms to identify human voice and reduce unwanted noise.
          </p>

          <p>
            Beyond noise removal, ClearWave AI also provides accurate speech-to-text
            conversion. Spoken audio is transformed into readable text within seconds,
            making it extremely useful for meetings, online classes, interviews,
            podcasts, voice notes, and content creation. 
          </p>

          <p>
            The platform is built with simplicity and usability in mind. Users can
            upload or record audio, preview the enhanced output instantly, organize
            files into categories, and securely share results when needed. Whether
            you are a student, professional, creator, or business user.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" id="features">
        <h2 className="section-title">Powerful AI Features</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <span className="feature-icon">🎧</span>
            <h3>Noise Removal</h3>
           <p>
  Automatically detect and remove unwanted background noises such as
  traffic sounds, fan noise, wind disturbances, and crowd chatter.
  ClearWave AI focuses on isolating human voice to deliver clean,
  professional-quality audio output.
</p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">📝</span>
            <h3>Speech to Text</h3>
            <p>
  Convert spoken audio into highly accurate and readable text within
  seconds. Ideal for meetings, lectures, interviews, podcasts, and
  voice notes with reliable transcription quality.
</p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">⚡</span>
            <h3>Instant Preview</h3>
            <p>
  Instantly preview and compare the original audio with the enhanced
  output. This helps users clearly understand the improvements made
  by AI before saving or sharing the result.
</p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">📂</span>
            <h3>Save & Organize</h3>
            <p>
  Easily save, categorize, and manage cleaned audio files and
  transcriptions. Keep your projects organized for quick access
  and better workflow management.
</p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">🌍</span>
            <h3>Multi-Language</h3>
            <p>
  Supports multiple global languages and accents, making it suitable
  for international users, diverse content creators, and businesses
  across different regions.
</p>

          </div>

          <div className="feature-card">
            <span className="feature-icon">🔗</span>
            <h3>Share Output</h3>
           <p>
  Securely share enhanced audio files and transcripts with teammates,
  clients, or friends while maintaining data privacy and access control.
</p>

          </div>
        </div>
      </section>

      {/* WHY CLEARWAVE */}
<section className="why-clearwave">
  <h2 className="section-title">Why ClearWave AI?</h2>

  <div className="about-content">
    <p>
      ClearWave AI is designed to solve one of the most common audio problems —
      unwanted background noise. Using advanced artificial intelligence, the
      system accurately detects human voice and removes sounds like traffic,
      fan noise, echo, and crowd interference.
    </p>

    <p>
      The platform delivers fast and efficient results. Audio enhancement and
      speech-to-text conversion are completed within seconds, making it ideal
      for online meetings, virtual classes, interviews, podcasts, and voice
      recordings.
    </p>

    <p>
      ClearWave AI also focuses on user safety and reliability. All uploaded
      files are handled securely with strong data protection, ensuring privacy
      and a smooth, trustworthy user experience.
    </p>
  </div>
</section>


      {/* FOOTER */}
      <div className="footer-dark" id="contact">
        <div className="footer-dark-left">
          <h2>ClearWave AI</h2>
          <p>
            Crystal clear voice technology powered by Artificial Intelligence.
          </p>
        </div>

        <div className="footer-dark-links">
          <div>
            <h4>Resources</h4>
            <a>User Guide</a>
            <a>FAQ Help</a>
          </div>

          <div>
            <h4>Legal</h4>
            <a>Privacy Policy</a>
            <a>Terms of Use</a>
          </div>

          <div>
            <h4>Contact</h4>
            <a>📞 +91 99999 00000</a>
            <a>📧 support@clearwave.in</a>
          </div>
        </div>
      </div>

      <footer className="footer-dark-bottom">
        © 2025 ClearWave AI — All Rights Reserved.
      </footer>

    </div>
  );
};

export default Home;
