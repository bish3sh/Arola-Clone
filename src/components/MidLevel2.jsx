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

// 5 bushes: the middle one uses a different image, is bigger and sits on top
// 5 bushes: center bush grounded to the bottom edge so it doesn't float
const bushes = [
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%]' },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%] -scale-x-100' },
  {
    src: '/images/home/negazirana-bush-bottom.webp',
    cls: 'w-[30%] -mx-[3%] translate-y-2 z-10',
  },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%] -scale-x-100' },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%]' },
];

const MidLevel = () => {
  const wrapperRef = useRef(null);
  const cloudBackRef = useRef(null);
  const cloudFrontRef = useRef(null);
  const nextLayerRef = useRef(null);
  const hiddenLayerRef = useRef(null);

  useGSAP(
    () => {
      // Hidden section starts invisible
      gsap.set(hiddenLayerRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: '+=400%',
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Phase 1: clouds lift away (white gradient stays)
      tl.to(
        cloudBackRef.current,
        {
          yPercent: -70,
          xPercent: -8,
          opacity: 0,
          ease: 'none',
          duration: 1,
        },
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

      // Phase 3: bushes cover the whole page -> hidden section becomes visible
      tl.to(
        hiddenLayerRef.current,
        { opacity: 1, ease: 'none', duration: 0.05 },
        2.2
      );

      // Phase 4: bushes slide back down, revealing the hidden section
      tl.to(
        nextLayerRef.current,
        { yPercent: 100, ease: 'none', duration: 1.2 },
        2.6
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

      {/* Layer 2: Hidden section (opacity 0 until bushes cover the page) */}
      <section
        ref={hiddenLayerRef}
        className="absolute inset-0 z-30 h-full w-full opacity-0"
      >
        <img
          src="/images/home/bottle-bg.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-contain object-center bg-white"
        />

        {/* Trees left and right */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between">
          <div className="relative h-full w-1/2">
            <img
              src="/images/home/banner-tree-left.webp"
              alt=""
              className="h-full w-full object-cover object-left brightness-95"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/95 to-transparent" />
          </div>

          <div className="relative h-full w-1/2">
            <img
              src="/images/home/banner-tree-right.webp"
              alt=""
              className="h-full w-full object-cover object-right brightness-95"
            />
          </div>
        </div>

        {/* Centered AROLA Logo inside the bottle cutout */}
        <div className="pointer-events-none absolute inset-0 z-5 flex items-center justify-center pb-58">
          <img
            src="/lightLogo.png"
            alt="Arola"
            className="h-auto w-20 translate-x-2.5 sm:w-24 md:w-24 object-contain"
          />
        </div>

        {/* Bottom bush row: overlapping, full width, different image in the center */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[-3%] z-10 flex items-end justify-center">
          {bushes.map((bush, i) => (
            <img
              key={i}
              src={bush.src}
              alt=""
              className={`block h-auto shrink-0 object-bottom ${bush.cls}`}
            />
          ))}
        </div>
      </section>

      {/* Layer 3: Bushes image sliding up, then back down */}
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