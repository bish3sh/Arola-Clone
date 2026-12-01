import React from 'react';

// 5 bushes: center bush grounded to the bottom edge so it doesn't float
const bushes = [
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%]' },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%] -scale-x-100' },
  {
    src: '/images/home/negazirana-bush-bottom.webp',
    cls: 'w-[30%] -mx-[3%] translate-y-2 z-10',
  },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%] -scale-x-100' },
  { src: '/images/home/banner-bush.png', cls: 'w-[26%] -mx-[3%]' },
];

const BlueSpring = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-white">
      <img
        src="/images/home/bottle-bg.webp"
        alt=""
        className="absolute inset-0 h-full w-full bg-white object-contain object-center"
      />

      {/* Trees left and right */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between">
        <div className="relative h-full w-1/2">
          <img
            src="/images/home/banner-tree-left.webp"
            alt=""
            className="h-full w-full object-cover object-left brightness-95"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/95 to-transparent" />
        </div>

        <div className="relative h-full w-1/2">
          <img
            src="/images/home/banner-tree-right.webp"
            alt=""
            className="h-full w-full object-cover object-right brightness-95"
          />
        </div>
      </div>

      {/* Centered AROLA Logo inside the bottle cutout */}
      <div className="pointer-events-none absolute inset-0 z-5 flex items-center justify-center pb-58">
        <img
          src="/lightLogo.png"
          alt="Arola"
          className="h-auto w-20 translate-x-2.5 object-contain sm:w-24 md:w-24"
        />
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
    </section>
  );
};

export default BlueSpring;