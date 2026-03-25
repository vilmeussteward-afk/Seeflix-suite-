import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <div>
      <Header />
      <main className="page-main" style={{ maxWidth: "900px", margin: "1.2rem auto" }}>
        <section className="page-section">
          <h1>Contact Seeflix</h1>
          <p>Send us a message and we will get back to you soon.</p>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}