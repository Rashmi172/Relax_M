// src/pages/Services/Services.jsx

import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./Services.css";

export default function Services() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="gradient-header" >
        <div className="container py-5" style={{background: "#000000"}} >
          <h1 className="display-4 fw-bold mb-3">
            Beauty & Grooming for Every Need
          </h1>
          <p className="lead">
            From a quick trim to a full day of pampering, discover and book
            thousands of services from top-rated professionals.
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5">
        <div className="container" style={{background: "#121212" ,boxShadow: "none"}}>
          <h2 className="text-center fw-bold mb-5">Our Expertise</h2>
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="icon-img">
                      <i className="fas fa-laptop-code"></i>
                    </div>
                    <h5 className="fw-bold">Tech Innovators</h5>
                  </div>
                  <div className="flip-card-back">
                    <h5 className="fw-normal">
                      Developing smooth, secure mobile and web experiences.
                    </h5>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="icon-img">
                      <i className="fas fa-cut"></i>
                    </div>
                    <h5 className="fw-bold">Salon Industry Experts</h5>
                  </div>
                  <div className="flip-card-back">
                    <h5 className="fw-normal">
                      Offering insights from the ground level of beauty
                      businesses.
                    </h5>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="icon-img">
                      <i className="fas fa-bullhorn"></i>
                    </div>
                    <h5 className="fw-bold">Marketing Professionals</h5>
                  </div>
                  <div className="flip-card-back">
                    <h5 className="fw-normal">
                      Creating strategic visibility for both salons and the app.
                    </h5>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="icon-img">
                      <i className="fas fa-pen-ruler"></i>
                    </div>
                    <h5 className="fw-bold">Customer Experience</h5>
                  </div>
                  <div className="flip-card-back">
                    <h5 className="fw-normal">
                      Making sure the platform is intuitive and easy to use.
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Promo Section */}
      <section className="py-5 bg-light">
        <div className="container bg-light" style={{boxShadow: "none"}}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4 text-black">Find Exactly What You Want</h2>
              <p className="lead text-muted">
                Our app makes finding the perfect service effortless. Use our
                powerful filters to search by:
              </p>
              <ul className="list-unstyled h5 fw-normal text-black">
                <li className="mb-3 d-flex align-items-center">
                  <i className="fas fa-check-circle fa-lg search-promo-icon"></i>{" "}
                  Service Type
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <i className="fas fa-check-circle fa-lg search-promo-icon"></i>{" "}
                  Price Range
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <i className="fas fa-check-circle fa-lg search-promo-icon"></i>{" "}
                  Location & Distance
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <i className="fas fa-check-circle fa-lg search-promo-icon"></i>{" "}
                  User Ratings & Reviews
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <i className="fas fa-check-circle fa-lg search-promo-icon"></i>{" "}
                  Salon Amenities
                </li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="filter-box shadow">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="fw-bold m-0">Search & Filter</h5>
                  <i className="fas fa-search fa-lg"></i>
                </div>
                <div className="mb-3 p-3 rounded bg-white bg-opacity-10 d-flex align-items-center filter-item">
                  <i className="bi bi-geo-alt fs-3 me-3"></i>
                  <span className="fw-normal text-white">Near me (2.5 km)</span>
                </div>
                <div className="mb-3 p-3 rounded bg-white bg-opacity-10 d-flex align-items-center filter-item">
                  <i className="bi bi-currency-dollar fs-3 me-3"></i>
                  <span className="fw-normal text-white">$20 - $100</span>
                </div>
                <div className="mb-3 p-3 rounded bg-white bg-opacity-10 d-flex align-items-center filter-item">
                  <i className="bi bi-star-fill fs-3 me-3"></i>
                  <span className="fw-normal text-white">4.5+ Rating</span>
                </div>
                <div className="p-3 rounded bg-white bg-opacity-10 d-flex align-items-center filter-item">
                  <i className="bi bi-clock fs-3 me-3"></i>
                  <span className="fw-normal text-white">Available Today</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <div className="search-banner">
        <div className="container" style={{background: "#090909" ,boxShadow: "none"}}>
          <h1>Find Exactly What You Want</h1>
          <p>
            Our app makes finding the perfect service effortless. Use our
            powerful filters to search by:
          </p>
          <div className="search-features">
            <div className="feature-item">
              <i className="fas fa-concierge-bell"></i>
              <span>Service Type</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-dollar-sign"></i>
              <span>Price Range</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Location & Distance</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-star"></i>
              <span>User Ratings & Reviews</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-spa"></i>
              <span>Salon Amenities</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-clock"></i>
              <span>Available Today</span>
            </div>
          </div>
        </div>
      </div> */}
    </main>
  );
}
