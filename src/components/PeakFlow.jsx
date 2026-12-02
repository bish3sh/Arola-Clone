import React from 'react'

const PeakFlow = () => {
    return (

        
        <section className="relative w-full overflow-hidden z-5">
            
            <img
                src="/images/home/stream.webp"
                alt="Full screen showcase"
                className="h-auto w-full object-cover object-center bg-black scale-110"
            />

            <div className="absolute -top-10 left-0 w-280 h-280 z-6">
                <img
                    src="/images/home/stream-branch.webp"
                    alt="left branch"
                    className="h-auto w-full object-contain"
                />
            </div>
            <div className="absolute top-[5%] -left-80 w-200 h-200 z-7">
                <img
                    src="/images/home/banner-tree-left.webp"
                    alt="left tree bush"
                    className="h-auto w-full object-contain"
                />
            </div>

            <div className="absolute top-[2%] left-[75%] w-120 h-120 z-7">
                <img
                    src="/images/home/about3-text3.webp"
                    alt="right tree hanging"
                    className="h-auto w-full object-contain"
                />
            </div>

            <div className="absolute top-[28%] left-[75%] w-120 h-120 z-6">
                <img
                    src="/images/home/about3-text3.webp"
                    alt="right tree hanging 2"
                    className="h-auto w-full object-contain"
                />
            </div>

             <div className="absolute top-[75%] -left-80 w-200 h-200 z-7">
                <img
                    src="/images/home/trava.webp"
                    alt="left bush"
                    className="h-auto w-full object-contain"
                />
            </div>

            <div className="absolute top-[80%] right-[60%] w-200 h-200 z-8">
                <img
                    src="/images/home/moss.webp"
                    alt="moss"
                    className="h-auto w-full object-contain"
                />
            </div>

            <div className="absolute top-[70%] left-[10%] w-250 h-250 z-9">
                <img
                    src="/images/home/vitaminska-fern.png"
                    alt="middle bush"
                    className="h-auto w-full object-contain"
                />
            </div>

            <div className="absolute top-[82%] left-[33%] w-130 h-130 z-10">
                <img
                    src="/images/home/vitaminska-rock.webp"
                    alt="rock"
                    className="h-auto w-full object-contain"
                />
            </div>

            <div className="absolute top-[55%] left-[33%] w-130 h-130 z-10">
                <img
                    src="/images/product/peak-flow-bottle/peak-flow-bottle.webp"
                    alt="bottle"
                    className="h-auto w-full object-contain"
                />
            </div>
            
             <div className="absolute top-[70%] left-[50%] w-200 h-200 z-11">
                <img
                    src="/images/home/negazirana-bush-right.webp"
                    alt="right bush"
                    className="h-auto w-full object-contain"
                />
            </div>

            <div className="absolute top-[85%] left-[20%] w-200 h-200 z-12">
                <img
                    src="/images/home/imuno-zbun2.webp"
                    alt="right bush"
                    className="h-auto w-full object-contain"
                />
            </div>
            <h1
            className="absolute top-[85%] left-[44%] w-full z-12 text-3xl font-bold text-white">
                    PEAK FLOW
            </h1>
        </section>
    )
}

export default PeakFlow
