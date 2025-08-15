import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="container">
        {/* Hero Section */}
        <section className="about-hero">
          <h1>About Us</h1>
          <p>Learn more about our mission, values, and the team behind our success.</p>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              We are dedicated to creating innovative solutions that empower individuals
              and businesses to achieve their full potential. Our platform combines
              cutting-edge technology with user-centered design to deliver exceptional
              experiences that make a difference.
            </p>
          </div>
          <div className="mission-image">
            <div className="mission-placeholder">🎯</div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We constantly push boundaries to create breakthrough solutions.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>We believe in the power of teamwork and shared success.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Integrity</h3>
              <p>We operate with honesty, transparency, and ethical practices.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2>Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h3>John Doe</h3>
              <p className="member-role">CEO & Founder</p>
              <p className="member-bio">
                Visionary leader with 15+ years of experience in technology and innovation.
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💻</div>
              <h3>Jane Smith</h3>
              <p className="member-role">CTO</p>
              <p className="member-bio">
                Technical expert passionate about building scalable and secure solutions.
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👨‍🎨</div>
              <h3>Mike Johnson</h3>
              <p className="member-role">Lead Designer</p>
              <p className="member-bio">
                Creative designer focused on creating beautiful and intuitive user experiences.
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍🔬</div>
              <h3>Sarah Wilson</h3>
              <p className="member-role">Product Manager</p>
              <p className="member-bio">
                Strategic thinker dedicated to delivering products that users love.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Happy Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Countries</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About; 