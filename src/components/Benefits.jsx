import React from "react";

// hand shows inside the circle and to the left of its center
const popLeftMask = {
    maskImage:
        "radial-gradient(circle closest-side, #000 99.5%, transparent 100%), linear-gradient(#000, #000)",
    WebkitMaskImage:
        "radial-gradient(circle closest-side, #000 99.5%, transparent 100%), linear-gradient(#000, #000)",
    maskSize: "76.92% 100%, 61.54% 100%",
    WebkitMaskSize: "76.92% 100%, 61.54% 100%",
    maskPosition: "right center, left center",
    WebkitMaskPosition: "right center, left center",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
}

export default function Benefits() {
    return (
        <section className="mx-auto grid max-w-6xl items-center gap-64 p-8 lg:grid-cols-2">
            <div className="space-y-6">
                <div className="flex items-center gap-5 rounded-full bg-gray-100 p-4">
                    <img src='/deep-hydration.webp' alt="" className="h-24 w-24 rounded-full" />
                    <div>
                        <h3 className="text-lg font-medium text-green-900">Deep Hydration</h3>
                        <p className="text-sm text-gray-600">
                            Provides long-lasting moisture, keeping skin soft and smooth.
                        </p>
                    </div>
                </div>

                <div className="flex flex-row-reverse items-center gap-5 rounded-full bg-gray-100 p-4 text-right">
                    <img src='/soothes.webp' alt="" className="h-24 w-24 rounded-full" />
                    <div>
                        <h3 className="text-lg font-medium text-green-900">Soothes Irritated Skin</h3>
                        <p className="text-sm text-gray-600">
                            Calms redness and irritation, perfect for sensitive skin.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-5 rounded-full bg-gray-100 p-4">
                    <img src='/skin-healing.webp' alt="" className="h-24 w-24 rounded-full" />
                    <div>
                        <h3 className="text-lg font-medium text-green-900">Promotes Skin Healing</h3>
                        <p className="text-sm text-gray-600">
                            Enhances healing of minor cuts, burns, and blemishes.
                        </p>
                    </div>
                </div>

                <div className="flex flex-row-reverse items-center gap-5 rounded-full bg-gray-100 p-4 text-right">
                    <img src='/rich.webp' alt="" className="h-24 w-24 rounded-full" />
                    <div>
                        <h3 className="text-lg font-medium text-green-900">Rich in Antioxidants</h3>
                        <p className="text-sm text-gray-600">
                            Fights aging and repairs skin with essential vitamins.
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative aspect-square w-full max-w-md">
                {/* pink circle */}
                <div className="absolute inset-0 rounded-full bg-pink-200" />

                {/* mask layer: 130% of the circle's width, anchored right, so it extends past the circle on the left */}
                <div className="absolute inset-y-0 right-0 w-[130%]" style={popLeftMask}>
                    <img
                        src='/hand.webp'
                        alt="Hand holding a Prakriti jar"
                        draggable={false}
                        className="absolute left-[7.69%] top-1/2 w-full -translate-y-1/2 select-none"
                    />
                </div>
            </div>
        </section>
    );
}