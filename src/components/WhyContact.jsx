import React, { useState, useRef } from "react";
import ReactDOM from "react-dom";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID  = "service_jri4agi";
const EMAILJS_TEMPLATE_ID = "template_lh87n9k";
const EMAILJS_PUBLIC_KEY  = "7DMUeylwRGSW44PH5";

const inputStyle = { minHeight: "3.2rem", padding: "0.75rem 1rem" };
const selectStyle = { minHeight: "3.2rem", padding: "0.75rem 1rem" };

/* ── Success Modal — rendered via portal into document.body so
   parent transforms/GSAP pins never break position:fixed ── */
const SuccessModal = ({ onClose }) => {
  const modal = (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-glow" />

        <div className="modal-check-wrap">
          <svg className="modal-check-svg" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle className="modal-check-circle" cx="26" cy="26" r="24" stroke="url(#cg)" strokeWidth="2" />
            <polyline className="modal-check-tick" points="14,27 22,35 38,18" stroke="white" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <defs>
              <linearGradient id="cg" x1="0" y1="0" x2="52" y2="52" gradientUnits="userSpaceOnUse">
                <stop stopColor="#a855f7" />
                <stop offset="1" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <h2 className="modal-title">MESSAGE SENT!</h2>
        <p className="modal-body">
          Thanks for reaching out.<br />We'll get back to you soon.
        </p>

        <button className="modal-close-btn" onClick={onClose}>
          <span className="btn-text">CLOSE</span>
          <span className="btn-shine" />
          <span className="btn-ring" />
        </button>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modal, document.body);
};

const WhyContact = () => {
  const formRef = useRef(null);
  const [status, setStatus]     = useState("idle");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setStatus("idle");
      formRef.current.reset();
      setShowModal(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <>
      {showModal && <SuccessModal onClose={() => setShowModal(false)} />}

      <section className="why-rad" id="why-rad">
        <div className="why-rad-glow"><img src="/assets/glow.png" alt="" /></div>
        <div className="why-card">
          <img src="/assets/glow.png" className="about-card-bg-glow" alt="" />
          <h2 className="why-title">WHY RAD WORLDWIDE</h2>
          <div className="why-rad-text">
            <p>We're fandom-led, not product-led. Everything starts with community and culture, not SKUs on a shelf. We build IP ecosystems where licensing, partnerships, content, merchandise, gaming, and experiences work as one connected engine.</p>
            <br />
            <p>RAD operates where modern fandom lives: sports, gaming, entertainment, and creators. We help brands scale globally while staying culturally authentic, respecting local fandoms rather than exporting generic templates.</p>
            <br />
            <p>Built for the next decade of IP, we go beyond traditional licensing. From creator-led brands to gaming integrations and experiential collaborations, we bring cultural fluency and a global network across the UK, India, MENA, SEA, and Japan.</p>
            <br />
            <p>RAD isn't just an agency. It's a bridge between brands, creators, and culture.</p>
          </div>
          <div className="why-rad-image">
            <img src="/assets/whyimg.svg" className="why-rad-main-img" alt="question mark" />
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <h2 className="newsletter-title">The Strategic Edge in Modern Licensing</h2>
            <p className="newsletter-desc">
              Licensing RADar delivers weekly insights on sports, creators entertainment, and IP – focused on what's changing, why it matters and how to act.
            </p>
            <a href="https://licensingradar.beehiiv.com/" target="_blank" rel="noopener noreferrer" className="newsletter-btn-main">
              READ THE NEWSLETTER
            </a>
          </div>
          <div className="newsletter-graphic">
            <img src="/assets/thumb_LR_Logo.gif" alt="Radar" className="newsletter-radar" />
          </div>
        </div>
      </section>

      <div className="contact-body" id="contact">
        <div className="container">
          <h1>CONTACT US</h1>
          <p className="subtitle">
            Whether you're a global brand expanding into new markets or a creator turning influence into IP. We will help you build what's next in licensing, culture, and fandom.
          </p>

          <form ref={formRef} onSubmit={handleSubmit}>
            <div className="row">
              <div className="field">
                <label>YOUR NAME</label>
                <input type="text" name="from_name" placeholder="ENTER YOUR NAME" required style={inputStyle} />
              </div>
              <div className="field">
                <label>EMAIL</label>
                <input type="email" name="from_email" placeholder="ENTER YOUR EMAIL" required style={inputStyle} />
              </div>
            </div>

            <div className="row-grp">
              <div className="field subject">
                <label>SUBJECT</label>
                <select name="subject" required style={selectStyle}>
                  <option value="">SELECT AN OPTION</option>
                  <option>General Inquiry</option>
                  <option>Project Collaboration</option>
                  <option>Support</option>
                </select>
              </div>
              <div className="field">
                <label>MESSAGE</label>
                <textarea
                  name="message"
                  placeholder="ENTER YOUR MESSAGE"
                  style={{ fontFamily: "'Instrument Sans', 'Helvetica Neue', Arial, sans-serif", minHeight: "9rem", padding: "0.75rem 1rem" }}
                  required
                />
              </div>
            </div>

            {status === "error" && (
              <p className="form-status form-status--error">✗ Something went wrong. Please try again.</p>
            )}

            <button type="submit" className="contact-btn" disabled={status === "sending"} style={{ opacity: status === "sending" ? 0.65 : 1 }}>
              <span className="btn-text">{status === "sending" ? "SENDING…" : "SEND MESSAGE"}</span>
              <span className="btn-shine" />
              <span className="btn-ring" />
            </button>
          </form>
        </div>
        <div className="contact-vector">
          <img src="/assets/vector.png" className="footer-vector" alt="RAD WORLDWIDE" />
        </div>
      </div>
    </>
  );
};

export default WhyContact;