import React from 'react';

const Intro = () => {
    // NOTE: The intro-hide-floats useEffect was removed.
    // GSAP in animations.js owns all float visibility via the scroll timeline
    // and onEnterBack reset. The old useEffect added 'intro-hide-floats' class
    // at scrollY > 50 which conflicted with GSAP on scroll-back, causing a
    // flash/glitch on responsive layouts.
    return (
        <section className="intro" id="intro-section">

            {/* Solid dark cover — hides hero initially */}
            <div id="red-shield" className="red-shield"></div>

            {/* Full-screen SVG mask — covers entire viewport.
                Centering is handled by GSAP's updateIntroPositions(). */}
            <svg
                id="intro-svg"
                className="intro-svg-wrapper"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
            >
                <defs>
                    <mask id="holeMask">
                        <rect width="100%" height="100%" fill="white" />
                        <g id="mask-elements">
                            {/*
                                Smaller triangle (~half original size):
                                  apex:         429.5, 194
                                  bottom-right: 445.5, 236
                                  bottom-left:  413.5, 236
                                APEX_X = (413.5+445.5)/2 = 429.5
                                APEX_Y = (194+236)/2     = 215
                            */}
                            <path
                                id="intro-triangle"
                                d="M429.5 152.5L463.5 236H398.5L429.5 152.5Z"
                                fill="black"
                            />
                        </g>
                    </mask>
                </defs>

                <g mask="url(#holeMask)">
                    <rect width="100%" height="100%" fill="#22082A" />
                    <g id="logo-wrapper-svg">
                        <image href="/assets/radlogo.webp" width="865" height="513" />
                    </g>
                </g>
            </svg>

             <img src="/assets/webp/shirt.webp" className="intro-float if-shirt" data-dir="up" alt="" />
            <img src="/assets/webp/gamepad.webp" className="intro-float if-gamepad" data-dir="up" alt="" />
            <img src="/assets/webp/cap.webp" className="intro-float if-cap" data-dir="up" alt="" />

            <img src="/assets/webp/car.webp" className="intro-float if-car" data-dir="down" alt="" />
            <img src="/assets/webp/music.webp" className="intro-float if-music" data-dir="down" alt="" />
            <img src="/assets/webp/shoe.webp" className="intro-float if-shoe" data-dir="down" alt="" />

               <img src="/assets/scrolldown.png" className="scroll-down " alt="" />
        </section>
    );
};

export default Intro;