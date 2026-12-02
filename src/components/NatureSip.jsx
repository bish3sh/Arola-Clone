import React from 'react'

const NatureSip = () => {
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
            <section className="relative z-1 h-300 w-full overflow-hidden">
                {/* Bg image */}
                <img
                    src="/images/home/bush-bg.webp"
                    alt="Full screen showcase"
                    className="h-full w-full scale-110 bg-black object-cover object-center"
                />
                {/* top half */}
                <div className="absolute -top-18 left-[25%] w-160 h-160 z-2">
                    <img
                        src="/images/home/imuno-deblo.webp"
                        alt="full bark"
                        className="h-auto w-full object-contain"
                    />
                </div>
                <div className="absolute top-[8%] left-[36%] w-100 h-100 z-3">
                    <img
                        src="/images/product/nature-sip-bottle/nature-sip-bottle.webp"
                        alt="full bark"
                        className="h-auto w-full object-contain"
                    />
                </div>
                <div className="absolute top-[25%] left-[31%] w-141 h-141 z-4">
                    <img
                        src="/images/home/imuno-deblo-over.webp"
                        alt="half bark"
                        className="h-auto w-full object-contain"
                    />
                </div>  

                <div className="absolute top-0 left-[22%] w-75 h-75 z-2">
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
            </section>
        </div>
    )
}

export default NatureSip
