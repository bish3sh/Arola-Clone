import React, { useEffect, useRef, useState } from 'react';
import { VolumeX, Volume2 } from 'lucide-react';
import arolaLogo from '../assets/lightlogo.png';

export default function Navbar() {
  const [isMuted, setIsMuted] = useState(true);
  const [activeLink, setActiveLink] = useState('Home');
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always keep visible near the very top of the page
      if (currentScrollY <= 80) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 w-full bg-white transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-center px-6 sm:px-12">
        <div className="flex items-center space-x-8 md:space-x-14">
          <div className="hidden items-center space-x-8 md:flex">
            {['Home', 'Our Story'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLink(item);
                }}
                className={`text-sm tracking-wide transition-colors duration-200 ${
                  activeLink === item
                    ? 'font-medium text-[#113388]'
                    : 'font-normal text-gray-800 hover:text-[#113388]'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveLink('Home');
            }}
            className="flex shrink-0 items-center justify-center px-2"
          >
            <img
              // src="/lightlogo.png"
              src={arolaLogo}
              alt="AROLA"
              className="h-7 w-auto object-contain"
            />
          </a>

          <div className="hidden items-center space-x-8 md:flex">
            {['Products', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLink(item);
                }}
                className={`text-sm tracking-wide transition-colors duration-200 ${
                  activeLink === item
                    ? 'font-medium text-[#113388]'
                    : 'font-normal text-gray-800 hover:text-[#113388]'
                }`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMuted(!isMuted)}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className="absolute right-6 flex items-center justify-center p-2 text-gray-600 transition-colors hover:text-gray-900 sm:right-12"
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Volume2 className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </nav>
    </header>
  );
}