import React from "react";
import "./About.css";
import Footer from "../components/Footer";

function About() {
  return (
    <div className="about-page">

      {/* About Hero */}
      <section className="about-hero">
        <h1>About Go Green 🌿</h1>
        <p>
          Connecting people with nature through beautiful and sustainable plants.
        </p>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="mission-card">
          <h2>🌱 Our Mission</h2>
          <p>
            At Go Green, our mission is to promote green living by making plants
            accessible, affordable, and easy to care for. We believe plants bring
            positivity, peace, and better air into every home.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-features">
        <h2>Why Go Green?</h2>

        <div className="about-features-container">
          <div className="about-feature-box">
            🌿 Premium Quality Plants
          </div>
          <div className="about-feature-box">
            🚚 Fast & Safe Delivery
          </div>
          <div className="about-feature-box">
            💚 Customer Care Support
          </div>
          <div className="about-feature-box">
            🌍 Eco-Friendly Packaging
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="vision-content">
          <h2>🌍 Our Vision</h2>
          <p>
            We envision a future where every home and workspace is filled with
            greenery. Go Green aims to inspire people to embrace sustainable
            living and reconnect with nature in their daily lives.
          </p>
        </div>
      </section>

    </div>

  );
}

export default About;