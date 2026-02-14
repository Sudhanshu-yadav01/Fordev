import React, {useEffect, useRef} from "react";
import gsap from "gsap";
import ServicesHorizontal from "../components/ServicesHorizontal";
import Squares from "../components/Squares";

const Home = () => {
  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    // Create a context to manage all animations
    const ctx = gsap.context(() => {
      // ONE TIME entrance animation
      gsap.fromTo(
        btn,
        {opacity: 0, y: 80, scale: 0.8},
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power4.out",
          delay: 0.6,
        },
      );

      // Hover animation
      const hoverIn = () => {
        gsap.to(btn, {
          scale: 1.08,
          boxShadow: "0px 0px 35px #7c3aed",
          duration: 0.35,
          ease: "power3.out",
        });
      };

      const hoverOut = () => {
        gsap.to(btn, {
          scale: 1,
          boxShadow: "0px 0px 0px #000",
          duration: 0.35,
          ease: "power3.out",
        });
      };

      btn.addEventListener("mouseenter", hoverIn);
      btn.addEventListener("mouseleave", hoverOut);

      return () => {
        btn.removeEventListener("mouseenter", hoverIn);
        btn.removeEventListener("mouseleave", hoverOut);
      };
    });

    return () => {
      ctx.revert(); // Clean up all GSAP animations and event listeners
      gsap.killTweensOf(btn); // Kill any remaining tweens on this element
    };
  }, []);

  return (
    <>
      <section className="relative w-full h-[87vh] bg-black overflow-hidden flex flex-col items-center justify-center">
        {/* Squares Background */}
        <div className="absolute inset-0 z-0">
          <Squares
            speed={0.5}
            squareSize={40}
            direction="diagonal"
            borderColor="#271E37"
            hoverFillColor="#666666"
          />
        </div>

        {/* Content Above */}
        <div
          className="relative z-20 flex flex-col items-center justify-center 
                         text-center px-6 pointer-events-auto"
        >
          <div className="mb-6 flex flex-col items-start max-w-4xl">
            {/* First Line: FORDEV + ALMOST THE */}
            <div className="flex items-start gap-2 mb-2">
              <div className="relative inline-block">
                <div className="bg-purple-600 text-white px-6 py-3 rounded-lg font-black text-5xl sm:text-6xl md:text-7xl transform -rotate-4 relative z-10">
                  FORDEV.
                </div>
                {/* Asterisk at top right corner */}
                <div className="absolute -top-2 -right-4 bg-transparent text-white w-8 h-8 rounded-full flex items-center justify-center text-6xl font-bold z-20">
                  *
                </div>
              </div>
              <div className="text-5xl sm:text-6xl md:text-7xl font-black text-white self-start pt-3">
                 THE
              </div>
            </div>

            {/* Second Line: BEST TECH */}
            <div className="text-5xl sm:text-6xl md:text-7xl font-black text-white -mt-4 ml-4">
              BEST TECH
            </div>

            {/* Third Line: COMPANY */}
            <div className="text-5xl sm:text-6xl md:text-7xl font-black text-white ml-4">
              COMPANY
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-gray-300 text-base sm:text-lg leading-relaxed font-light">
            Building powerful digital experiences with modern technology,
            creative design, and performance-focused solutions.
          </p>

          <div
            ref={btnRef}
            className="mt-12 border border-violet-600 
                       px-8 py-3 rounded-full 
                       text-white font-semibold 
                       cursor-pointer
                       backdrop-blur-md
                       transition-all duration-300 hover:bg-violet-600/20"
          >
            Contact Us
          </div>
        </div>
      </section>

      {/* Services Horizontal Section */}
      <ServicesHorizontal />
    </>
  );
};

export default Home;
