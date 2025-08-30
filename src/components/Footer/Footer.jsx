// src/components/Footer/Footer.jsx

import { Link } from 'react-router-dom';
import './Footer.css'; // Import the CSS for this component

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Column 1: About */}
        <div className="footer-col" data-aos="fade-up" data-aos-delay="100">
          <h4 className="logo-text">Relax Mode</h4>
          <p>The end of endless waiting. We bring peace of mind to customers and empower salons with the technology they deserve.</p>
          <Link to="/download" className="footer-cta-btn">
            Download App
            <i className="fab fa-apple"></i>
            <i className="fab fa-google-play"></i>
          </Link>
        </div>

        {/* Column 2: Company Links */}
        <div className="footer-col" data-aos="fade-up" data-aos-delay="200">
          <h4>Company</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        
        {/* Column 3: Legal & Help Links */}
        <div className="footer-col" data-aos="fade-up" data-aos-delay="300">
          <h4>Legal & Help</h4>
          <ul>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div className="footer-col contact-info" data-aos="fade-up" data-aos-delay="400"  style={{boxShadow: "none", marginTop: "-30px" , backgroundColor: "#151515"}}>
          <h4>Contact Us</h4>
          {/* <p><i className="fas fa-map-marker-alt"></i> 123 Beauty Lane, Style City, 45678</p> */}
          <p><i className="fas fa-phone fs-4"></i> +91 96239 10069</p>
          <p><i className="fas fa-envelope fs-4 mt-4"></i> <a href="mailto:contact@relaxmode.in" className='mt-4' style={{ color: '#888888', textDecoration: 'none' }}>support@relaxmode.in</a></p>
        </div>

        {/* Column 5: Social */}
        <div className="footer-col" data-aos="fade-up" data-aos-delay="500">
          <h4>Follow Us</h4>
          <div className="social-links">
            {/* External links can remain as <a> tags */}
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Relax Mode. All Rights Reserved.</p>
      </div>
    </footer>
  );
}