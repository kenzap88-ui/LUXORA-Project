import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
     

      <section className="hero">
        <div className="hero-text">
          <h1>Elegance in Every Sparkle</h1>
          <p>Discover handcrafted luxury jewellery collections.</p>
          
          <Link to="/products">
            <button>Shop Now</button>
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
