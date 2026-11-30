import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const featherMask = {
  WebkitMaskImage:
    'radial-gradient(ellipse at center, black 35%, transparent 72%)',
  maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 72%)',
};

const MidLevel = () => {
  const sectionRef = useRef(null);
  const fogRef = useRef(null);
  const cloudBackRef = useRef(null);
  const cloudFrontRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          scrub: 0.7,
        },
      });

      // Fog lifts away and thins out, revealing the waterfall
      tl.to(
        fogRef.current,{ 
          yPercent: -60, 
          opacity: 0, 
          ease: 'none', 
          duration: 1 },
        0
      );

      // Clouds drift up and fade
      tl.to(
        cloudBackRef.current,{ 
          yPercent: -200, 
          xPercent: -8, 
          opacity: 0, 
          ease: 'none', 
          duration: 1 },
        0
      );
      tl.to(
        cloudFrontRef.current,{ 
          yPercent: -200, 
          xPercent: 8, 
          opacity: 0, 
          ease: 'none', 
          duration: 1 },
        0
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-20 flex min-h-screen w-full flex-col justify-between overflow-hidden bg-white pt-10"
    >
      {/* Heading on clean white (no solid band) */}
      <div className="relative z-30 mx-auto max-w-4xl px-4 text-center">
        <h2 className="bg-linear-to-b from-[#113388] via-[#1b46a8] to-[#7fa2dc] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl">
          Experience Himalayan
          <br />
          water with Arola
        </h2>
      </div>

      {/* Video + fog */}
      <div className="relative -mt-6 w-full">
        <video
          src="/videos/waterfall-4.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="relative z-10 block h-auto w-full object-contain"
        />

        {/* Tall soft fog that blends the white page into the video */}
        <div
          ref={fogRef}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[70%] bg-linear-to-b from-white via-white/80 to-transparent"
        />

        {/* Left cloud */}
        <img
          ref={cloudBackRef}
          src="/images/home/cloud4.webp"
          alt=""
          style={featherMask}
          className="pointer-events-none absolute top-[5%] left-[-10%] z-20 h-auto w-[75%] scale-110 object-contain opacity-80 blur-6px"
        />

        {/* Right cloud */}
        <img
          ref={cloudFrontRef}
          src="/images/home/cloud6.webp"
          alt=""
          style={featherMask}
          className="pointer-events-none absolute top-[8%] right-[-10%] z-20 h-auto w-[75%] scale-110 object-contain opacity-75 blur-8px"
        />
      </div>
    </section>
  );
};

export default MidLevel;