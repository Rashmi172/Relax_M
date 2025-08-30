// src/pages/Terms/Terms.jsx
import { useEffect, useState } from "react";
import "./Terms.css";

// Reusable section wrapper
function TermsSection({ number, title, children }) {
  return (
    <div className="terms-section">
      <h2 className="section-title">
        {number}. {title}
      </h2>
      <div className="terms-content">{children}</div>
    </div>
  );
}

export default function Terms() {
  const [isBackToTopVisible, setIsBackToTopVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsBackToTopVisible(window.pageYOffset > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Banner */}
      <div className="banner">
        <div className="banner-content">
          <h1 className="animated-heading mt-5">Terms &amp; Conditions</h1>
          <p className="animated-subtitle">
            Please read these terms carefully before using our services
          </p>
        </div>
      </div>

      {/* Main */}
      <div className="container">
        {/* 1 */}
        <TermsSection number="1" title="Acceptance of Terms">
          <p>
            By accessing, downloading, installing, or using the Relax Mode mobile
            application, website, or related services (“Services”), you acknowledge
            that you have read, understood, and agree to be bound by these Terms &
            Conditions (“Terms”). These Terms, along with our Privacy Policy, form a
            legally binding agreement between you and Relax Mode.
          </p>
          <div className="highlight-box">
            <p>
              If you do not agree with any part of these Terms, you must not use the
              Services. We recommend reviewing these Terms periodically, as they may
              be updated without prior notice.
            </p>
          </div>
        </TermsSection>

        {/* 2 */}
        <TermsSection number="2" title="Eligibility & User Account">
          <p>To create an account and use Relax Mode&apos;s Services, you must:</p>
          <ul>
            <li>Be 18 years of age or older (or the legal age in your jurisdiction).</li>
            <li>Provide accurate, current, and complete registration details.</li>
            <li>Maintain the confidentiality of your login credentials.</li>
            <li>Accept full responsibility for all activities under your account.</li>
          </ul>
          <p>
            We reserve the right to suspend or terminate accounts that are incomplete,
            inaccurate, inactive, or found to be engaging in fraudulent, abusive, or
            illegal activity.
          </p>
        </TermsSection>

        {/* 3 */}
        <TermsSection number="3" title="User Obligations & Responsibilities">
          <p>You agree to:</p>
          <ul>
            <li>Use Relax Mode only for lawful and intended purposes.</li>
            <li>
              Avoid any harassment, abuse, or threatening behavior towards service
              providers or other users.
            </li>
            <li>Not disrupt, interfere with, or damage the platform&apos;s functionality.</li>
            <li>
              Not attempt to copy, reproduce, or exploit any part of the Service
              without written consent.
            </li>
            <li>
              Cooperate with service providers and ensure a safe, respectful
              environment during appointments.
            </li>
          </ul>
          <p>
            Any violation of these obligations may result in immediate suspension or
            termination of your account.
          </p>
        </TermsSection>

        {/* 4 */}
        <TermsSection number="4" title="Service Provider Guidelines">
          <p>All service providers (“SPs”) listed on Relax Mode must:</p>
          <ul>
            <li>Be trained, verified, and approved by Relax Mode.</li>
            <li>Maintain high standards of hygiene, safety, and professionalism.</li>
            <li>Arrive punctually, appropriately dressed, and equipped with necessary tools/products.</li>
            <li>Communicate respectfully with customers.</li>
            <li>
              Avoid cancellations except for emergencies and notify both the customer
              and Relax Mode in advance.
            </li>
          </ul>
          <p>Any SP found violating these guidelines may be permanently removed from the platform.</p>
        </TermsSection>

        {/* 5 */}
        <TermsSection number="5" title="Booking, Rescheduling & Cancellation Policy">
          <p><strong>For Customers:</strong></p>
          <ul>
            <li>Appointments may be booked via the mobile app or website.</li>
            <li>Cancellations or reschedules must be made at least 2 hours before the appointment.</li>
            <li>Late cancellations may result in a cancellation fee.</li>
          </ul>
          <p><strong>For Service Providers:</strong></p>
          <ul>
            <li>Cancellations must be communicated to both Relax Mode and the customer as early as possible.</li>
            <li>Frequent last-minute cancellations may result in penalties or suspension.</li>
          </ul>
        </TermsSection>

        {/* 6 */}
        <TermsSection number="6" title="Pricing, Payments & Refunds">
          <ul>
            <li>All prices are listed in INR and inclusive of applicable taxes.</li>
            <li>Payments may be made online through UPI, credit/debit cards, wallets, or other approved methods.</li>
            <li>Relax Mode reserves the right to modify prices without prior notice.</li>
            <li>Refunds will only be issued in cases where services are canceled by Relax Mode or the assigned SP.</li>
            <li>Refunds, if approved, will be processed within 7 working days.</li>
          </ul>
        </TermsSection>

        {/* 7 */}
        <TermsSection number="7" title="No-Show, Delays & Waiting Time">
          <ul>
            <li>Customers must be present at the appointment location at the scheduled time.</li>
            <li>SPs will wait for 15 minutes; after that, the service may be marked as a no-show with no refund.</li>
            <li>SPs arriving late due to traffic or unforeseen events must inform the customer immediately.</li>
          </ul>
        </TermsSection>

        {/* 8 */}
        <TermsSection number="8" title="Complaints & Dispute Resolution">
          <ul>
            <li>Complaints must be submitted within 24 hours of service completion via the app or email.</li>
            <li>
              Relax Mode will investigate complaints and may offer refunds, service
              reassignments, or other resolutions.
            </li>
            <li>Our decision will be final in case of disputes.</li>
          </ul>
        </TermsSection>

        {/* 9 */}
        <TermsSection number="9" title="Service Coverage Area">
          <ul>
            <li>Relax Mode operates in selected cities and service zones.</li>
            <li>Availability may vary by location, time slot, or service type.</li>
            <li>We reserve the right to decline services outside operational zones.</li>
          </ul>
        </TermsSection>

        {/* 10 */}
        <TermsSection number="10" title="User Content & Feedback">
          <ul>
            <li>Users may submit reviews, ratings, and feedback.</li>
            <li>
              By submitting content, you grant Relax Mode a non-exclusive, royalty-free
              license to use, display, and reproduce it.
            </li>
            <li>
              We may moderate or remove content that is false, misleading, defamatory,
              or inappropriate.
            </li>
          </ul>
        </TermsSection>

        {/* 11 */}
        <TermsSection number="11" title="Data Privacy & Security">
          <p>
            Your personal information will be handled in accordance with our Privacy
            Policy. Relax Mode employs security measures to protect your data but cannot
            guarantee 100% security of electronic transmissions.
          </p>
        </TermsSection>

        {/* 12 */}
        <TermsSection number="12" title="Intellectual Property Rights">
          <ul>
            <li>All app content, designs, trademarks, and logos are the property of Relax Mode.</li>
            <li>Unauthorized use, reproduction, or distribution of these materials is strictly prohibited.</li>
          </ul>
        </TermsSection>

        {/* 13 */}
        <TermsSection number="13" title="Promotions, Offers & Rewards">
          <ul>
            <li>Promotional campaigns may be time-limited and subject to specific conditions.</li>
            <li>Offers cannot be combined unless explicitly stated.</li>
            <li>Loyalty points have no cash value and cannot be transferred.</li>
          </ul>
        </TermsSection>

        {/* 14 */}
        <TermsSection number="14" title="Limitation of Liability">
          <p>To the maximum extent permitted by law:</p>
          <ul>
            <li>Relax Mode will not be liable for indirect, incidental, or consequential damages.</li>
            <li>Our total liability will not exceed the amount paid for the service in question.</li>
          </ul>
        </TermsSection>

        {/* 15 */}
        <TermsSection number="15" title="Indemnification">
          <p>
            You agree to indemnify and hold Relax Mode harmless from any claims, damages,
            or expenses resulting from your misuse of the Services or breach of these Terms.
          </p>
        </TermsSection>

        {/* 16 */}
        <TermsSection number="16" title="Termination & Suspension">
          <p>We may suspend or terminate accounts for:</p>
          <ul>
            <li>Violations of these Terms.</li>
            <li>Fraudulent or abusive behavior.</li>
            <li>Repeated cancellations or no-shows.</li>
            <li>Misuse of offers or discount programs.</li>
          </ul>
        </TermsSection>

        {/* 17 */}
        <TermsSection number="17" title="Force Majeure">
          <p>
            Relax Mode will not be liable for delays or service failures caused by events
            beyond our control, including natural disasters, strikes, internet outages, or
            pandemics.
          </p>
        </TermsSection>

        {/* 18 */}
        <TermsSection number="18" title="Special Situations & Safety Policies">
          <ul>
            <li>Fake bookings, misuse of offers, or abusive behavior will result in permanent bans.</li>
            <li>Services involving minors must be supervised by an adult.</li>
            <li>Customers with allergies must inform SPs in advance.</li>
            <li>Surveillance cameras must be disclosed to SPs prior to service.</li>
          </ul>
        </TermsSection>

        {/* 19 */}
        <TermsSection number="19" title="Governing Law & Jurisdiction">
          <p>These Terms will be governed by the laws of India, with exclusive jurisdiction in Nagpur, Maharashtra.</p>
        </TermsSection>

        {/* 20 */}
        <TermsSection number="20" title="Changes to Terms">
          <p>
            We may update these Terms at any time. Updates will be effective immediately
            upon posting in the app or on the website.
          </p>
        </TermsSection>

        {/* 21 */}
        <TermsSection number="21" title="Contact Us">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p className="text-white">
              <i className="fa-solid fa-envelope mt-0" /> {"  "}
              <a href="mailto:support@relaxmode.in" className="text-white">Email :   support@relaxmode.in</a>
            </p>
            <p className="text-white mt-3">
              <i className="fa-solid fa-phone " /> Customer Support : 96239 10069
            </p>
          </div>
        </TermsSection>
      </div>

      {/* Back to Top */}
      <a
        href="#"
        className={`back-to-top ${isBackToTopVisible ? "visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        ↑
      </a>
    </>
  );
}
