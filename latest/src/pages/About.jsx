import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">

     
      <section className="about-section">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            LUXORA was founded with a vision to redefine modern luxury.
            Inspired by minimal sophistication and contemporary femininity,
            our collections blend timeless craftsmanship with elegant design.
          </p>
          <p>
            Every creation is thoughtfully designed to celebrate moments that
            matter — from everyday elegance to life’s most special occasions.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://i.pinimg.com/736x/51/96/63/519663c523521637cefafbb68e552a65.jpg"
            alt="Jewellery craftsmanship"
          />
        </div>
      </section>

      
      {/* WHY CHOOSE US */}
      <section className="about-features">
        <div className="feature-box">
          <h3>Premium Materials</h3>
          <p>High-quality metals and carefully selected stones.</p>
        </div>

        <div className="feature-box">
          <h3>Elegant Designs</h3>
          <p>Minimal yet luxurious pieces for modern lifestyles.</p>
        </div>

        <div className="feature-box">
          <h3>Secure Shopping</h3>
          <p>Safe payments and trusted customer support.</p>
        </div>

        <div className="feature-box">
          <h3>Worldwide Delivery</h3>
          <p>Luxury delivered to your doorstep.</p>
        </div>
      </section>

    </div>
  );
}

export default About;
