import React, { useEffect } from "react";
import "./PrivacyPolicy.css";

export default function PrivacyPolicy() {
  useEffect(() => {
    // Scroll progress bar
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      const bar = document.getElementById("progressBar");
      if (bar) bar.style.width = progress + "%";
    };

    // Animate sections on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".section").forEach((section) => observer.observe(section));

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="progress-bar" id="progressBar" aria-hidden="true"></div>

      <header className="header">
        <h1>Privacy Policy</h1>
      </header>

      <main className="container">
        <article className="content">
          <section className="section" >
            <h2><span className="section-number ">1</span> Introduction</h2>
            <p className="text-black">This Privacy Policy explains how Relax Mode ("we", "our", or "us") collects, uses, and protects personal information.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">2</span> Eligibility & Account</h2>
            <ul>
              <li>Be 18 years or older (or legal age in your jurisdiction).</li>
              <li>Provide accurate and complete registration details.</li>
              <li>Keep login credentials confidential.</li>
              <li>Accept responsibility for account activities.</li>
            </ul>
            <p>Accounts that are inactive, incomplete, or used fraudulently may be suspended or terminated.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">3</span> User Responsibilities</h2>
            <ul>
              <li>Use Relax Mode only for lawful purposes.</li>
              <li>Avoid harassment or abusive behavior.</li>
              <li>Do not disrupt platform functionality.</li>
              <li>Do not copy or exploit any part of the service without consent.</li>
              <li>Maintain respectful cooperation with service providers.</li>
            </ul>
            <p>Violations may result in account suspension or termination.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">4</span> Data Collection & Usage</h2>
            <p>We collect personal data such as name, email, phone number, and usage behavior to provide and improve our services.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">5</span> Cookies & Tracking</h2>
            <p>Cookies and tracking technologies are used to enhance user experience and monitor platform performance.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">6</span> Data Security</h2>
            <p>We implement reasonable security measures to protect personal data, but cannot guarantee absolute security.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">7</span> Third-Party Sharing</h2>
            <p>Personal data may be shared with trusted third-party service providers for operational purposes.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">8</span> User Rights</h2>
            <p>Users can access, update, delete personal information, and opt out of promotional communications.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">9</span> Policy Updates</h2>
            <p>We may update this Privacy Policy periodically. Users will be notified of significant changes.</p>
          </section>

          <section className="section">
            <h2><span className="section-number">10</span> Dispute Resolution</h2>
            <p>Disputes will be governed by applicable laws and jurisdictions.</p>
          </section>

          <section className="section" id="contact-us">
            <h2><span className="section-number">11</span> Contact Us</h2>
            <div className="contact-section">
              <h3>Get in Touch</h3>
              <div className="contact-details">
                <div className="contact-item">✉ support@relaxmode.in</div>
                <div className="contact-item">📞 +91 9623910069</div>
                <div className="contact-item">📍 Nagpur, Maharashtra, India</div>
              </div>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
