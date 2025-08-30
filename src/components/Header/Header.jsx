// src/components/Header/Header.jsx
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Header.css";

// Import logo
import logo from "@assets/images/Navbar/logo.png";

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Function to toggle the mobile menu's visibility
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  // Function to explicitly close the menu, used by the links
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Effect to handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    // Cleanup function to remove the listener when the component unmounts
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`main-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          {/* Brand/Logo */}
          <div className="brand">
            <Link to="/" onClick={closeMobileMenu}>
              <img src={logo} alt="Relax Mode Logo" className="logo-img" />
              <div className="brand-text">
                <h1>Relax Mode</h1>
                <p>Next-Gen Beauty Platform</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="main-nav">
            <ul>
              <li>
                <NavLink to="/" end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/services">Services</NavLink>
              </li>
              <li>
                <NavLink to="/about">About Us</NavLink>
              </li>
              <li>
                <NavLink to="/blog">Blog</NavLink>
              </li>
              <li>
                <NavLink to="/contact">Contact</NavLink>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="hamburger-menu"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMobileMenuOpen ? "active" : ""}`}>
        <button
          className="close-btn"
          aria-label="Close menu"
          onClick={toggleMobileMenu}
        >
          &times;
        </button>
        <ul>
          {/* Each link will close the menu when clicked */}
          <li>
            <NavLink to="/" onClick={closeMobileMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" onClick={closeMobileMenu}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeMobileMenu}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/blog" onClick={closeMobileMenu}>
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={closeMobileMenu}>
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}
