import { useEffect } from "react";
import "./Contact.css";

export default function Contact() {
  useEffect(() => {
    // Scroll to top on load
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section" style={{backgroundImage:"./../../assets/images/Contact/contact-banner.jpeg"}}>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Contact us</h1>
           
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main-section">
        <div className="container">
          <div className="contact-wrapper">
            
            {/* Left Side - Contact Info */}
            <div className="contact-info-section">
              <h2>Get in touch</h2>
              <p className="contact-subtitle">
             Get in touch with our team today—we’re here to help you with anything you need.
              </p>

              <div className="contact-methods">
                {/* <div className="contact-method">
                  <div className="contact-icon head-office">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-details">
                    <h4>Head Office</h4>
                    <p>Jalan Codelaras Raya No 25<br />Sectoral Golongan</p>
                  </div>
                </div> */}

                <div className="contact-method">
                  <div className="contact-icon email">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-details">
                    <h4>Email Us :</h4>
                    <p>support@relaxmode.in<br />Get Support 24hr</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="contact-icon phone">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="contact-details">
                    <h4>Call Us : </h4>
                    <p>+91 9623910069<br/> Mon - Sat, 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="social-media-section">
                <h4>Follow our social media</h4>
                <div className="social-icons">
                  <a href="#" className="social-icon facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-icon twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="social-icon instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="social-icon linkedin">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="contact-form-section">
              <h2>Contact Us</h2>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Full Name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Phone"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Select User</label>
                    <select class="form-select" required>
                                    <option value="">Select User Type</option>
                                    <option value="customer">Customer</option>
                                    <option value="salon-owner">Salon Owner</option>
                                    <option value="other">Other</option>
                                </select>
                  </div>
                </div>


                <div className="form-group full-width">
                  <label>Message</label>
                  <textarea
                    className="form-control"
                    rows="6"
                    placeholder="Message"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}