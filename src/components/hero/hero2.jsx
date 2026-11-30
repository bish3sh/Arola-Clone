import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
// import heroVideo from '../assets/arola-story.mp4';

gsap.registerPlugin(ScrollTrigger);

const STORY_SENTENCES = [
  'In the high silence of the Himalayas, where earth rises above the clouds and time moves slowly, Arola begins.',
  'Before cities.',
  'Before industry.',
  'Before compromise.',
  'High in Nepal, near the presence of Mount Everest, snow rests for years in air that is thin, clean, and untouched.',
  'When it melts, gravity carries it through layers of ancient Himalayan rock, a natural filtration process shaped over millions of years.',
  'By the time it reaches the spring, it has been refined by altitude, mineralized by stone, and protected by isolation.',
  'We do not create this purity.',
  'We preserve it.',
  'Arola stands for elevation, not only in geography, but in standard.',
];

export default function Hero2() {
  const sectionRef = useRef(null);
  const sentenceRefs = useRef([]);

  useGSAP(
    () => {
      gsap.set(sentenceRefs.current, {
        color: '#64748b',
      });

      gsap.to(sentenceRefs.current, {
        color: '#ffffff',
        duration: 0.35,
        stagger: 0.18,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 55%',
          scrub: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="grid min-h-[calc(100vh-5rem)] w-full grid-cols-1 md:grid-cols-2"
    >
      {/* Left Side: Video */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-900 md:h-auto">
        <video
          src="/videos/woman-drinking-3.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right Side: Dark Navy Panel with Serial GSAP Text Color Highlight */}
      <div className="flex w-full flex-col justify-center bg-[#0a1d56] px-8 py-12 sm:px-14 lg:px-20">
        <h2 className="mb-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Why Arola?
        </h2>

        <p className="max-w-xl text-sm leading-relaxed sm:text-base sm:leading-7">
          {STORY_SENTENCES.map((sentence, index) => (
            <span
              key={sentence}
              ref={(el) => {
                sentenceRefs.current[index] = el;
              }}
              className="mr-1.5 inline"
            >
              {sentence}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}