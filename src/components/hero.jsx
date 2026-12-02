import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Hero1 from './hero/hero1';
import Hero2 from './hero/hero2';
import Hero3 from './hero/hero3';
import Hero4 from './hero/hero4';
import Draft1 from './hero/Draft1';


gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  return (
    <div>
        {/* <Draft1 /> */}
        <Hero1 />
        <Hero2 />
        <Hero3 />
        <Hero4 />
        
    </div>
  );
}