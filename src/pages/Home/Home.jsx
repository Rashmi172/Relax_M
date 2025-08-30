// src/pages/Home/Home.jsx (REVISED VERSION)

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

// Import images using your '@' alias for clean paths
import slide1 from "@assets/images/Home/slide-1.png";
import slide2 from "@assets/images/Home/slide-2.png";
import slide3 from "@assets/images/Home/slide-3.png";
import aboutPortrait from "@assets/images/Home/Group 1000008620.png";
import missionIcon from "@assets/images/Home/Mission.jpg";
import visionIcon from "@assets/images/Home/Vision.jpg";
import promoAppImg from "@assets/images/Home/promo-app.png";
import googlePlayIcon from "@assets/images/Home/google-play.png";
import appleIcon from "@assets/images/Home/apple-logo.png";

const Home = () => {
  // useEffect hook to run JavaScript animations after the component mounts
  useEffect(() => {
    /**
     * Finds all elements with a .stat-number class and animates them
     * counting up to their target number when they scroll into view.
     */
    function initializeStatCounters() {
      const counters = document.querySelectorAll(".stat-number");
      if (!counters.length) return;

      const speed = 200;
      const startCounter = (counter) => {
        const updateCount = () => {
          const target = +counter.getAttribute("data-target");
          const count = +counter.innerText;
          const increment = target / speed;
          if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCount, 1);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();
      };

      const observer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      counters.forEach((counter) => {
        observer.observe(counter);
      });
    }

    /**
     * Finds all elements with a [data-aos] attribute and adds a class
     * to trigger a CSS animation when they scroll into view.
     */
    function initializeScrollAnimations() {
      const animatedElements = document.querySelectorAll("[data-aos]");
      if (!animatedElements.length) return;

      const observer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("aos-animate");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.15,
        }
      );

      animatedElements.forEach((el) => {
        observer.observe(el);
      });
    }

    // Initialize all animations
    initializeStatCounters();
    initializeScrollAnimations();
  }, []); // The empty dependency array [] ensures this runs only once.

  return (
    <main>
      {/* 1. Hero Carousel */}
      <section
        id="heroCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="hero" style={{ backgroundImage: `url(${slide1})` }}>
              <div className="hero-content">
                <h1>The End of Endless Waiting. <br/> The Start of <span className="gold-text">Relax Mode.</span></h1>
                <p>
                  Say goodbye to salon queues. Find, book, and confirm your next
                  appointment in seconds.
                </p>
                <div className="buttons">
                  <Link to="/download" className="discover">
                    Download The App
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="hero" style={{ backgroundImage: `url(${slide2})` }}>
              <div className="hero-content">
                <h1>
                  Best Solutions For <br /> Busy Person{" "}
                  {/* <span className="gold-text">Relax Mode.</span> */}
                </h1>
                <p>
                 Your next moment of relaxation is just a few tap away. Book smarter, Not Harder.
                </p>
                <div className="buttons">
                  <Link to="/download" className="discover">
                    Download The App
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="hero" style={{ backgroundImage: `url(${slide3})` }}>
              <div className="hero-content">
                <h1>Experience Beauty Care Like Never Before</h1>
                <p>
                  Book online, receive real-time confirmations, and walk in only
                  at your scheduled time.
                </p>
                <div className="buttons">
                  <Link to="/download" className="discover">
                    Download The App
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <i className="fas fa-chevron-left hero-arrow"></i>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <i className="fas fa-chevron-right hero-arrow"></i>
        </button>
      </section>

      {/* 2. About Section */}
      <section id="about" className="container py-5" style={{ boxShadow: "none" }}>
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="corinthia-bold">About Us</h2>
        </div>
        <div className="row align-items-center g-5">
          <div
            className="col-lg-5 text-center"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <img
              src={aboutPortrait}
              alt="Relax Mode team"
              className="portrait-img img-fluid"
            />
          </div>
          <div className="col-lg-7" data-aos="fade-left" data-aos-delay="200">
            <div
              id="textCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <div className="carousel-card">
                    <h3>Introduction</h3>
                    <p>
                      Standing in line at salons is a thing of the past. In
                      today’s busy world, we built a smarter solution—an app
                      that lets you book online, receive real-time
                      confirmations, and walk in only at your scheduled time.
                    </p>
                    <strong>
                      No queues. No delays. Just timely, effortless beauty care.
                    </strong>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="carousel-card">
                    <h3>Who We Are?</h3>
                    <h5>The Team Powering Relax Mode</h5>
                    <p>
                      Built by a passionate team that understands both the
                      beauty industry and the digital world.
                    </p>
                  </div>
                </div>
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#textCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#textCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision Section */}
      <section className="mv-section-reimagined py-5" >
  <div className="container" style={{boxShadow: "none"}}>
    {/* Main Heading & Mission Card Row */}
    <div className="row align-items-center g-5">
      <div className="col-lg-5" data-aos="fade-up">
        <h2 className="mv-main-heading">
          Our Mission
          <br />& Vision
        </h2>
        <div className="title-lines">
          <div className="line-dark"></div>
          <div className="line-gold"></div>
        </div>
      </div>
      <div className="col-lg-7" data-aos="fade-left" data-aos-delay="100">
        <a
          href="#"
          className="mv-block"
          data-bs-toggle="modal"
          data-bs-target="#missionModal"
        >
          <img src={missionIcon} alt="Mission" className="circle-img" />
          <div className="flex-grow-1">
            <h4>Mission</h4>
            <p>
              Saving Time, Reducing Hassles, and Empowering the Beauty Industry.
            </p>
          </div>
        </a>
      </div>
    </div>

    {/* Vision Card Row */}
    <div className="row align-items-center g-5 mt-lg-4">
      <div className="col-lg-7" data-aos="fade-right" data-aos-delay="100">
        <a
          href="#"
          className="mv-block mv-block-reversed"
          data-bs-toggle="modal"
          data-bs-target="#visionModal"
        >
          <img src={visionIcon} alt="Vision" className="circle-img" />
          <div className="flex-grow-1">
            <h4>Vision</h4>
            <p>
              To Lead the Future of Seamless and Predictable Beauty Bookings in India.
            </p>
          </div>
        </a>
      </div>
      <div className="col-lg-5 d-none d-lg-block"></div>
    </div>
  </div>

  {/* Mission Modal */}
  <div
    className="modal fade"
    id="missionModal"
    tabIndex="-1"
    aria-labelledby="missionModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="missionModalLabel">Our Mission</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <p>
            Saving Time, Reducing Hassles, and Empowering the Beauty Industry by delivering a platform
            that simplifies salon bookings and enhances customer convenience.
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* Vision Modal */}
  <div
    className="modal fade"
    id="visionModal"
    tabIndex="-1"
    aria-labelledby="visionModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="visionModalLabel">Our Vision</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <p>
            To lead the future of seamless and predictable beauty bookings in India, setting a new
            standard for convenience and efficiency for customers and salon partners alike.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* 4. "How It Works" Section */}
         <section className="services-section section-padding">
      <div className="container py-5" style={{boxShadow: "none"}}>
        {/* Section Title */}
        <div className="text-center mb-5 pb-3" data-aos="fade-up">
          <h2 className="section-heading">How It Works</h2>
          {/* <p>Booking your next appointment is as easy as 1-2-3.</p> */}
        </div>

        {/* Card Grid */}
        <div className="card-grid">
          {/* Card 1 */}
          <div className="custom-card-wrapper" data-aos="fade-up" data-aos-delay="100">
            <div className="custom-card">
              <h5 className="fw-bold">Find Your Salon</h5>
              <p>
                Browse verified salons near you. Filter by services, ratings,
                and price.
              </p>
            </div>
            <div className="icon-circle">
              <i className="bi bi-search"></i>
            </div>
          </div>

          {/* Card 2 */}
          <div className="custom-card-wrapper" data-aos="fade-up" data-aos-delay="200">
            <div className="custom-card">
              <h5 className="fw-bold">Book Your Slot</h5>
              <p>
                Select your service and choose a time that works for you from
                the salon's live calendar.
              </p>
            </div>
            <div className="icon-circle">
              <i className="bi bi-calendar-check"></i>
            </div>
          </div>

          {/* Card 3 */}
          <div className="custom-card-wrapper" data-aos="fade-up" data-aos-delay="300">
            <div className="custom-card">
              <h5 className="fw-bold">Relax & Arrive</h5>
              <p>
                Receive instant confirmation, arrive at your scheduled time and
                enjoy your service without the wait.
              </p>
            </div>
            <div className="icon-circle">
              <i className="bi bi-emoji-smile"></i>
            </div>
          </div>
        </div>
      </div>
    </section>


      {/* 5. App Promo Section */}
      <section className="promo-section" data-aos="fade-up">
        <div className="container" style={{backgroundColor: "#333", boxShadow: "none"}}>
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <h2 className="fw-bold mb-4">
                Bring <span className="highlight">Relax Mode</span> Into Your
                Lifestyle
              </h2>
              <p className="sub-text">
                Designed for salons, spas, and wellness centers, Relax Mode
                helps you elevate your business with style, comfort, and
                efficiency.
              </p>
              <ul className="feature-list list-unstyled">
                <li>
                  Seamless <strong>online bookings</strong>
                </li>
                <li>
                  Effortless <strong>customer management</strong>
                </li>
                <li>
                  Powerful <strong>brand growth tools</strong>
                </li>
              </ul>
              <div className="d-flex gap-3 mt-4 flex-wrap">
                <Link
                  to="/download"
                  className="btn btn-custom d-flex align-items-center px-4 py-2"
                >
                  <img
                    src={googlePlayIcon}
                    className="me-2"
                    alt="Google Play Icon"
                  />
                  <span>Get it on Google Play</span>
                </Link>
                <Link
                  to="/download"
                  className="btn btn-custom d-flex align-items-center px-4 py-2"
                >
                  <img
                    src={appleIcon}
                    className="me-2"
                    alt="Apple App Store Icon"
                  />
                  <span>Download on App Store</span>
                </Link>
              </div>
            </div>
            <div className="col-lg-6 d-flex justify-content-center">
              <img
                src={promoAppImg}
                alt="Relax Mode App Promo"
                className="promo-img img-fluid"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Stats Section */}
      <div className="stats-wrapper">
        <section className="stats-section">
          <div className="container"style={{backgroundColor: "#000", boxShadow: "none"}}>
            <div className="row text-center">
              <div className="col-6 col-md-3 mb-4 mb-md-0">
                <div className="stat-number" data-target="1200">
                  0
                </div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="col-6 col-md-3 mb-4 mb-md-0">
                <div className="stat-number" data-target="50">
                  0
                </div>
                <div className="stat-label">Partner Salons</div>
              </div>
              <div className="col-6 col-md-3 mb-4 mb-md-0">
                <div className="stat-number" data-target="3000">
                  0
                </div>
                <div className="stat-label">Bookings Made</div>
              </div>
              <div className="col-6 col-md-3 mb-4 mb-md-0">
                <div className="stat-number" data-target="100">
                  0
                </div>
                <div className="stat-label">Cities Served</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ALL MODALS (These are part of the page's JSX but will be positioned by Bootstrap) */}
      <div className="modal fade" id="missionModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">🚀 Our Mission</h4>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <p>
                To save people's time by making salon appointments easier,
                smarter, and stress-free—while helping salon businesses grow.
              </p>
              <ul>
                <li>
                  <b>User Convenience:</b> Avoid the wait. Book from anywhere,
                  anytime.
                </li>
                <li>
                  <b>Empowered Salons:</b> Digital tools to manage clients,
                  payments & schedules.
                </li>
                <li>
                  <b>Verified Network:</b> Only trusted salons with quality
                  service and ratings.
                </li>
              </ul>
              <button className="close-btn" data-bs-dismiss="modal">
                Got it!
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="visionModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">👁️ Our Vision</h4>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <p>
                We envision a future where salon booking is seamless, digital,
                and 100% predictable—just like ordering food or hailing a cab.
              </p>
              <ul>
                <li>
                  Become <b>India's #1 salon booking platform</b>—trusted across
                  all cities.
                </li>
                <li>
                  Create a <b>complete grooming ecosystem</b> for salons, spas,
                  and wellness.
                </li>
                <li>
                  Use <b>AI and data</b> to recommend services and enhance
                  satisfaction.
                </li>
              </ul>
              <button className="close-btn" data-bs-dismiss="modal">
                Awesome!
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="howItWorksModal1" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Find Your Salon</h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <p>
                Our platform features a curated list of top-rated salons. You
                can easily browse through profiles, view photo galleries of
                their work, and read genuine reviews from other users to find
                the perfect match for your style and needs.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="howItWorksModal2" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Book Your Slot</h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <p>
                No more back-and-forth phone calls. Select your desired service,
                and you'll see the salon's real-time availability. Choose a date
                and time that fits your schedule and confirm your appointment
                with just a few taps.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="howItWorksModal3" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Relax & Arrive</h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <p>
                You'll receive an instant confirmation in the app and via email.
                We'll also send you a friendly reminder before your appointment.
                Simply arrive at the salon at your scheduled time—no waiting, no
                hassle. Your moment of relaxation is guaranteed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;