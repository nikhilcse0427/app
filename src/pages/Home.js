import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to Our Amazing Platform
            </h1>
            <p className="hero-subtitle">
              Discover incredible features and possibilities that await you.
              Join thousands of satisfied users who have transformed their experience.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary hero-btn">
                Get Started
              </button>
              <button className="btn btn-secondary hero-btn">
                Learn More
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-placeholder">
              🚀
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Experience blazing fast performance with our optimized platform.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Reliable</h3>
              <p>Your data is protected with enterprise-grade security measures.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Beautiful Design</h3>
              <p>Enjoy a modern, intuitive interface designed for the best user experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Access your account seamlessly across all devices and platforms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join our community today and unlock unlimited possibilities!</p>
            <button className="btn btn-primary cta-btn">
              Sign Up Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 