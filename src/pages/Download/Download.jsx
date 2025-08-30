import React, { useState, useEffect } from 'react';
import './Download.css';

const Download = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showQRCode = () => {
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeQRModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  const redirectToGooglePlay = () => {
    const playStoreUrl = "https://play.google.com/store/apps/details?id=com.relaxmode.salonbooking";
    window.open(playStoreUrl, '_blank');
  };

  const showComingSoon = (event) => {
    const button = event.target.closest('.store-button');
    const originalContent = button.innerHTML;

    button.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)';
    button.innerHTML = '<div><div style="font-size: 0.8rem;">iOS Version</div><div style="font-size: 1.1rem; font-weight: bold;">COMING SOON</div></div>';

    setTimeout(() => {
        button.style.background = 'linear-gradient(135deg, #dbb17b 0%, #c9a269 100%)';
        button.innerHTML = originalContent;
    }, 3000);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeQRModal();
      }
    };

    const handleOutsideClick = (event) => {
        if (event.target.id === 'qrModal') {
            closeQRModal();
        }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('click', handleOutsideClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleOutsideClick);
    };
  }, []);


  return (
    <div  className="download-page-wrapper">
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <section className="hero">
        <div className="hero-content">
          {/* <div className="badge">New Salon Booking App</div> */}
          <h1>Download Relax <span className="highlight">Mode</span></h1>
          <p>Book Smarter. Live Relaxed. Get the Relax Mode app and experience a modern way to book your beauty appointments. No queues,<br /> no stress—just tap, book, and relax.</p>
          <a href="#download" className="cta-button">Download Now</a>
        </div>
        <div className="hero-image">
            <div className="phone-mockup">
                <div className="phone-screen">
                    <div className="app-interface">
                        <div className="app-header">Relax Mode</div>
                        <div style={{padding: '20px'}}>
                            <div style={{background: 'linear-gradient(135deg, #dbb17b 0%, #c9a269 100%)', padding: '15px', borderRadius: '15px', marginBottom: '15px', color: '#333', fontWeight: 'bold'}}>
                                Find Your Perfect Salon
                            </div>
                            <div style={{background: '#f8f9fa', padding: '10px', borderRadius: '10px', marginBottom: '10px', borderLeft: '3px solid #dbb17b'}}>
                                <div style={{fontSize: '0.9rem', fontWeight: 'bold', color:'#0a0a0a'}}>Hair Salon</div>
                                <div style={{fontSize: '0.8rem', color: '#666'}}>⭐ 4.8 • 2.5 km</div>
                            </div>
                            <div style={{background: '#f8f9fa', padding: '10px', borderRadius: '10px', marginBottom: '10px', borderLeft: '3px solid #dbb17b'}}>
                                <div style={{fontSize: '0.9rem', fontWeight: 'bold', color:'#0a0a0a'}}>Spa </div>
                                <div style={{fontSize: '0.8rem', color: '#666'}}>⭐ 4.9 • 1.8 km</div>
                            </div>
                            <div style={{background: '#f8f9fa', padding: '10px', borderRadius: '10px', borderLeft: '3px solid #dbb17b'}}>
                                <div style={{fontSize: '0.9rem', fontWeight: 'bold', color:'#0a0a0a'}}>Beauty Parlour</div>
                                <div style={{fontSize: '0.8rem', color: '#666'}}>⭐ 4.7 • 3.2 km</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Our Features</h2>
        <p>Experience seamless salon booking with our comprehensive suite of features designed to make your beauty appointments effortless and enjoyable.</p>

        <div className="features-grid">
            <div className="feature-card">
                <div className="feature-icon"><i className="fa-solid fa-magnifying-glass"></i></div>
                <h3>Smart Search & Filter</h3>
                <p>Search & filter salons by service, price, location to find exactly what you need, when you need it.</p>
            </div>
            <div className="feature-card">
                <div className="feature-icon"><i className="fa-solid fa-calendar"></i></div>
                <h3>Flexible Booking</h3>
                <p>Book, reschedule, or cancel appointments anytime with just a few taps. Complete control at your fingertips.</p>
            </div>
            <div className="feature-card">
                <div className="feature-icon"><i className="fa-solid fa-bell"></i></div>
                <h3>Real-time Notifications</h3>
                <p>Get real-time confirmations via app & WhatsApp. Never miss an appointment or important update.</p>
            </div>
            <div className="feature-card">
                <div className="feature-icon"><i className="fa-solid fa-credit-card"></i></div>
                <h3>Secure Payments</h3>
                <p>Secure payments through UPI, cards, wallets, and COD. Pay the way that's most convenient for you.</p>
            </div>
            <div className="feature-card">
                <div className="feature-icon"><i className="fa-solid fa-gift"></i></div>
                <h3>Rewards & Offers</h3>
                <p>Get notified about offers, coupons & loyalty rewards. Save more on every visit.</p>
            </div>
            <div className="feature-card">
                <div className="feature-icon"><i className="fa-solid fa-user-check"></i></div>
                <h3>Salon Owner Dashboard</h3>
                <p>Salon owners can manage slots, staff & income through our comprehensive business dashboard.</p>
            </div>
        </div>
      </section>

      <section className="app-preview" id="screenshots">
        <div className="preview-content">
            <h2>App Preview</h2>
            <p>Take a closer look at the Relax Mode app experience.</p>
            <div className="preview-grid">
                <img src="src\assets\images\downloadapp\3.png" alt="App Preview" className="preview-image" />
                <img src="src\assets\images\downloadapp\10.png" alt="App Preview" className="preview-image" />
                <img src="src\assets\images\downloadapp\2.png" alt="App Preview" className="preview-image" />
                <img src="src\assets\images\downloadapp\43.png" alt="App Preview" className="preview-image" />
            </div>
        </div>
      </section>

      <section className="working-section" id="how-it-works">
        <div className="working-content">
            <h2>How does This App Work?</h2>
            <div className="steps">
                <div className="step">
                    <div className="step-number">1</div>
                    <h3>Make A Profile</h3>
                    <p>Create your account with basic details. Set your preferences and location to get personalized salon recommendations.</p>
                </div>
                <div className="step">
                    <div className="step-number">2</div>
                    <h3>Download It For Free</h3>
                    <p>Get the app from Google Play Store completely free. No hidden charges, no subscription fees to start using.</p>
                </div>
                <div className="step">
                    <div className="step-number">3</div>
                    <h3>Enjoy This App</h3>
                    <p>Start booking appointments, discover new salons, and enjoy stress-free beauty experiences at your convenience.</p>
                </div>
            </div>
        </div>
      </section>

      <section className="download-section" id="download">
        <div className="download-content">
            <h2>Easy And Perfect Solution For Your Beauty Appointments</h2>
            <p>Join thousands of satisfied users who have transformed their salon booking experience. <br />Download now and discover the easiest way to book, manage, and enjoy your beauty treatments.</p>
            <div className="download-buttons">
                <div className="store-button android" onClick={redirectToGooglePlay}>
                    <div>
                        <div style={{fontSize: '0.8rem'}}>Download on</div>
                        <div style={{fontSize: '1.1rem', fontWeight: 'bold'}}>GOOGLE PLAY</div>
                    </div>
                </div>
                <div className="store-button ios" onClick={showComingSoon}>
                    <div>
                        <div style={{fontSize: '0.8rem'}}>Available on the</div>
                        <div style={{fontSize: '1.1rem', fontWeight: 'bold'}}>APP STORE</div>
                    </div>
                </div>
                <div className="store-button qr" onClick={showQRCode}>
                    <div>
                        <div style={{fontSize: '0.8rem'}}>📱 Scan QR Code</div>
                        <div style={{fontSize: '1.1rem', fontWeight: 'bold'}}>OPEN APP</div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {isModalOpen && (
        <div id="qrModal" className="modal">
            <div className="modal-content">
                <span className="close" onClick={closeQRModal}>&times;</span>
                <h3>Scan QR Code to Download</h3>
                <p>Point your phone's camera at the QR code below to download the Relax Mode app instantly.</p>
                <div className="qr-container">
                    <div className="qr-placeholder">
                        <div style={{textAlign: 'center'}}>
                            <div style={{fontSize: '3rem', marginBottom: '10px'}}>📱</div>
                            <div>QR Code</div>
                            <div style={{fontSize: '0.8rem', marginTop: '5px'}}>Scanner Ready</div>
                        </div>
                    </div>
                </div>
                <p style={{fontSize: '0.9rem', color: '#999'}}>
                    Open your phone's camera app and point it at the QR code. 
                    A notification will appear to open the app download link.
                </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default Download;