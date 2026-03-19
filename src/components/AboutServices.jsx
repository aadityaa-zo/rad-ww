import React, { useState, useEffect } from "react";

const TOTAL_CARDS = 6;

const AboutServices = () => {
  /* GSAP animations.js drives this via ScrollTrigger onUpdate */
  const [activeCard, setActive] = useState(1);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    window.__setServiceCard   = (n) => setActive(Math.max(1, Math.min(TOTAL_CARDS, n)));
    window.__setServiceActive = (v) => setIsActive(Boolean(v));
    return () => {
      delete window.__setServiceCard;
      delete window.__setServiceActive;
    };
  }, []);

  return (
    <section className="about-services">
      <div className="about-services-glow">
        <img src="/assets/webp/glow.webp" alt="" />
      </div>

      {/* ── About card ── */}
      <div className="about-card" id="about">
        <img src="/assets/webp/glow.webp" className="about-card-bg-glow" alt="" />
        <h2 className="about-title">ABOUT US</h2>
        <div className="about-text">
          <p>
            We're a new generation licensing and brand partnerships agency built
            for a world where culture moves fast and fandom drives value.
          </p>
          <br />
          <p>
            Our experience spans sports marketing, entertainment licensing,
            retail innovation, and digital culture. We work across India, the
            UK, GCC, and Southeast Asia, helping global IPs localise smartly and
            local IPs go global.
          </p>
          <br />
          <p>
            We speak the language of both brands and fans. We know that IP today
            isn't just about protection, it's about participation.
          </p>
          <br />
          <p>
            From sports rights holders and anime studios to creators and
            lifestyle brands, we work with partners who want to build meaning,
            not just merch.{" "}
          </p>
        </div>
        <div className="about-image">
          <img src="/assets/aboutus-img.svg" className="about-main-img" alt="About" />
        </div>
      </div>

      {/* ── Founder section ── */}
      <div className="founder-section">
        <img src="/assets/gamepad.svg" className="founder-gamepad" alt="gamepad" />
        <img src="/assets/cap.svg" className="founder-car" alt="cap" />
        <div className="founder-card">
          <div className="left">
            <div className="orbit-container">
              <img src="/assets/founder-glow.png" className="founder-glow" alt="" />
              <div className="orbit-ring ring1"></div>
              <div className="orbit-ring ring2"></div>
              <div className="orbit-ring ring3"></div>
              <img src="/assets/webp/cap.webp"     className="orbit orbit7" alt="" />
              <img src="/assets/webp/gamepad.webp" className="orbit orbit6" alt="" />
              <img src="/assets/webp/shirt.webp"   className="orbit orbit5" alt="" />
              <img src="/assets/webp/music.webp"   className="orbit orbit4" alt="" />
              <img src="/assets/webp/shoe.webp"    className="orbit orbit3" alt="" />
              <img src="/assets/car.png"     className="orbit orbit2" alt="" />
              <img src="/assets/gamepad.png" className="orbit orbit1" alt="" />
              <img src="/assets/founder.png" className="founder-photo" alt="Nilesh Deshmukh" />
              <div className="founder-name">
                <h3>NILESH DESHMUKH</h3>
                <p>FOUNDER, RAD WORLDWIDE</p>
              </div>
            </div>
          </div>

          <div className="right">
            <div className="founder-title">
              <h2>MEET THE FOUNDER</h2>
            </div>
            <div className="founder-text">
              <p>
                Hi, I'm Nilesh — a fan economy strategist.
                <br /><br />
                I work at the intersection of fandom, licensing, market
                expansion, and culture, helping sports teams, leagues, and
                entertainment IP owners turn fan passion into structured
                commercial opportunities.
                <br /><br />
                From market entry strategies to licensing programs and consumer
                product ecosystems, my focus is on helping global properties
                grow in emerging fan markets like India while building deeper,
                more valuable relationships with fans.
                <br /><br />
                Translating fan culture into a scalable business is still a
                relatively unexplored space in sports.
                <br /><br />
                That's the work I do through RAD Worldwide.
              </p>
            </div>

            {/* Combined pill CTA */}
            <div className="founder-combined-pill">
              <div className="pill-icons-group">
                <a
                  href="https://licensingradar.beehiiv.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-icon-circle pill-icon-circle--mail"
                  aria-label="Read the Newsletter"
                >
                  <img src="/assets/mail (1).png" alt="Newsletter" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nileshdeshmukh14/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-icon-circle"
                  aria-label="LinkedIn Profile"
                >
                  <img src="/assets/linkedin.png" alt="LinkedIn" />
                </a>
              </div>
              <span className="pill-combined-label">CONNECT WITH ME</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Services ── */}
      <div id="services" className="service-stack-scene">
        <h2 className="services-title">SERVICES</h2>

        <div className="service-stack-inner">
          <div className="service-card premium-card" data-card="6">
            <img src="/assets/glow.png" className="premium-glow-left" alt="" />
            <img src="/assets/glow.png" className="premium-glow-right" alt="" />
            <img src="/assets/grid.png" className="premium-grid" alt="" />
            <div className="service-content premium-content">
              <span className="premium-number">06</span>
              <h3>Program Management<br />& Execution Oversight</h3>
              <p>
                We manage complexity across regions, categories, and partners —
                ensuring strategies translate into consistent execution while
                keeping clients aligned and in control.
              </p>
            </div>
            <img src="/assets/gamepad.svg" className="premium-car" alt="gamepad" />
          </div>

          <div className="service-card premium-card" data-card="5">
            <img src="/assets/glow.png" className="premium-glow-left" alt="" />
            <img src="/assets/glow.png" className="premium-glow-right" alt="" />
            <img src="/assets/grid.png" className="premium-grid" alt="" />
            <div className="service-content premium-content">
              <span className="premium-number">05</span>
              <h3>Partnerships, Brand Sales<br />& Collaborations</h3>
              <p>
                We unlock growth through strategic partnerships — from
                creator-led licensing and co-branded products to limited-edition
                drops and cultural collaborations that expand reach and drive revenue.
              </p>
            </div>
            <img src="/assets/cap.svg" className="premium-car" alt="Cap" />
          </div>

          <div className="service-card premium-card" data-card="4">
            <img src="/assets/glow.png" className="premium-glow-left" alt="" />
            <img src="/assets/glow.png" className="premium-glow-right" alt="" />
            <img src="/assets/grid.png" className="premium-grid" alt="" />
            <div className="service-content premium-content">
              <span className="premium-number">04</span>
              <h3>Go-To-Market<br />& Omni-Channel Activation</h3>
              <p>
                We turn demand into revenue. From launch strategy to D2C,
                retail, and partner channels, we help clients activate, scale,
                and monetise across ecosystems with clarity and control.
              </p>
            </div>
            <img src="/assets/shirt.svg" className="premium-car" alt="shirt" />
          </div>

          <div className="service-card premium-card" data-card="3">
            <img src="/assets/glow.png" className="premium-glow-left" alt="" />
            <img src="/assets/glow.png" className="premium-glow-right" alt="" />
            <img src="/assets/grid.png" className="premium-grid" alt="" />
            <div className="service-content premium-content">
              <span className="premium-number">03</span>
              <h3>Brand, Content<br />& Creative Advisory</h3>
              <p>
                We shape brands and content systems that convert attention into
                demand. From positioning and storytelling to creative direction,
                we ensure every output strengthens IP value and monetisation.
              </p>
            </div>
            <img src="/assets/shoe.svg" className="premium-car" alt="shoes" />
          </div>

          <div className="service-card premium-card" data-card="2">
            <img src="/assets/glow.png" className="premium-glow-left" alt="" />
            <img src="/assets/glow.png" className="premium-glow-right" alt="" />
            <img src="/assets/grid.png" className="premium-grid" alt="" />
            <div className="service-content premium-content">
              <span className="premium-number">02</span>
              <h3>International Market Entry &<br />Expansion</h3>
              <p>
                We design territory-specific market entry models that balance
                speed, control, and long-term value — helping brands expand
                globally while staying culturally relevant.
              </p>
            </div>
            <img src="/assets/music.svg" className="premium-car" alt="Music" />
          </div>

          <div className="service-card premium-card" data-card="1">
            <img src="/assets/glow.png" className="premium-glow-left" alt="" />
            <img src="/assets/glow.png" className="premium-glow-right" alt="" />
            <img src="/assets/grid.png" className="premium-grid" alt="" />
            <div className="service-content premium-content">
              <span className="premium-number">01</span>
              <h3>Licensing Strategy<br />& Commercial Design</h3>
              <p>
                We build licensing strategies that scale. From IP positioning
                and category planning to territory strategy and deal structures,
                we align creative ambition with revenue goals — creating clear,
                decision-ready roadmaps for growth.
              </p>
            </div>
            <img src="/assets/car.svg" className="premium-car" alt="Car" />
          </div>

          {/* service-progress-badge commented out
          <div
            className={`service-progress-badge${isActive ? " is-active" : ""}`}
            aria-hidden="true"
          >
            <div className="spb-line" />
            <div className="spb-body">
              <span className="spb-count" key={activeCard}>
                {activeCard}/{TOTAL_CARDS}
              </span>
              <div className="spb-icon">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <circle cx="15" cy="15" r="13"
                    stroke="rgba(180,140,255,0.55)" strokeWidth="1.2" />
                  <rect x="11" y="7.5" width="8" height="11" rx="4"
                    stroke="white" strokeWidth="1.5" fill="none" />
                  <line x1="15" y1="11" x2="15" y2="14"
                    stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M12 22 L15 24.5 L18 22"
                    stroke="rgba(180,140,255,0.9)" strokeWidth="1.4"
                    strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
            </div>
          </div>
          */}
        </div>
      </div>
    </section>
  );
};

export default AboutServices;