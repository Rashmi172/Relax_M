// src/pages/Blog/Blog.jsx (DEFINITIVE REACT VERSION)

import { useEffect, useRef } from 'react';
import Shuffle from 'shufflejs'; // Import from the installed NPM package
import './Blog.css';

// Import images using your '@' alias
import bannerImage from '@assets/images/Blog/blog-banner.jpeg';
import trendImage from '@assets/images/Blog/Vibrant_haircolor.jpg';
import haircareImage from '@assets/images/Blog/healthy_shinyhair.jpg';
import businessImage from '@assets/images/Blog/Modern_salon_interior.jpg';
import skincareImage from '@assets/images/Blog/Women_aaplyingfacecream.jpg';

export default function Blog() {
  // useRef to get a stable reference to the grid element
  const shuffleGridRef = useRef(null);
  // useRef to hold the Shuffle.js instance
  const shuffleInstanceRef = useRef(null);

  // This effect hook runs once after the component mounts
  useEffect(() => {
    // Only initialize if the grid element exists
    if (shuffleGridRef.current) {
      shuffleInstanceRef.current = new Shuffle(shuffleGridRef.current, {
        itemSelector: '.blog-grid-item',
        sizer: '.my-sizer-element', // This can be a dummy element
      });
    }

    // This is a cleanup function that runs when the component unmounts
    return () => {
      if (shuffleInstanceRef.current) {
        shuffleInstanceRef.current.destroy();
        shuffleInstanceRef.current = null;
      }
    };
  }, []); // The empty array [] ensures this runs only once

  // Function to handle the filter button clicks
  const handleFilterClick = (e, group) => {
    // Remove 'active-filter' from all buttons
    const buttons = e.currentTarget.parentElement.children;
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove('active-filter');
    }
    
    // Add 'active-filter' to the clicked button
    e.currentTarget.classList.add('active-filter');
    
    // Filter the Shuffle.js grid
    if (shuffleInstanceRef.current) {
      shuffleInstanceRef.current.filter(group);
    }
  };

  return (
    <>
      <section className="blog-banner" style={{ backgroundImage: `url(${bannerImage})` }}>
      <div >
          <h1>The Relax Mode Journal</h1>
        <p>Your source for beauty tips, haircare inspiration, and the latest spa trends from our expert stylists.</p>
      </div>
      </section>

      <div className="container py-5" style={{backgroundColor: "#121212",boxShadow: "none"}}>
        <div className="filter-controls">
          <button type="button" className="filter-btn active-filter" onClick={(e) => handleFilterClick(e, 'all')}>All</button>
          <button type="button" className="filter-btn" onClick={(e) => handleFilterClick(e, 'trends')}>Trends</button>
          <button type="button" className="filter-btn" onClick={(e) => handleFilterClick(e, 'haircare')}>Hair Care</button>
          <button type="button" className="filter-btn" onClick={(e) => handleFilterClick(e, 'skincare')}>Skincare</button>
          <button type="button" className="filter-btn" onClick={(e) => handleFilterClick(e, 'business')}>Business</button>
        </div>

        <div ref={shuffleGridRef} className="row g-4">
          {/* Card 1 */}
          <div className="col-12 col-md-6 col-lg-4 blog-grid-item" data-groups='["trends","haircare"]'>
            <div className="blog-card">
              <div className="card-image-container"><img src={trendImage} alt="Vibrant hair color"/></div>
              <div className="card-content">
                <span className="card-category">Trends</span>
                <h3 className="card-title">2025 Hair Color Trends You’ll See Everywhere</h3>
                <p className="card-excerpt">From warm honey tones to soft dimensional balayage, discover the colors pros are excited about.</p>
                <div className="card-footer">May 20, 2025</div>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="col-12 col-md-6 col-lg-4 blog-grid-item" data-groups='["haircare"]'>
            <div className="blog-card">
              <div className="card-image-container"><img src={haircareImage} alt="Healthy shiny hair"/></div>
              <div className="card-content">
                <span className="card-category">Hair Care</span>
                <h3 className="card-title">10 Hacks for Shiny, Healthy Locks</h3>
                <p className="card-excerpt">Practical daily habits you can follow, from salt-free rinses to the secrets of heat protection.</p>
                <div className="card-footer">May 15, 2025</div>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="col-12 col-md-6 col-lg-4 blog-grid-item" data-groups='["business"]'>
            <div className="blog-card">
              <div className="card-image-container"><img src={businessImage} alt="Modern salon interior"/></div>
              <div className="card-content">
                <span className="card-category">Business</span>
                <h3 className="card-title">7 Proven Tactics to Reduce No-Shows</h3>
                <p className="card-excerpt">Keep your schedule full with friendly reminder flows, deposit policies, and more.</p>
                <div className="card-footer">May 10, 2025</div>
              </div>
            </div>
          </div>
          {/* Card 4 */}
          <div className="col-12 col-md-6 col-lg-4 blog-grid-item" data-groups='["skincare"]'>
            <div className="blog-card">
              <div className="card-image-container"><img src={skincareImage} alt="Woman applying face cream"/></div>
              <div className="card-content">
                <span className="card-category">Skincare</span>
                <h3 className="card-title">The Perfect Daily Skincare Routine</h3>
                <p className="card-excerpt">Unlock radiant skin with our simple step-by-step guide for both morning and night.</p>
                <div className="card-footer">April 28, 2025</div>
              </div>
            </div>
          </div>
          {/* Sizer element for Shuffle.js - can be an empty column */}
          <div className="col-1 my-sizer-element"></div>
        </div>
      </div>
    </>
  );
}