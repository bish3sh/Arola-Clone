import React from 'react'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

const NatureSip = () => {

    const wrapperRef=useRef()
    const bottleRef=useRef()

    useGSAP(()=>{
        gsap.from(bottleRef.current,{
            yPercent:40,
            ease:'bounce.out',
            scrollTrigger:{
                trigger:wrapperRef.current,
                start:'top 70%',
                end:'bottom 30%',
                
            }
        })
    },{scope:wrapperRef})

    return (
        <div className="relative z-30 w-full overflow-x-clip">
            {/* Overlapping Bush Image: hangs above NatureSip onto PeakFlow */}
            <img
                src="/images/home/about2-text.webp"
                alt="Bush left"
                className="pointer-events-none absolute top-0 left-0 z-25 h-200 w-200 -translate-y-1/2 object-contain"
            />

            {/* 2. Center Bush: anchored to 50% of screen width, pulled back by half its own width */}
            <img
                src="/images/home/about2-text.webp"
                alt="Bush center"
                className="pointer-events-none absolute top-0 left-1/2 z-30 h-200 w-200 -translate-x-1/2 -translate-y-1/2 object-contain"
            />

            {/* 3. Right Bush: anchored directly to right edge */}
            <img
                src="/images/home/about2-text.webp"
                alt="Bush right"
                className="pointer-events-none absolute top-0 right-0 z-25 h-200 w-200 -translate-y-1/2 translate-x-1/5 object-contain "
            />

            <img
                src="/images/home/about3-text3.webp"
                alt="Hang right"
                className="pointer-events-none absolute top-0 right-0 z-25 h-150 w-150 -translate-y-1/4 translate-x-1/5 object-contain"
            />

            {/* Main Section keeps overflow-hidden so scale-110 stays clipped */}
            <section ref={wrapperRef} className="relative z-1 h-300 w-full overflow-hidden">
                {/* Bg image */}
                <img
                    src="/images/home/bush-bg.webp"
                    alt="Full screen showcase"
                    className="h-full w-full scale-110 bg-black object-cover object-center"
                />
                {/* top half */}
                <div className="absolute -top-18 left-[26%] w-160 h-160 z-2">
                    <img
                        src="/images/home/imuno-deblo.webp"
                        alt="full bark"
                        className="h-auto w-full object-contain"
                    />
                </div>
                <div ref={bottleRef} className="absolute top-[8%] left-[37%] w-100 h-100 z-3">
                    <img
                        src="/images/product/nature-sip-bottle/nature-sip-bottle.webp"
                        alt="bottle"
                        className="h-auto w-full object-contain"
                    />
                </div>
                <div className="absolute top-[25%] left-[32%] w-141 h-141 z-4">
                    <img
                        src="/images/home/imuno-deblo-over.webp"
                        alt="half bark"
                        className="h-auto w-full object-contain"
                    />
                </div>

                <div className="absolute top-0 left-[23%] w-75 h-75 z-2">
                    <img
                        src="/images/home/imuno-grana.webp"
                        alt="branch left"
                        className="h-auto w-full object-contain"
                    />
                </div>

                <div className="absolute top-0 right-[22%] w-70 h-70 z-2">
                    <img
                        src="/images/home/lijana.webp"
                        alt="branch right"
                        className="h-auto w-full object-contain"
                    />
                </div>

                {/* bottom bushes */}
                <div className="absolute top-[40%] -left-25 w-200 h-200 z-2">
                    <img
                        src="/images/home/about2-text.webp"
                        alt="low bush 1"
                        className="h-auto w-full object-contain"
                    />
                </div>

                <div className="absolute top-[40%] left-[15%] w-200 h-200 z-5">
                    <img
                        src="/images/home/about2-text.webp"
                        alt="low bush 2"
                        className="h-auto w-full object-contain"
                    />
                </div>

                <div className="absolute top-[40%] left-[35%] w-200 h-200 z-5">
                    <img
                        src="/images/home/about2-text.webp"
                        alt="low bush 3"
                        className="h-auto w-full object-contain"
                    />
                </div>

                <div className="absolute top-[40%] left-[55%] w-200 h-200 z-5">
                    <img
                        src="/images/home/about2-text.webp"
                        alt="low bush 4"
                        className="h-auto w-full object-contain"
                    />
                </div>

                <div className="absolute top-[30%] left-[75%] w-100 h-100 z-6">
                    <img
                        src="/images/home/about3-text3.webp"
                        alt="hanging branch"
                        className="h-auto w-full object-contain"
                    />
                </div>
                <h1
                    className="absolute top-[40%] left-[45%] w-full z-12 text-3xl font-bold text-white">
                    NATURE SIP
                </h1>

                {/* bottom text */}
                <footer className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-12 px-8 pb-8 text-white md:px-16 md:pb-12">

                    {/* Top Row: PRODUCTS (Left) & QUICK LINKS (Right) */}
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

                        {/* Left Column: Products */}
                        <div>
                            <h3 className="mb-4 text-sm font-bold tracking-wider uppercase">
                                Products
                            </h3>
                            <div className="grid grid-cols-3 gap-x-8 gap-y-2 text-xs font-medium tracking-wide uppercase sm:grid-cols-6">
                                <a href="#black-water" className="hover:opacity-75">Black<br />Water</a>
                                <a href="#white-water" className="hover:opacity-75">White<br />Water</a>
                                <a href="#blue-spring" className="hover:opacity-75">Blue<br />Spring</a>
                                <a href="#sparkling-water" className="hover:opacity-75">Sparkling<br />Water</a>
                                <a href="#peak-flow" className="hover:opacity-75">Peak<br />Flow</a>
                                <a href="#premium-glass" className="hover:opacity-75">Premium<br />Glass</a>
                            </div>
                        </div>

                        {/* Right Column: Quick Links */}
                        <div className="md:text-right">
                            <h3 className="mb-4 text-sm font-bold tracking-wider uppercase">
                                Quick Links
                            </h3>
                            <div className="flex flex-wrap gap-6 text-xs font-medium tracking-wide uppercase">
                                <a href="#home" className="hover:opacity-75">Home</a>
                                <a href="#our-story" className="hover:opacity-75">Our Story</a>
                                <a href="#products" className="hover:opacity-75">Products</a>
                                <a href="#contact" className="hover:opacity-75">Contact</a>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Row: Brand Logo (Left) & Credit (Right) */}
                    <div className="flex flex-col items-start justify-between gap-4 pt-4 text-xs sm:flex-row sm:items-center">

                        {/* Left: AROLA Logo + Copyright */}
                        <div className="flex items-center gap-4">
                            <img
                                src="/darkLogo.png"
                                alt="AROLA"
                                className="h-5 w-auto object-contain"
                            />
                            <span className="text-[11px] opacity-80">© 2026 AROLA.</span>
                        </div>

                        {/* Right: Design Credit */}
                        <div className="flex items-center gap-2 text-[11px] uppercase">
                            <span className="opacity-80">Design and Developed by</span>
                            <span className="text-sm font-bold tracking-tight lowercase">webX</span>
                        </div>

                    </div>

                </footer>
            </section>
        </div>
    )
}

export default NatureSip
