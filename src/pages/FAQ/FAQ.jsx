import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './FAQ.css';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item ${isOpen ? 'active' : ''}`}>
      <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        {question}
        <span className="faq-toggle">{isOpen ? '×' : '+'}</span>
      </button>
      {isOpen && (
        <div className="faq-answer show">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');

  const customerFaqs = [
    { q: 'How do I book an appointment?', a: 'Search for a salon, choose a service & time slot, and confirm with or without payment.' },
    { q: 'Can I cancel or reschedule my appointment?', a: 'Yes. You can do so easily in your dashboard up to 6 hours before the scheduled time.' },
    { q: 'Is online payment safe on Relax Mode?', a: '100%. All payments go through secure gateways and are encrypted.' },
    { q: 'What happens if a salon cancels my booking?', a: 'You will be notified immediately and given the option to reschedule or request a refund.' },
    { q: 'How will I know if my appointment is confirmed?', a: 'You\'ll get a confirmation via app, email, and WhatsApp with all the booking details.' },
  ];

  const salonFaqs = [
    { q: 'How do I register my salon on Relax Mode?', a: 'Go to the "Partner With Us" page, fill the form, and our team will assist with verification.' },
    { q: 'Can I edit or reject bookings?', a: 'Yes. From your dashboard, you can confirm, reject, or reschedule any appointment.' },
    { q: 'How will I receive payments?', a: 'You can track all payments (cash or online) and payouts from your dashboard.' },
    { q: 'Is there a listing fee?', a: 'Basic listings are free. Premium placements or promotional features are optional.' },
    { q: 'Can I add my staff and manage their schedules?', a: 'Absolutely. You can assign staff to services, mark availability, and manage shifts.' },
  ];

  const filteredCustomerFaqs = customerFaqs.filter(faq =>
    faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSalonFaqs = salonFaqs.filter(faq =>
    faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div
          className="container"
          style={{
            backgroundColor: "#000000",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "350px"
            
          }}
        >
          <div
            className="hero-content"
            style={{
              width: "100%",
              maxWidth: "700px",
              textAlign: "center",
              boxShadow: "none"
            }}
          >
            <h1 className="hero-title">Frequently Asked Questions</h1>
            <h2 className="hero-subtitle">Got Questions? We've Got You Covered.</h2>
            <p className="hero-description">
              We've answered the most common queries from both users and salon partners to make your experience smooth and stress-free.
            </p>
            <div className="search-container mt-4">
              <i className="fas fa-search search-icon"></i>
              <input
                type="text"
                className="search-box"
                placeholder="Search for a question..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container" style={{backgroundColor: "#000000"}}>
          {filteredCustomerFaqs.length > 0 && (
            <div className="faq-category">
              <div className="category-title"  >
                <div className="category-icon"><i className="fas fa-users"></i></div>
                For Customers
              </div>
              <p className="category-description">Everything you need to know about booking and using our services.</p>
              {filteredCustomerFaqs.map((faq, index) => (
                <FaqItem key={`customer-${index}`} question={faq.q} answer={faq.a} />
              ))}
            </div>
          )}

          {filteredSalonFaqs.length > 0 && (
            <div className="faq-category">
              <div className="category-title">
                <div className="category-icon"><i className="fas fa-store"></i></div>
                For Salon Owners
              </div>
              <p className="category-description">Everything you need to know about partnering with us and managing your salon.</p>
              {filteredSalonFaqs.map((faq, index) => (
                <FaqItem key={`salon-${index}`} question={faq.q} answer={faq.a} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container" style={{backgroundColor: "#000000"}}>
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h3 className="cta-title">Still have questions?</h3>
              <p className="cta-description">Can't find what you're looking for? Our support team is here to help you 24/7.</p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <NavLink to="/contact" className="btn-primary-custom">Contact Support</NavLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
