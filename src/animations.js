import gsapCore from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export const initLenis = () => {
  document.documentElement.style.overflowX = "hidden";
  document.body.style.overflowX = "hidden";

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // More performant custom easing
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.5, // Better native feel on mobile
    infinite: false,
    syncTouch: true,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsapCore.ticker.add((time) => lenis.raf(time * 1000));
  gsapCore.ticker.lagSmoothing(500, 33);

  window.lenis = lenis;

  return lenis;
  let bar = document.getElementById("scroll-progress");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "scroll-progress";
    bar.style.cssText =
      "position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#8733E8,#c266ff);z-index:9999;pointer-events:none;transform-origin:left;box-shadow:0 0 10px #8733E8;";
    document.body.appendChild(bar);
  }
  lenis.on("scroll", ({ progress }) => {
    bar.style.width = progress * 100 + "%";
  });

  return lenis;
};

export const initAnimations = (lenis) => {
  const gsap = gsapCore;

  // Optimize ScrollTrigger for mobile
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Attempt to normalize scroll to prevent address bar resize jank on mobile
  if (ScrollTrigger.isTouch === 1) {
    ScrollTrigger.normalizeScroll(true);
  }

  function disableStack() {
    return window.innerHeight < 500;
  }
  function isMobile() {
    return window.innerWidth <= 1024;
  }

  const logoWrapper = document.querySelector(".logo-wrapper");
  const introSection = document.querySelector(".intro");
  const heroSection = document.querySelector(".hero-section");

  const floatsUp = document.querySelectorAll(".intro-float[data-dir='up']");
  const floatsDown = document.querySelectorAll(".intro-float[data-dir='down']");
  const allFloats = document.querySelectorAll(".intro-float ,.scroll-down");

  const heroNavbar = document.querySelector(".navbar");
  const heroPill = heroSection?.querySelector(".tag-pill");
  const heroH1 = heroSection?.querySelector("h1");
  const heroP = heroSection?.querySelector(".hero-content p");
  const heroFloats = heroSection?.querySelectorAll(".float");
  const servicesTitle = document.querySelector(".services-title");

  function lockServicesTitle() {
    if (!servicesTitle) return;
    gsap.killTweensOf(servicesTitle);
    gsap.set(servicesTitle, { clearProps: "transform,opacity,visibility,y,x" });
  }

  let _pvX = 0,
    _pvY = 0,
    _lW = 0,
    _lH = 0;
  function measureLogo() {
    if (!logoWrapper) return;
    const r = logoWrapper.getBoundingClientRect();
    _lW = r.width;
    _lH = r.height;
    _pvX = window.innerWidth / 2;
    _pvY = window.innerHeight / 2 - _lH * 0.15;
  }

  function aGapClip(s) {
    const apexRY = -0.22 * _lH;
    const baseRY = 0.13 * _lH;
    const baseRX = 0.21 * _lW;
    const ax = _pvX,
      ay = _pvY + apexRY * s;
    const rx = _pvX + baseRX * s,
      ry = _pvY + baseRY * s;
    const lx = _pvX - baseRX * s;
    return `polygon(${ax.toFixed(1)}px ${ay.toFixed(1)}px, ${rx.toFixed(1)}px ${ry.toFixed(1)}px, ${lx.toFixed(1)}px ${ry.toFixed(1)}px)`;
  }

  // ─── helpers for the new SVG-mask intro ────────────────────────────────────
  // Logo canvas dimensions (must match the <image> width/height in Intro.jsx)
  const LOGO_W = 865;
  const LOGO_H = 513;
  // Updated for smaller triangle: M429.5 194L445.5 236H413.5
  // Triangle M429.5 152.5 L463.5 236 H398.5  →  bounding-box midpoint:
  const APEX_X = 431; // (398.5 + 463.5) / 2
  const APEX_Y = 194.25; // (152.5 + 236)   / 2

  function updateIntroPositions() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    // Position the canvas so the triangle's visual centre (APEX_X, APEX_Y)
    // lands exactly at screen centre on every viewport size.
    // This works because the scale transformOrigin is also APEX_X/APEX_Y,
    // so getMobileScale() never shifts the triangle off-centre.
    const startX = cx - APEX_X;
    const startY = cy - APEX_Y;

    const svgLogo = document.getElementById("logo-wrapper-svg");
    const maskEl = document.getElementById("mask-elements");

    if (svgLogo) gsap.set(svgLogo, { x: startX, y: startY });
    if (maskEl) gsap.set(maskEl, { x: startX, y: startY });
  }

  // On mobile the 865px canvas overflows — scale it down to fit 85vw
  function getMobileScale() {
    return Math.min(1, (window.innerWidth * 0.85) / LOGO_W);
  }

  function setIntroSVGOrigins() {
    const svgLogo = document.getElementById("logo-wrapper-svg");
    const triangle = document.getElementById("intro-triangle");
    // Transform origin = triangle apex so that scale() always pivots around
    // the apex, which is already at screen centre — keeping it centred on
    // every responsive breakpoint including mobile getMobileScale().
    if (svgLogo)
      gsap.set(svgLogo, { transformOrigin: `${APEX_X}px ${APEX_Y}px` });
    if (triangle) gsap.set(triangle, { transformOrigin: "50% 50%" });
  }
  // ────────────────────────────────────────────────────────────────────────────

  function setInitialState() {
    if (heroSection) {
      gsap.set(heroSection, { opacity: 1, zIndex: 1, clipPath: "none" });
    }
    gsap.set([heroPill, heroH1, heroP], { opacity: 1, y: 0 });
    gsap.set(heroFloats, { opacity: 1, y: 0, scale: 1 });

    const redShield = document.getElementById("red-shield");
    const introSvg = document.getElementById("intro-svg");
    const svgLogo = document.getElementById("logo-wrapper-svg");
    const triangle = document.getElementById("intro-triangle");
    if (redShield) gsap.set(redShield, { opacity: 1, visibility: "visible" });
    if (introSvg) gsap.set(introSvg, { opacity: 1, visibility: "visible" });

    // Position first, THEN set origins, THEN apply mobile scale
    // (scale must pivot around the triangle centre, not element origin)
    updateIntroPositions();
    setIntroSVGOrigins();
    const ms = getMobileScale();
    if (svgLogo) gsap.set(svgLogo, { scale: ms, force3D: true });
    if (triangle) gsap.set(triangle, { scale: ms });

    if (introSection) gsap.set(introSection, { opacity: 1 });
    if (heroNavbar) gsap.set(heroNavbar, { opacity: 0, pointerEvents: "none" });
    
    // Set footer ellipse to original size
    const footerEllipse = document.querySelector(".footer-ellipse");
    if (footerEllipse) gsap.set(footerEllipse, { scaleY: 1 });
    
    lockServicesTitle();
  }
  setInitialState();

  function initHeroPremiumFloat() {
    const floats = document.querySelectorAll(
      ".hero-section .float ,.founder-gamepad,.founder-car,.intro-float",
    );

    if (!floats.length) return;

    let t = 0;

    const animate = () => {
      t += 0.02;

      floats.forEach((el, i) => {
        const yRange = window.innerWidth < 768 ? 8 : 18;
        const rotRange = i % 2 === 0 ? 6 : -6;
        const phase = i * 0.6;

        const y = Math.sin(t + phase) * yRange;
        const rot = Math.cos(t + phase) * rotRange;
        const scale = 1 + Math.sin(t + phase) * 0.03;

        el.style.transform = `translate3d(0, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
      });

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }

  initHeroPremiumFloat();
  function initNewsletterShake() {
    const section = document.querySelector(".newsletter-container");
    if (!section) return;

    section.addEventListener("mouseenter", () => {
      gsap.fromTo(
        section,
        { x: 0, rotation: 0 },
        {
          keyframes: [
            { x: -6, rotation: -1.5, duration: 0.05 },
            { x: 6, rotation: 1.5, duration: 0.05 },
            { x: -4, rotation: -1, duration: 0.05 },
            { x: 4, rotation: 1, duration: 0.05 },
            { x: 0, rotation: 0, duration: 0.08 },
          ],
          ease: "power2.out",
        },
      );
    });
  }

  initNewsletterShake();
  let introST;

  function createIntro() {
    if (introST) {
      introST.kill();
      introST = null;
    }
    if (heroNavbar) gsap.set(heroNavbar, { opacity: 0, pointerEvents: "none" });

    const introEl = document.querySelector(".intro");
    const redShield = document.getElementById("red-shield");
    const introSvg = document.getElementById("intro-svg");
    const svgLogo = document.getElementById("logo-wrapper-svg");
    const triangle = document.getElementById("intro-triangle");
    const scrollDown = introEl ? introEl.querySelector(".scroll-down") : null;

    if (!introEl || !redShield || !introSvg || !svgLogo || !triangle) return;

    updateIntroPositions();
    setIntroSVGOrigins();

    const onResize = () => updateIntroPositions();
    window.addEventListener("resize", onResize);

    const scrollDist = window.innerHeight * 2;
   const HERO_REVEAL_FRAC = 0.12;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: introEl,
        start: "top top",
        end: `+=${scrollDist}`,
        scrub: 0.5,
        pin: true,
        anticipatePin: 1,

        onLeave: () => {
          gsap.set([introSvg, redShield], { opacity: 0, visibility: "hidden" });
          if (scrollDown) gsap.set(scrollDown, { display: "none", opacity: 0 });
          if (heroSection)
            gsap.set(heroSection, { opacity: 1, zIndex: 1, clipPath: "none" });
          if (heroNavbar)
            gsap.set(heroNavbar, { opacity: 1, pointerEvents: "auto" });
          window.removeEventListener("resize", onResize);
        },

        onEnterBack: () => {
          updateIntroPositions();
          setIntroSVGOrigins();
          const ms = getMobileScale();
          gsap.set(svgLogo, { scale: ms, force3D: true });
          gsap.set(triangle, { scale: ms });

          gsap.set(allFloats, {
            opacity: 1,
            y: 0,
            scale: 1,
            // filter: "blur(0px)",
          });

          gsap.set(redShield, { opacity: 1, visibility: "visible" });
          gsap.set(introSvg, { opacity: 1, visibility: "visible" });
          if (scrollDown) gsap.set(scrollDown, { display: "block", opacity: 1, y: 0 });
          if (heroSection)
            gsap.set(heroSection, { opacity: 1, zIndex: 1, clipPath: "none" });
          if (heroNavbar)
            gsap.set(heroNavbar, { opacity: 0, pointerEvents: "none" });
          window.addEventListener("resize", onResize);
        },
      },
    });

    introST = tl.scrollTrigger;

    tl.to(
      [triangle, svgLogo],
      {
        scale: 200,
        ease: "power2.inOut",
        duration: 1,
      },
      0,
    );
    tl.to(
      allFloats,
      {
        opacity: 0,
        y: -40,
        scale: 0.7,
        stagger: 0.01,
        ease: "power3.out",
        duration: 0.08,   // near-instant fade on both desktop and mobile
      },
      0,                  // start at the very beginning of scroll
    );

    // Fade out scroll-down arrow very early — before the hero is revealed
    if (scrollDown) {
      tl.to(
        scrollDown,
        { opacity: 0, y: 20, duration: 0.15, ease: "power2.out" },
        0.03,
      );
    }
tl.set(
  redShield,
  {
    opacity: 0,
    visibility: "hidden"
  },
  HERO_REVEAL_FRAC + 0.02
);

    if (heroNavbar) {
      tl.to(
        heroNavbar,
        {
          opacity: 1,
          pointerEvents: "auto",
          duration: 0.2,
          ease: "power2.out",
        },
        0.75,
      );
    }

    tl.set(introSvg, {
  opacity: 0,
  visibility: "hidden"
}, HERO_REVEAL_FRAC + 0.03);
  }
  createIntro();

  let serviceST;
  function createServices() {
    if (serviceST) {
      serviceST.kill();
      serviceST = null;
    }
    if (disableStack()) return;

    const scene = document.querySelector(".service-stack-scene");
    const cards = gsap.utils.toArray(".service-card");

    if (!scene || !cards.length) return;

    const reversed = [...cards].reverse();
    const peekY = [-30, 20, 40, 60];
    const peekScale = [1, 0.97, 0.94, 0.91];

    reversed.forEach((card, i) => {
      gsap.set(card, {
        y: peekY[i] || 0,
        scale: peekScale[i] || 1,
        zIndex: reversed.length - i,
      });
    });

    const scrollPerCard = window.innerHeight * 0.7;

    const TOTAL = reversed.length; // 6

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top 14%",
        end: `+=${(reversed.length - 1) * scrollPerCard}`,
        scrub: 1,
        pin: true,
        pinType: "transform",
        anticipatePin: 1,
        fastScrollEnd: true,
        // Drive the custom cursor counter from scroll progress
        // reversed[0]=card1 is on top at progress=0, so idx+1 gives correct 1→6
        onUpdate(self) {
          if (typeof window.__setServiceCard === "function") {
            const idx = Math.round(self.progress * (TOTAL - 1));
            window.__setServiceCard(idx + 1);
          }
        },
        onEnter() {
          if (typeof window.__setServiceCard   === "function") window.__setServiceCard(1);
          if (typeof window.__setServiceActive === "function") window.__setServiceActive(true);
        },
        onLeave() {
          if (typeof window.__setServiceActive === "function") window.__setServiceActive(false);
        },
        onEnterBack() {
          if (typeof window.__setServiceActive === "function") window.__setServiceActive(true);
        },
        onLeaveBack() {
          if (typeof window.__setServiceCard   === "function") window.__setServiceCard(1);
          if (typeof window.__setServiceActive === "function") window.__setServiceActive(false);
        },
      },
    });

    serviceST = tl.scrollTrigger;

    for (let i = 0; i < reversed.length - 1; i++) {
      const remaining = reversed.slice(i + 1);
      tl.to(
        reversed[i],
        {
          y: "-130%",
          opacity: 0,
          rotation: gsap.utils.random(-4, 4),
          scale: 0.92,
          ease: "power3.inOut",
          duration: 1,
        },
        i,
      );
      remaining.forEach((card, j) => {
        tl.to(
          card,
          {
            y: peekY[j] || 0,
            scale: peekScale[j] || 1,
            ease: "power4.out",
            duration: 1,
          },
          i,
        );
      });
    }

    const premiumCars = document.querySelectorAll(".premium-car");
    if (premiumCars.length > 0) {
      let carTime = 0;
      const mobile = isMobile();

      // Use requestAnimationFrame for infinite rotators instead of multiple heavy GSAP tweens
      const animateCars = () => {
        carTime += 0.015;
        premiumCars.forEach((el, i) => {
          const yOffset = mobile ? 6 : 12;
          const rotBase = i % 2 === 0 ? 4 : -4;
          const phase = i * 0.5;
          const currentY = Math.sin(carTime + phase) * yOffset;
          const currentRot = Math.cos(carTime + phase) * rotBase;

          el.style.transform = `translate3d(0, ${currentY}px, 0) rotate(${currentRot}deg)`;
        });

        // Only continue animating if they are in viewport/active, otherwise pause?
        // For simplicity we will let it run, but translation is much cheaper this way.
        requestAnimationFrame(animateCars);
      };

      // Kills existing GSAP tweens if they were running previously (on resize rebuilds)
      gsap.killTweensOf(premiumCars);
      requestAnimationFrame(animateCars);
    }
  }
  createServices();

  function initAbout() {
    const card = document.querySelector(".about-card");
    const textH = document.querySelector(".about-text h2");
    const textP = document.querySelector(".about-text p");
    const img = document.querySelector(".about-main-img");
    const glow1 = document.querySelector(".about-services-glow");
    const glow2 = document.querySelector(".about-card-bg-glow");

    if (!card) return;

    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
      y: 80,
      scale: 0.95,
      opacity: 0,
      duration: 1.6,
      ease: "power4.out",
      onComplete: lockServicesTitle,
      onReverseComplete: lockServicesTitle,
    });

    if (textH && textP) {
      gsap.from([textH, textP], {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 40,
        opacity: 0,
        duration: 1.6,
        stagger: 0.08,
        ease: "power4.out",
        delay: 0.2,
        onComplete: lockServicesTitle,
        onReverseComplete: lockServicesTitle,
      });
    }

    if (img) {
      gsap.fromTo(
        img,
        { y: 80, rotation: -15, scale: 0.85 },
        {
          y: -80,
          rotation: 5,
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }

    if (glow1) {
      gsap.to(glow1, {
        rotation: 180,
        scale: 2.2,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }
    if (glow2) {
      gsap.to(glow2, {
        rotation: -180,
        scale: 2.2,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }
    setTimeout(lockServicesTitle, 300);
  }
  initAbout();

  function initPartners() {
    const title = document.querySelector(".partners-title");
    const cards = gsap.utils.toArray(
      ".partner-card1, .partner-card2, .partner-card3, .partner-card4, .partner-card5",
    );
    const imgs = document.querySelectorAll(".partner-main-img");
    const glows = document.querySelectorAll(".partner-glow");

    if (!cards.length) return;

    if (title) {
      gsap.from(title, {
        scrollTrigger: {
          trigger: title,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        scale: 0.95,
        opacity: 0,
        duration: 1.6,
        ease: "power4.out",
      });
    }

    const row2Cards = gsap.utils.toArray(
      ".row-2 .partner-card2, .row-2 .partner-card1",
    );
    const row3Cards = gsap.utils.toArray(
      ".row-3 .partner-card3, .row-3 .partner-card4, .row-3 .partner-card5",
    );

    [row2Cards, row3Cards].forEach((group, gi) => {
      if (group.length) {
        gsap.from(group, {
          scrollTrigger: {
            trigger: group[0],
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
          y: 90,
          opacity: 0,
          scale: 0.94,
          duration: 1.6,
          stagger: 0.08,
          ease: "power4.out",
          delay: gi * 0.1,
        });
      }
    });

    imgs.forEach((img, i) => {
      const card = img.closest("[class^='partner-card']");
      if (card) {
        const rotDir = i % 2 === 0 ? 15 : -15;
        gsap.fromTo(
          img,
          { y: 40, rotation: -rotDir, scale: 0.8 },
          {
            y: -40,
            rotation: rotDir,
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      }
    });

    glows.forEach((glow) => {
      const card = glow.closest("[class^='partner-card']");
      if (card) {
        gsap.to(glow, {
          rotation: 180,
          scale: 5.5,
          opacity: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }
    });

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -8;
        const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 8;
        gsap.to(card, {
          rotateX: rx,
          rotateY: ry,
          scale: 1.03,
          duration: 0.5,
          ease: "power4.out",
          transformPerspective: 800,
        });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.55,
          ease: "power4.out",
        });
      });
    });
  }
  initPartners();

  function initProjects() {
    const title = document.querySelector(".projects-title");
    const strip = document.querySelector(".logo-strip");

    if (title)
      gsap.from(title, {
        scrollTrigger: {
          trigger: title,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
        y: 55,
        opacity: 0,
        duration: 1.6,
        ease: "power4.out",
      });
    if (strip)
      gsap.from(strip, {
        scrollTrigger: {
          trigger: strip,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        duration: 1.6,
        ease: "power4.out",
      });
  }
  initProjects();

  function initPageStack() {
    const page2 = document.querySelector(".page-2-wrapper");
    const page3 = document.querySelector(".page-3-wrapper");
    const page4 = document.querySelector(".page-4-wrapper");

    if (!page2 || !page3) return;

    // Pin page2 while page3 scrolls over it
    ScrollTrigger.create({
      trigger: page2,
      start: "bottom bottom",
      end: () => "+=" + page3.offsetHeight,
      pin: true,
      pinSpacing: false,
      id: "pageStack",
    });

    // Pin page3 while page4 scrolls over it
    if (page4) {
      ScrollTrigger.create({
        trigger: page3,
        start: "bottom bottom",
        end: () => "+=" + page4.offsetHeight,
        pin: true,
        pinSpacing: false,
        id: "pageStack4",
      });
    }
  }
  initPageStack();

  function initWhy() {
    const whySection = document.querySelector(".why-rad");
    const newsletter = document.querySelector(".newsletter-section");

    if (whySection) {
      const whyCard = whySection.querySelector(".why-card");
      const whyImg = whySection.querySelector(".why-rad-main-img");
      const whyGlow = whySection.querySelector(".why-rad-glow");

      if (whyCard)
        gsap.from(whyCard, {
          scrollTrigger: {
            trigger: whyCard,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 60,
          scale: 0.95,
          opacity: 0,
          duration: 1.6,
          ease: "power4.out",
        });
      if (whyImg)
        gsap.fromTo(
          whyImg,
          { y: 60, rotation: 10, scale: 0.9 },
          {
            y: -60,
            rotation: -10,
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
              trigger: whyCard,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      if (whyGlow)
        gsap.to(whyGlow, {
          rotation: -180,
          scale: 4.5,
          x: 50,
          ease: "none",
          scrollTrigger: {
            trigger: whySection,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
    }

    if (newsletter) {
      const newsContainer = newsletter.querySelector(".newsletter-container");
      const radar = newsletter.querySelector(".newsletter-radar");

      if (newsContainer)
        gsap.from(newsContainer, {
          scrollTrigger: {
            trigger: newsletter,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 60,
          scale: 0.95,
          opacity: 0,
          duration: 1.6,
          ease: "power4.out",
        });
      if (radar && !isMobile()) {
        gsap.fromTo(
          radar,
          { y: 80, rotation: -15, scale: 0.85 },
          {
            y: -80,
            rotation: 15,
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: newsletter,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      }
    }
  }
  initWhy();

  function initContact() {
    if (isMobile()) return;
    const card = document.querySelector(".contact-card");
    const left = document.querySelector(".contact-left");
    const right = document.querySelector(".contact-right");
    const fields = document.querySelectorAll(".form-group");

    if (!card) return;

    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 88%",
        toggleActions: "play none none reverse",
      },
      y: 70,
      scale: 0.95,
      opacity: 0,
      duration: 1.6,
      ease: "power4.out",
    });
    if (left)
      gsap.from(left, {
        scrollTrigger: {
          trigger: card,
          start: "top 83%",
          toggleActions: "play none none reverse",
        },
        x: -40,
        opacity: 0,
        duration: 1.6,
        ease: "power4.out",
        delay: 0.15,
      });
    if (right)
      gsap.from(right, {
        scrollTrigger: {
          trigger: card,
          start: "top 83%",
          toggleActions: "play none none reverse",
        },
        x: 40,
        opacity: 0,
        duration: 1.6,
        ease: "power4.out",
        delay: 0.15,
      });
    if (fields.length)
      gsap.from(fields, {
        scrollTrigger: {
          trigger: right,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "power4.out",
        delay: 0.3,
      });
  }
  initContact();

  function initFooter() {
    const footer = document.querySelector(".rad-footer");
    const vector = document.querySelector(".footer-vector"); // This is the "RAD WORLDWIDE" text
    const ellipse = document.querySelector(".footer-ellipse"); // This is the curve
    const content = document.querySelector(".footer-links");
    const logo = document.querySelector(".footer-logo");
    const cols = document.querySelectorAll(".footer-col");
    const contactVector = document.querySelector(".contact-vector"); // sticky vector in WhyContact

    if (!footer || !vector) return;

    ScrollTrigger.create({
      trigger: footer,
      start: "top top",
      end: "bottom bottom",
      pin: ".footer-vector",
      pinSpacing: false,
    });

    // 1. Fade navbar out as soon as footer starts entering the viewport
    if (heroNavbar) {
      gsap.to(heroNavbar, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footer,
          start: "top bottom", // footer's top hits bottom of viewport
          end: "top 80%",      // completes fade quickly
          scrub: true,
          onLeaveBack: () => {
            gsap.to(heroNavbar, { opacity: 1, pointerEvents: "auto", duration: 0.3 });
          },
        },
      });
    }

    // Animate ellipse stretching upward from its original size
    // as the footer scrolls up into view
    if (ellipse) {
      // Set initial state to original size
      gsap.set(ellipse, { scaleY: 1 });
      
      // Animate from original to stretched
      gsap.to(ellipse, {
        scaleY: 2,  // Stretch to 2x the original height
        ease: "none",
        scrollTrigger: {
          trigger: footer,
          start: "top bottom",   // footer's top hits bottom of viewport
          end: "top top",        // footer's top reaches the very top
          scrub: 0.6,
        },
      });
    }

    // Fade contact-vector out very late — only after the ellipse has fully
    // covered the viewport, preventing any visible pop/snap
    if (contactVector) {
      gsap.to(contactVector, {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: footer,
          start: "top 20%",   // ellipse has fully covered screen by this point
          end: "top top",     // complete fade right as footer reaches top
          scrub: true,
        },
      });
    }

    // Logo animation
    if (logo) {
      gsap.from(logo, {
        scrollTrigger: {
          trigger: footer,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: -40,
        opacity: 0,
        duration: 1.6,
        ease: "back.out(1.7)",
        delay: 0.2,
      });
    }

    // Links/Columns animation
    if (cols.length) {
      gsap.from(cols, {
        scrollTrigger: {
          trigger: footer,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        y: 35,
        opacity: 0,
        stagger: 0.08,
        duration: 1.6,
        ease: "power4.out",
        delay: 0.4,
      });
    }
  }
  initFooter();

  let resizeTimer;
  let lastW = window.innerWidth;
  let lastH = window.innerHeight;

  function rebuild() {
    ScrollTrigger.getAll().forEach((st) => st.kill());
    setInitialState();
    createIntro();
    createServices();
    initAbout();
    initPartners();
    initProjects();
    initPageStack();
    initWhy();
    initContact();
    initFooter();
    lockServicesTitle();
    ScrollTrigger.refresh(true);
  }

  function scheduleRebuild() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const w = window.innerWidth,
        h = window.innerHeight;
      if (Math.abs(w - lastW) > 30 || Math.abs(h - lastH) > 120) {
        lastW = w;
        lastH = h;
        rebuild();
      }
    }, 250);
  }

  window.addEventListener("resize", scheduleRebuild);
  window.addEventListener("orientationchange", scheduleRebuild);
};