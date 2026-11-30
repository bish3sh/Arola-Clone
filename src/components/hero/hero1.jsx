import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero1() {
    const containerRef = useRef(null);
    const circleRef = useRef(null);
    const promptTextRef = useRef(null);
    const welcomeTextRef = useRef(null);

    useGSAP(
        () => {
            gsap.set(welcomeTextRef.current, {
                scale: 0.001,
                opacity: 0,
                transformOrigin: 'center center',
            },0.1);

            gsap.set(circleRef.current, {
                scale: 1,
                borderWidth: '1.5px',
                transformOrigin: 'center center',
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 10%',
                    end: '+=100%',
                    scrub: true,
                    pin: true,
                },
            });

            tl.to(
                promptTextRef.current,
                {
                    y: 35,
                    opacity: 0,
                    duration: 0.5,
                    ease: 'power2.in',
                },
                0
            );

            tl.to(
                welcomeTextRef.current,
                {
                    scale: 1,
                    opacity: 1,
                    duration: 1,
                    ease: 'power2.out',
                },
                0.15
            );

            tl.to(
                circleRef.current,
                {
                    scale: 1.4,
                    borderWidth: '7px',
                    duration: 1,
                    ease: 'power2.inOut',
                },
                0
            );
        },
        { scope: containerRef }
    );

    return (
        <section
            ref={containerRef}
            className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-white px-4 pb-24"
        >
            <div
                ref={circleRef}
                className="relative flex h-95 w-95 items-center justify-center rounded-full border-[#113388] bg-transparent sm:h-105 sm:w-105"
            >
                <p
                    ref={promptTextRef}
                    className="pointer-events-none -translate-y-10 select-none text-center text-xl font-bold uppercase tracking-wider text-[#113388] sm:-translate-y-12 sm:text-base"
                >
                    PLEASE,
                    <br />
                    SCROLL DOWN
                </p>

                <h1
                    ref={welcomeTextRef}
                    className="pointer-events-none absolute inset-0 flex select-none items-center justify-center px-6 text-center text-2xl font-bold uppercase tracking-widest text-[#113388] sm:text-3xl"
                >
                    WELCOME TO AROLA
                </h1>
            </div>
        </section>
    );
}