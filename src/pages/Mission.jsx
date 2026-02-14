import { useEffect, useRef } from "react";
import { Eye, Target, Leaf, Handshake, Globe, Lightbulb } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Mission() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const progressRef = useRef(null);
  const valuesRef = useRef([]);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // HEADING REVEAL
      gsap.fromTo(
        headingRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // PROGRESS BAR (0 → FULL)
      gsap.fromTo(
        progressRef.current,
        { width: "0%" },
        {
          width: "100%",
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // VALUES STAGGER
      gsap.fromTo(
        valuesRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      // VISION & MISSION CARD
      gsap.fromTo(
        cardRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-black py-28 px-6 sm:px-12"
    >

      {/* HEADING */}
      <div className="text-center mb-10">
        <h2
          ref={headingRef}
          className="text-4xl sm:text-4xl lg:text-5xl text-white font-bold leading-tight"
        >
          Our Identity, <br /> Vision and Values
        </h2>

        {/* Progress Bar Under Heading */}
        <div className="w-full max-w-md mx-auto mt-6 h-[4px] bg-white/10 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-purple-500 rounded-full"
            style={{ width: "0%" }}
          />
        </div>
      </div>

      {/* VALUES BAR */}
      <div className="max-w-5xl mx-auto bg-zinc-300 text-black rounded-3xl p-8 sm:p-10 shadow-lg mb-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">

          {[
            { icon: <Leaf size={28} />, text: "Innovation First" },
            { icon: <Handshake size={28} />, text: "Trust & Transparency" },
            { icon: <Globe size={28} />, text: "Precision & Performance" },
            { icon: <Lightbulb size={28} />, text: "Growth Through Technology" },
          ].map((item, index) => (
            <div
              key={index}
              ref={(el) => (valuesRef.current[index] = el)}
              className="flex flex-col items-center gap-3"
            >
              {item.icon}
              <p className="text-sm font-medium">{item.text}</p>
            </div>
          ))}

        </div>
      </div>

      {/* VISION & MISSION */}
      <div
        ref={cardRef}
        className="max-w-5xl mx-auto bg-zinc-300 rounded-3xl p-8 sm:p-12 shadow-md"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

          {/* Vision */}
          <div className="md:pr-10 md:border-r md:border-gray-300">
            <div className="flex items-center gap-3 mb-4 text-black">
             
              <h3 className="text-4xl font-semibold ">Vision</h3>
            </div>
            <p className="text-gray-700 leading-tight">
              To become a leading technology partner that transforms ideas into scalable digital ecosystems — blending design, engineering, and innovation to shape the future of businesses worldwide.
            </p>
          </div>

          {/* Mission */}
          <div className="md:pl-10">
            <div className="flex items-center gap-3 mb-4 text-black">
              
              <h3 className="text-4xl font-semibold">Mission</h3>
            </div>
            <p className="text-gray-700 leading-tight">
              To design and develop high-performance digital solutions — from immersive 3D web experiences to enterprise-grade software systems — that empower businesses to operate smarter, scale faster, and stand out in a digital-first world.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}