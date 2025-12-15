import React, { useState } from 'react';
import { GiftIcon } from './Icons';

interface LandingProps {
  onOpen: () => void;
}

const Landing: React.FC<LandingProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => {
        onOpen();
    }, 1000);
  };

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight transition-opacity duration-1000 ${isOpening ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="relative text-center px-6">
        {/* Decorative background blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold rounded-full blur-[100px] opacity-20 animate-pulse"></div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 relative z-10">
          May Allah Grant You Many Years
        </h1>
        <h2 className="text-2xl md:text-4xl font-light text-gold mb-12 relative z-10">
          Seya'koo
        </h2>

        <button 
            onClick={handleOpen}
            className="group relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-sm font-medium rounded-full hover:scale-105 transition-transform duration-300"
        >
            <span className="relative px-8 py-4 bg-gold text-midnight rounded-full font-bold text-xl flex items-center gap-3 transition-all duration-75 ease-in group-hover:bg-goldhover">
                <GiftIcon className="w-6 h-6 animate-bounce" />
                Tap to Open
            </span>
        </button>
        
        <p className="mt-6 text-slate-500 text-sm animate-pulse">
            I made this just for you...
        </p>
      </div>
    </div>
  );
};

export default Landing;