import React, { useState } from "react";
const LaunchControl = () => {
const [isLive, setIsLive] = useState(() => {
  const saved = localStorage.getItem("siteLive");
  return saved ? JSON.parse(saved) : false;
});

  const toggleSite = () => {
    const newState = !isLive;
    setIsLive(newState);
    localStorage.setItem("siteLive", JSON.stringify(newState));
  };

  return (
    <section className="launch-section">
      <div className="launch-content">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault(); // prevent page jump
            toggleSite();
          }}
          className="launch-btnx"
        >
          {isLive ? "Switch to Coming Soon" : "make rad live on earth"}
        </a>

        <p className="launch-small">
          by clicking <br />
          <span className="cs-small-btm">launch rad worldwide</span>
        </p>
      </div>
      <img src="/assets/car.svg" className="launch-car" alt="cap" />
      <img src="/assets/cap.svg" className="launch-cap" alt="cap" />
      <img src="/assets/shirt.svg" className="launch-shirt" alt="shirt" />
    </section>
  );
};

export default LaunchControl;
