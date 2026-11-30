import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero3() {
  const containerRef = useRef(null);
  const boxGroupRef = useRef(null);
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);
  const box3Ref = useRef(null);

  useGSAP(
    () => {
      // Set initial centered + closed cap position immediately before scroll
      gsap.set([box1Ref.current, box3Ref.current], {
        left: '50%',
        xPercent: -50,
        yPercent: 10,
        y: 4,
      });

      gsap.set(boxGroupRef.current, {
        y: 0,
        yPercent: 0,
        scale: 1,
        transformOrigin: 'center bottom',
      });

      const tl = gsap.timeline({
        defaults: {
          ease: 'power2.inOut',
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=160%',
          scrub: 0.6,
        },
      });

      // 1. Open immediately on first scroll: lift cap off neck & nudge bottle down
      tl.to(
        [box1Ref.current, box3Ref.current],
        {
          xPercent: -50,
          yPercent: -700,
          duration: 0.45,
        },
        0
      );

      tl.to(
        box2Ref.current,
        {
          yPercent: 4,
          duration: 0.95,
        },
        0
      );

      // 2. Slide caps back down onto the bottle neck (closed position)
      tl.to(
        [box1Ref.current, box3Ref.current],
        {
          xPercent: -50,
          yPercent: 10,
          duration: 0.55,
        },
        0.65
      );

      tl.to(
        box2Ref.current,
        {
          yPercent: 0,
          duration: 0.55,
        },
        0.65
      );

      // 3. Move the container up toward the circle center and scale up
      tl.to(
        boxGroupRef.current,
        {
          yPercent: -35,
          scale: 1.5,
          duration: 0.8,
        },
        1.35
      );

      // 4. Settle back down on continued scroll
      tl.to(
        boxGroupRef.current,
        {
          yPercent: 0,
          duration: 0.85,
        },
        2.3
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-10 flex items-end justify-center px-4 pb-2"
    >
      <div
        ref={boxGroupRef}
        className="flex flex-col items-center overflow-visible"
      >
        {/* Cap Assembly overlapped onto the bottle neck (-mb-5) */}
        <div className="relative -mb-5 h-10 w-20 shrink-0">
          {/* Lower Cap / Glow Layer (z-10) */}
          <div
            ref={box3Ref}
            className="absolute top-0 left-1/2 z-10 h-12 w-12 overflow-visible"
          >
            <img
              src="/images/bottle/cap_02.webp"
              alt="Lower Bottle Cap"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Upper Cap Layer (z-30) */}
          <div
            ref={box1Ref}
            className="absolute top-0 left-1/2 z-30 h-12 w-12 overflow-visible"
          >
            <img
              src="/images/bottle/cap_01.webp"
              alt="Upper Bottle Cap"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Bottle Body Image Container (z-20) */}
        <div
          ref={box2Ref}
          className="relative z-20 h-70 w-30 shrink-0 overflow-visible"
        >
          <img
            src="/images/bottle/Bottle_01.webp"
            alt="Arola Bottle"
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}