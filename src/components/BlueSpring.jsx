import React from 'react';

// 5 bushes: center bush grounded to the bottom edge so it doesn't float
const bushes = [
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%]' },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%] -scale-x-100' },
  {
    src: '/images/home/negazirana-bush-bottom.webp',
    cls: 'w-[32%] -mx-[3%] -translate-y-15 z-10',
  },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%] -scale-x-100' },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%]' },
];

const BlueSpring = () => {
  return (
    <div className="relative z-30 w-full overflow-x-clip">
      <img
        src="/images/home/vitaminska-bush-bottom.webp"
        alt="Bush left"
        className="pointer-events-none absolute top-0 left-0 z-25 h-200 w-200 -translate-y-1/2 -translate-x-1/5 object-contain"
      />

      {/* 2. Center Bush: anchored to 50% of screen width, pulled back by half its own width */}
      <img
        src="/images/home/vitaminska-bush-bottom.webp"
        alt="Bush center"
        className="pointer-events-none absolute top-0 left-1/2 z-30 h-200 w-200 -translate-x-1/2 -translate-y-1/2 object-contain"
      />

      {/* 3. Right Bush: anchored directly to right edge */}
      <img
        src="/images/home/vitaminska-bush-bottom.webp"
        alt="Bush right"
        className="pointer-events-none absolute top-0 right-0 z-25 h-200 w-200 -translate-y-1/2 translate-x-1/5 object-contain "
      />
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <img
          src="/images/home/negazirana-rock.webp"
          alt=""
          className="h-auto w-56 object-contain sm:w-72 md:w-180 translate-x-100 translate-y-40 "
        />

        {/* Centered waterfall */}
        <div className="pointer-events-none absolute inset-0 z-5 flex items-center justify-center pb-58">
          <img
            src="/images/home/negazirana-waterfall.gif"
            alt="waterfall"
            className="h-auto w-20 translate-x-1 translate-y-36 object-contain sm:w-24 md:w-102"
          />
        </div>

        {/* Centered Bottle */}
        <div className="pointer-events-none absolute inset-0 z-6 flex items-center justify-center pb-58">
          <img
            src="/images/product/blue-spring-bottle/blue-spring-bottle-front.webp"
            alt="bottle"
            className="h-auto w-20 translate-x-2 translate-y-45 object-contain sm:w-24 md:w-150"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center pb-58">
          <img
            src="/images/home/lijana.webp"
            alt="bush"
            className="h-auto w-20 translate-x-60 -translate-y-20 object-contain sm:w-24 md:w-35"
          />
        </div>

        {/* Trees left and right */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between z-10">
          <div className="relative h-full w-1/2">
            <img
              src="/images/home/banner-tree-left.webp"
              alt=""
              className="h-full w-full object-cover object-left brightness-95 -translate-x-10"
            />
          </div>

          <div className="relative h-full w-1/2">
            <img
              src="/images/home/banner-tree-right.webp"
              alt=""
              className="h-full w-full object-cover object-right brightness-95 translate-x-10"
            />

          </div>
        </div>

        {/* Bottom bush row: overlapping, full width, grounded at the base */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[-3%] z-10 flex items-end justify-center">
          {bushes.map((bush, i) => (
            <img
              key={i}
              src={bush.src}
              alt=""
              className={`block h-auto shrink-0 object-bottom ${bush.cls}`}
            />
          ))}
        </div>
        <h1
          className="absolute top-[78%] left-[45%] w-full z-12 text-3xl font-bold text-white">
          BLUE SPRING
        </h1>
      </section>
    </div>
  );
};

export default BlueSpring;