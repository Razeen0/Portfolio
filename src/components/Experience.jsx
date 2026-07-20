import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const timeline = [
  {
    year: "2024 — Present",
    title: "BSc Computer Science with Cyber Security",
    org: "RAISE Smart School of Technology",
    desc: "Pursuing a Bachelor's degree specialising in Cyber Security — covering network security, ethical hacking, cryptography, and secure software development. Actively applying academic knowledge through real-world projects and bug bounty research alongside studies."
  },
  {
    year: "2024",
    title: "Started Web Development",
    org: "Self-Taught",
    desc: "Began learning full stack web development — building responsive UIs with React, server-side logic with Node.js and Java Spring Boot, and working with PostgreSQL databases. Focused on clean architecture and real-world project building."
  },
  {
    year: "2025",
    title: "Entered Bug Bounty Hunting",
    org: "Independent Security Researcher",
    desc: "Shifted focus to offensive security — studying OWASP Top 10, Burp Suite, and manual web application testing methodologies. Started actively hunting vulnerabilities on public bug bounty programs."
  },
  {
    year: "2025",
    title: "Hall of Fame Recognition",
    org: "Bug Bounty Programs",
    desc: "Successfully identified and responsibly disclosed real-world vulnerabilities across multiple targets. Earned Hall of Fame recognition for valid security findings, validating skills in penetration testing and vulnerability research."
  },
  {
    year: "2025 — Present",
    title: "Mobile App Security Testing",
    org: "Personal Research",
    desc: "Expanded into mobile application security — learning dynamic and static analysis techniques for Android and iOS apps, identifying logic flaws, insecure data storage, and authentication bypasses in real-world targets."
  }
];

function TimelineItem({ item, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`relative pl-8 md:pl-0 w-full flex ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}
    >
      {/* Node pulse on mobile (absolute left) and desktop (absolute center) */}
      <div className={`absolute top-0 left-[-5px] md:left-[50%] md:translate-x-[-50%] w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] z-10`}></div>
      
      <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
        <span className="font-mono text-neutral-500 text-sm tracking-widest">{item.year}</span>
        <h3 className="font-bebas text-3xl text-white mt-2 tracking-wide">{item.title}</h3>
        <h4 className="font-sans text-neutral-300 font-medium text-sm mt-1">{item.org}</h4>
        <p className="font-sans text-neutral-400 mt-4 leading-relaxed font-light text-sm">
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-32 px-6 bg-black relative" ref={containerRef}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-tight">EXPERIENCE</h2>
        </div>

        <div className="relative">
          {/* Timeline background line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-neutral-900 md:-translate-x-[50%]"></div>
          
          {/* Animated drawing line */}
          <motion.div 
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-white md:-translate-x-[50%] origin-top z-0"
            style={{ scaleY }}
          ></motion.div>

          <div className="space-y-16 py-8">
            {timeline.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
