import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const mousePosRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse position to 0-1 range
      mousePosRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-white z-[9999] origin-left"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          <div className="font-bebas text-2xl tracking-widest text-white">
            MR<span className="text-neutral-500">.</span>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            {['About', 'Skills', 'Projects', 'Experience'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-mono text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-all duration-300 relative group preserve-3d"
                style={{
                  transform: `rotateX(${(mousePosRef.current.y - 0.5) * 20}deg) rotateY(${(mousePosRef.current.x - 0.5) * 20}deg)`,
                  transition: 'transform 0.3s ease'
                }}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}


          </div>

          <div className="flex items-center gap-3">
            {/* Resume outlined button */}
            <a
              href="/razeen_resume.pdf"
              download="Mohamed_Razeen_Resume.pdf"
              className="group relative font-mono text-xs font-bold uppercase tracking-widest text-white border border-white/40 px-6 py-2 overflow-hidden flex items-center gap-2 hover:border-white transition-colors duration-300"
            >
              <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.7,0,0.3,1)] z-0" />
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">↓ Resume</span>
            </a>

            {/* GET IN TOUCH solid button */}
            <a
              href="#contact"
              className="font-mono text-xs font-bold uppercase tracking-widest text-black bg-white px-6 py-2 hover:bg-neutral-300 transition-all duration-300 flex items-center gap-2"
            >
              GET IN TOUCH ↗
            </a>
          </div>

        </div>
      </nav>
    </>
  );
}
