import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="hero__title">Discover Your Next Favorite</h1>
      <p className="hero__subtitle">
        Explore trending movies and top TV shows all in one place.
      </p>
      <button className="hero__cta">Get Started</button>
    </section>
  );
}