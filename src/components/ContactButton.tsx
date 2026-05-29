import React from 'react';

export const ContactButton = () => {
  return (
    <a
      href="mailto:krishagrawal706krish07@gmail.com"
      className="inline-block px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 rounded-full font-medium uppercase tracking-widest text-xs sm:text-sm md:text-base text-white transition-all duration-300 hover:opacity-90 relative"
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset, inset 0 0 0 2px white',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
    >
      Contact Me
    </a>
  );
};
