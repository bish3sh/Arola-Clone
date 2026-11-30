import React from "react";
// Visible area = the circle itself + everything left of the circle's center.
// So the hand is clipped by the circle on the right and sticks out on the left.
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
};

export default function HandCircle() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6 pl-24">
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
    </div>
  );
}