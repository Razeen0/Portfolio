import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, Crown, X } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = ['Projects', 'Studio', 'Offerings', 'Inquire'];
  const stats = [
    { value: '250+', label: 'Brands Transformed' },
    { value: '95%', label: 'Client Retention' },
    { value: '10+', label: 'Years in the Game' },
  ];

  // Professional framer-motion variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  const navItemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-80"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4"
        />
        {/* Optional dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col h-full w-full">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5 lg:py-7">
          {/* Brand */}
          <div className="font-podium text-white font-bold uppercase text-2xl sm:text-3xl tracking-wider select-none">
            Vanguard
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-inter text-sm text-white/80 tracking-widest uppercase hover:text-white transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="flex items-center gap-2 border border-white/30 hover:border-white/60 px-6 py-3 text-xs tracking-widest uppercase font-inter hover:bg-white/10 transition-all duration-300 group"
            >
              Get In Touch
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-end space-y-1.5 p-2 z-50 focus:outline-none"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
          >
            <div className="w-6 h-0.5 bg-white" />
            <div className="w-6 h-0.5 bg-white" />
            <div className="w-4 h-0.5 bg-white" />
          </button>
        </nav>

        {/* Hero Content */}
        <div className="flex-1 flex items-center px-6 sm:px-10 lg:px-16 pb-20">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-4xl"
          >
            {/* Tagline */}
            <motion.div variants={fadeUpVariant} className="flex items-center gap-3 mb-6 lg:mb-8">
              <Crown className="w-4 h-4 text-white/70" />
              <span className="text-white/70 text-xs sm:text-sm font-inter tracking-[0.3em] uppercase">
                World-Class Digital Collective
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 variants={fadeUpVariant} className="font-podium text-white uppercase leading-[0.92] tracking-tight text-[clamp(2.8rem,8vw,7rem)] flex flex-col">
              <span>Design.</span>
              <span>Disrupt.</span>
              <span>Conquer.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.div variants={fadeUpVariant} className="mt-6 lg:mt-8">
              <p className="text-white/70 text-sm sm:text-base font-inter leading-relaxed max-w-md">
                We build fierce brand identities <br />
                that don't just turn heads — <br className="hidden sm:block" />
                <strong className="text-white font-medium">they lead.</strong>
              </p>
            </motion.div>

            {/* CTA Row */}
            <motion.div variants={fadeUpVariant} className="mt-8 lg:mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
              <button className="flex items-center gap-2 bg-black text-white hover:bg-neutral-900 px-5 sm:px-7 py-3 sm:py-4 text-[11px] sm:text-xs tracking-widest uppercase font-inter transition-colors group">
                See Our Work
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <div className="hidden sm:flex items-center gap-3">
                <Award className="w-8 h-8 text-white/50" />
                <div className="flex flex-col">
                  <span className="text-white/60 text-xs tracking-wider uppercase font-inter">Top-Rated</span>
                  <span className="text-white/60 text-xs tracking-wider uppercase font-inter">Brand Studio</span>
                </div>
              </div>
            </motion.div>

            {/* Stats Row */}
            <motion.div variants={fadeUpVariant} className="mt-8 sm:mt-10 lg:mt-14 flex flex-wrap gap-6 sm:gap-12 lg:gap-16">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-inter text-white text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-white/50 text-[9px] sm:text-xs tracking-widest uppercase mt-1 font-inter">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col"
          >
            {/* Overlay Header */}
            <div className="flex items-center justify-between px-6 sm:px-10 py-5">
              <div className="font-podium text-white font-bold uppercase text-2xl sm:text-3xl tracking-wider">
                Vanguard
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-white/80 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            {/* Overlay Links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              <motion.div
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                  },
                }}
                className="flex flex-col items-center gap-8"
              >
                {navLinks.map((link) => (
                  <motion.a
                    key={link}
                    variants={navItemVariant}
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-podium text-4xl sm:text-5xl text-white uppercase tracking-wider hover:text-white/70 transition-colors"
                  >
                    {link}
                  </motion.a>
                ))}
                
                <motion.button
                  variants={navItemVariant}
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-4 flex items-center gap-2 border border-white/30 hover:border-white/60 px-8 py-4 text-sm tracking-widest uppercase font-inter hover:bg-white/10 transition-all duration-300 group"
                >
                  Get In Touch
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
