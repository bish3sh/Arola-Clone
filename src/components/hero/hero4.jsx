import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero4() {
  const sectionRef = useRef(null);
  const cloudRef = useRef(null);

  useGSAP(
    () => {
      gsap.set(cloudRef.current, {
        yPercent: 100,
      });

      gsap.to(cloudRef.current, {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80px',
          end: '+=1000',
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-20 h-[calc(100vh-5rem)] w-full overflow-hidden"
    >
      <img
        src="/images/home/mountain3.webp"
        alt="Arola Showcase"
        className="relative z-10 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 z-15 bg-linear-to-t from-white via-transparent via-30% to-transparent" />

      {/* Full-screen cloud layer scrolling up to completely cover the mountain */}
      <img
        ref={cloudRef}
        src="/images/home/cloud5.webp"
        alt="Arola Clouds"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover"
      />
    </section>
  );
}