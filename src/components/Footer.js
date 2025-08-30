// src/components/Footer.js (FINAL - ANIMATED & 5-COLUMN LAYOUT)

export function Footer() {
  return `
    <style>
      .main-footer {
        background: linear-gradient(135deg, #1a1a1a 0%, #111 100%);
        color: #888888;
        padding: 80px 50px 20px;
        font-family: 'Poppins', sans-serif;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        position: relative;
        overflow: hidden; /* Important for animations */
      }
      .footer-container {
        display: grid;
        /* Create 5 columns on desktop, responsive below */
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 40px;
        max-width: 1400px;
        margin: 0 auto;
      }
      .footer-col {
        min-width: 220px;
      }
      .footer-col h4 {
        color: #ffffff;
        font-family: 'Playfair Display', serif;
        font-size: 1.3rem;
        margin-bottom: 25px;
        position: relative;
        padding-bottom: 10px;
      }
      .footer-col h4::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 40px;
        height: 2px;
        background-color: #dbb17b; /* Accent Gold */
      }
      .footer-col .logo-text {
        color: #ffffff;
        font-size: 1.5rem;
        font-family: 'Playfair Display', serif;
      }
      .footer-col p {
        font-size: 0.9rem;
        line-height: 1.8;
      }
      .footer-col ul {
        list-style: none;
        padding: 0;
      }
      .footer-col ul li {
        margin-bottom: 12px;
      }
      .footer-col ul a {
        color: #888888;
        text-decoration: none;
        transition: all 0.3s ease;
      }
      .footer-col ul a:hover {
        color: #dbb17b; /* Accent Gold */
        transform: translateX(5px);
      }
      .contact-info p {
        display: flex;
        align-items: flex-start;
      }
      .contact-info i {
        color: #dbb17b; /* Accent Gold */
     
        font-size: 1rem;
   
      }
      .social-links a {
        display: inline-block;
        height: 40px;
        width: 40px;
        background-color: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        margin-right: 10px;
        text-align: center;
        line-height: 40px;
        border-radius: 50%;
        transition: all 0.4s ease;
      }
      .social-links a:hover {
        background-color: #dbb17b; /* Accent Gold */
        color: #121212;
        transform: translateY(-3px) scale(1.1);
      }
      .footer-bottom {
        text-align: center;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding-top: 20px;
        margin-top: 40px;
      }
      .footer-bottom p {
        font-size: 0.85rem;
      }

      /* --- Footer Download Button --- */
      .footer-cta-btn {
        display: inline-block;
        margin-top: 20px;
        background-color: #dbb17b; /* Accent Gold */
        color: #121212;
        padding: 10px 25px;
        border-radius: 50px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      }
      .footer-cta-btn:hover {
        background-color: #c9a473; /* Darker Gold */
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.3);
      }
      .footer-cta-btn i {
        margin-left: 5px;
      }
    </style>

    <footer class="main-footer">
      <div class="footer-container">
        <!-- Column 1: About -->
        <div class="footer-col" data-aos="fade-up" data-aos-delay="100">
          <h4 class="logo-text">Relax Mode</h4>
          <p>The end of endless waiting. We bring peace of mind to customers and empower salons with the technology they deserve.</p>
          <a href="/download" class="footer-cta-btn">
            Download App
            <i class="fab fa-apple"></i>
            <i class="fab fa-google-play"></i>
          </a>
        </div>

        <!-- Column 2: Company Links -->
        <div class="footer-col" data-aos="fade-up" data-aos-delay="200">
          <h4>Company</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        
        <!-- Column 3: Legal & Help Links -->
        <div class="footer-col" data-aos="fade-up" data-aos-delay="300">
          <h4>Legal & Help</h4>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/privacypolicy">Privacy Policy</a></li>
            <li><a href="/terms">Terms & Conditions</a></li>
          </ul>
        </div>

        <!-- Column 4: Contact Info -->
        <div class="footer-col contact-info" data-aos="fade-up" data-aos-delay="400">
          <h4>Contact Us</h4>
          <p><i class="fas fa-map-marker-alt"></i> 123 Beauty Lane, Style City, 45678</p>
          <p><i class="fas fa-phone"></i> +91 99********</p>
          <p><i class="fas fa-envelope"></i> <a href="mailto:contact@relaxmode.in" style="color: #888888; text-decoration: none;">contact@relaxmode.in</a></p>
        </div>

        <!-- Column 5: Social -->
        <div class="footer-col" data-aos="fade-up" data-aos-delay="500">
          <h4>Follow Us</h4>
          <div class="social-links">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Relax Mode. All Rights Reserved.</p>
      </div>
    </footer>
  `;
}
