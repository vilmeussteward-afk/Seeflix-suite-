import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../components/Page.css";

export default function About() {
  return (
    <div>
      <Header />
      <main className="page-main">
        <section className="page-section">
          <h1>About Seeflix</h1>
          <p>
            Seeflix is a streaming discovery platform that helps users find their next favorite movie or series in a single place.
            We combine curated recommendations, rich cover imagery, and fast search for a seamless watching experience.
          </p>
        </section>
        <section className="page-section">
          <h2>Our Mission</h2>
          <p>
            Our mission is to make entertainment discovery personal and effortless. Seeflix empowers everyone to explore
            high-quality stories, from blockbuster films to must-watch TV shows, with an intuitive and visually engaging interface.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}