import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const links = [
  {
    id: 'email',
    label: 'Email',
    value: 'mohdrazeen885@gmail.com',
    href: 'mailto:mohdrazeen885@gmail.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 9003394564',
    href: 'tel:+919003394564',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l.91-.91a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.72 2.09z"/>
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Razeen0',
    href: 'https://github.com/Razeen0',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Mohamed Razeen',
    href: 'https://www.linkedin.com/in/mohamed-razeen-b34220318/',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" ref={ref} className="w-full bg-black py-24 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">04 — Connect</span>
          <h2 className="font-bebas text-6xl md:text-8xl text-white mt-3 leading-none">GET IN TOUCH</h2>
        </motion.div>

        {/* Link cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {links.map((link, i) => (
            <motion.a
              key={link.id}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
              className="contact-card group relative border border-neutral-800 p-7 flex flex-col gap-5 transition-all duration-500 hover:border-white/40"
              style={{ background: '#0a0a0a' }}
            >
              {/* Radial spotlight glow on hover */}
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at 30% 40%, rgba(255,255,255,0.06) 0%, transparent 70%)',
                }}
              />

              {/* Top-left corner accent that draws on hover */}
              <span className="absolute top-0 left-0 w-0 h-[1px] bg-white group-hover:w-8 transition-all duration-500 delay-100" />
              <span className="absolute top-0 left-0 w-[1px] h-0 bg-white group-hover:h-8 transition-all duration-500 delay-100" />

              {/* Bottom-right corner accent */}
              <span className="absolute bottom-0 right-0 w-0 h-[1px] bg-white group-hover:w-8 transition-all duration-500 delay-100" />
              <span className="absolute bottom-0 right-0 w-[1px] h-0 bg-white group-hover:h-8 transition-all duration-500 delay-100" />

              {/* Icon — scales up and brightens */}
              <span className="relative z-10 text-neutral-500 group-hover:text-white group-hover:scale-110 transition-all duration-300 origin-left w-fit">
                {link.icon}
              </span>

              {/* Text */}
              <span className="relative z-10 flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-600 group-hover:text-neutral-400 transition-colors duration-300">
                  {link.label}
                </span>
                <span className="font-sans text-sm text-neutral-300 group-hover:text-white transition-colors duration-300 break-all leading-snug">
                  {link.value}
                </span>
              </span>

              {/* Arrow — slides diagonally */}
              <span className="relative z-10 self-end font-mono text-xs text-neutral-700 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                ↗
              </span>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
