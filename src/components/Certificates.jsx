import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { staggerContainer, fadeUpVariant } from '../utils/animations';

// 3D Tilt Wrapper Component
function TiltCard({ children, className }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({ x, y });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  const transformStyle = isHovered
    ? `perspective(1000px) rotateX(${-coords.y * 15}deg) rotateY(${coords.x * 15}deg) scale3d(1.02, 1.02, 1.02)`
    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transformStyle: 'preserve-3d',
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
      }}
      className={`${className} cursor-pointer`}
    >
      {children}
    </div>
  );
}

export default function Certificates() {
  const certifications = [
    {
      title: "Ethical Hacking Essentials (EHE)",
      issuer: "EC-Council",
      logo: "/ehe.png",
      link: "https://www.coursera.org/account/accomplishments/verify/ZDHPV1UOJUX5"
    },
    {
      title: "Introduction to Git and Github",
      issuer: "Google",
      logo: "/g.png",
      link: "https://www.coursera.org/account/accomplishments/verify/H6EEUYIY6B5W"
    },
    {
      title: "Programming with JavaScript",
      issuer: "Meta",
      logo: "/meta.png",
      link: "https://www.coursera.org/account/accomplishments/verify/RAQUP6IHMHNY"
    }
  ];

  return (
    <section id="certificates" className="py-24 px-6 bg-black border-t border-border-dark relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeader number="05" title="certifications" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.title} variants={fadeUpVariant} className="h-full">
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="block h-full"
              >
                <TiltCard className="group flex flex-col items-center text-center p-6 border border-border-dark bg-bg-cardDark transition-all duration-300 hover:border-neutral-500 hover:shadow-[0_0_20px_rgba(255,255,255,0.02)] h-full rounded">
                  {/* Logo Wrapper */}
                  <div 
                    style={{ transform: "translateZ(25px)" }}
                    className="w-14 h-14 rounded-full border border-border-dark flex items-center justify-center p-2.5 mb-4 bg-black overflow-hidden relative"
                  >
                    <img
                      src={cert.logo}
                      alt={`${cert.issuer} logo`}
                      className="w-full h-full object-contain filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300"
                    />
                  </div>

                  {/* Title & Issuer */}
                  <h3 
                    style={{ transform: "translateZ(15px)" }}
                    className="font-mono text-sm sm:text-base font-bold text-white mb-1 uppercase tracking-tight flex-1"
                  >
                    {cert.title}
                  </h3>
                  <p 
                    style={{ transform: "translateZ(10px)" }}
                    className="font-mono text-xs text-neutral-500 mb-4 font-semibold"
                  >
                    {cert.issuer}
                  </p>

                  {/* Action Link indicator */}
                  <span className="font-mono text-xs text-neutral-500 group-hover:text-white transition-colors flex items-center gap-1 uppercase tracking-widest font-bold">
                    verify credentials
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </TiltCard>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
