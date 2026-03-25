import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <div className="navbar-wrap">
        <div className="brand">
          <Link to="/" className="brand-link">Seeflix</Link>
        </div>
        <nav className="navbar">
          <ul className="navbar__list">
            <li className="navbar__item">
              <Link to="/" className="navbar__link">Home</Link>
            </li>
            <li className="navbar__item">
              <Link to="/media" className="navbar__link">Media</Link>
            </li>
            <li className="navbar__item">
              <Link to="/about" className="navbar__link">About</Link>
            </li>
            <li className="navbar__item">
              <Link to="/contact" className="navbar__link">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}