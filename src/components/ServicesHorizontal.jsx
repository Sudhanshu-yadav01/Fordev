import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import FrontendImg from "../assets/Frontend-img.png";
import BackendImg from "../assets/Backend-img.png";
import UiImg from "../assets/Ui-img.png";
import AutomationImg from "../assets/Automation-img.png";
import ThreeDImg from "../assets/3d-img.png";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Frontend Development",
    desc: "High-performance web apps with immersive UI systems.",
    image: FrontendImg,
  },
  {
    title: "Backend Architecture",
    desc: "Secure, scalable and cloud-ready systems for growth.",
    image: BackendImg,
  },
  {
    title: "UI / UX Design",
    desc: "Minimal, conversion-focused, visually aesthetic interfaces.",
    image: UiImg,
  },
  {
    title: "Business Automation",
    desc: "Billing, inventory, and workflow automation software.",
    image: AutomationImg,
  },
  {
    title: "3D Web Experiences",
    desc: "Interactive WebGL powered immersive brand experiences.",
    image: ThreeDImg,
  },
];

export default function ServicesHorizontal() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const progressRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // HEADING
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // PROGRESS BAR
      gsap.fromTo(
        progressRef.current,
        { width: "0%" },
        {
          width: "100%",
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // CARDS STAGGER
      gsap.fromTo(
        cardsRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-black py-28 w-full overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <h2
          ref={headingRef}
          className="text-center text-4xl sm:text-5xl md:text-6xl 
                     font-black text-white tracking-wide"
        >
          OUR <span className="text-violet-500">SERVICES</span>
        </h2>

        {/* PROGRESS BAR */}
        <div className="w-full max-w-md mx-auto mt-6 h-[4px] bg-white/10 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-violet-500 rounded-full"
            style={{ width: "0%" }}
          />
        </div>

        {/* CARDS */}
        <div className="mt-20 flex flex-col md:flex-row md:flex-wrap gap-10 justify-center">
          {services.map((service, index) => {
            const isDark = index % 2 === 0;

            return (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className={`relative w-full md:w-[520px] 
                           p-10 rounded-3xl overflow-hidden
                           ${
                             isDark
                               ? "bg-black border border-white/10 text-white"
                               : "bg-zinc-300 text-black"
                           }`}
              >
                {/* TEXT */}
                <h3 className="text-2xl font-semibold mb-4 relative z-10">
                  {service.title}
                </h3>

                <p
                  className={`relative w-60 z-10 ${
                    isDark ? "text-white/70" : "text-black/70"
                  }`}
                >
                  {service.desc}
                </p>

                {/* IMAGE */}
                <div className="absolute bottom-0 -rotate-8 right-0 w-40 h-40">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-contain"
                  />
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}