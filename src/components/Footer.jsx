import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black py-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="font-bebas text-xl text-white tracking-widest">
          MOHAMED RAZEEN
        </div>

        <div className="font-sans font-light text-xs text-neutral-500 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} ALL RIGHTS RESERVED.
        </div>

        <button 
          onClick={scrollToTop}
          className="font-mono text-xs text-white uppercase tracking-widest hover:text-neutral-500 transition-colors flex items-center gap-2"
        >
          BACK TO TOP ↑
        </button>

      </div>
    </footer>
  );
}
