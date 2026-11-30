import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const featherMask = {
  WebkitMaskImage:
    'radial-gradient(ellipse at center, black 35%, transparent 72%)',
  maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 72%)',
};

const MidLevel = () => {
  const wrapperRef = useRef(null);
  const cloudBackRef = useRef(null);
  const cloudFrontRef = useRef(null);
  const nextLayerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: '+=250%',
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Phase 1: clouds lift away (white gradient stays)
      tl.to(
        cloudBackRef.current, { 
            yPercent: -70, 
            xPercent: -8, 
            opacity: 0, 
            ease: 'none', 
            duration: 1 },
        0
      );
      tl.to(
        cloudFrontRef.current,
        { yPercent: -90, xPercent: 8, opacity: 0, ease: 'none', duration: 1 },
        0
      );

      // Phase 2: bushes image slides up over the video page
      tl.fromTo(
        nextLayerRef.current,
        { yPercent: 100 },
        { yPercent: 0, ease: 'none', duration: 1.2 },
        1
      );
    },
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      className="relative z-20 h-screen w-full overflow-hidden bg-white"
    >
      {/* Layer 1: Video page (stays in place) */}
      <section className="absolute inset-0 z-10 bg-white">
        {/* Video at natural size, anchored to the bottom, never cropped */}
        <video
          src="/videos/waterfall-4.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-x-0 bottom-0 z-10 block h-auto w-full"
        />

        {/* White gradient pinned to the top of the screen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[60%] bg-linear-to-b from-white via-white/80 to-transparent" />

        {/* Clouds */}
        <img
          ref={cloudBackRef}
          src="/images/home/cloud4.webp"
          alt=""
          style={featherMask}
          className="pointer-events-none absolute top-[20%] left-[-10%] z-20 h-auto w-[75%] scale-110 object-contain opacity-80 blur-[6px]"
        />
        <img
          ref={cloudFrontRef}
          src="/images/home/cloud6.webp"
          alt=""
          style={featherMask}
          className="pointer-events-none absolute top-[22%] right-[-10%] z-20 h-auto w-[75%] scale-110 object-contain opacity-75 blur-8px"
        />

        {/* Heading over the white gradient */}
        <div className="relative z-30 mx-auto max-w-4xl px-4 pt-10 text-center">
          <h2 className="bg-linear-to-b from-[#113388] via-[#1b46a8] to-[#7fa2dc] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl">
            Experience Himalayan
            <br />
            water with Arola
          </h2>
        </div>
      </section>

      {/* Layer 2: Bushes image sliding up from the bottom */}
      <section
        ref={nextLayerRef}
        className="absolute inset-x-0 bottom-0 z-40 w-full will-change-transform"
      >
        <img
          src="/images/home/bushes.webp"
          alt="Next section"
          className="block h-auto w-full"
        />
      </section>
    </div>
  );
};

export default MidLevel;