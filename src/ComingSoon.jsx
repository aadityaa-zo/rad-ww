const ComingSoon = () => {
  return (
    <section className="coming-soon-section">

      {/* Stars */}
      <div className="cs-stars"></div>

      {/* Logo */}
      <div className="cs-logo">
        <img src="/assets/favcon.png" alt="logo" />
      </div>

      {/* Content */}
      <div className="cs-content">
        <p className="cs-small">
          <span>READ OUR NEWSLETTER</span> <br /><span className="cs-small-btm"> TO STAY UPDATED</span>
        </p>
         <a
          href="https://licensingradar.beehiiv.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="cs-btn"
        >
          <span className="btn-text">READ NEWSLETTER</span>

        </a>
       
      </div>

      {/* Big Text */}
      <h1 className="cs-big-text">COMING SOON</h1>

      {/* Floating Objects */}
      <img src="/assets/cap.png" className="cs-cap" alt="cap" />
      <img src="/assets/shirt.png" className="cs-shirt" alt="shirt" />

    </section>
  );
};

export default ComingSoon;