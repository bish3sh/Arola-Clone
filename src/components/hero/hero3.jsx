import React, { useRef } from 'react';


export default function Hero3() {

  return (
    <section
      className="relative flex min-h-[calc(100vh-5rem)] w-full items-center justify-center overflow-hidden bg-white px-4"
    >
      <div
        
        style={{
          background:
            'linear-gradient(180deg, #030e36 0%, #061852 68%, #0a2472 100%)',
        }}
        className="h-95 w-95 rounded-full shadow-sm sm:h-420px sm:w-420px"
      />
    </section>
  );
}