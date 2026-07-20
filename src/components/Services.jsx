import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

/* ─── SVG Icons ─────────────────────────────────────────────────────────── */
const IconCode = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <polyline points="20,20 8,32 20,44" />
    <polyline points="44,20 56,32 44,44" />
    <line x1="36" y1="14" x2="28" y2="50" />
  </svg>
);

const IconServer = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <rect x="8" y="10" width="48" height="14" rx="3" />
    <rect x="8" y="28" width="48" height="14" rx="3" />
    <circle cx="52" cy="17" r="2.5" fill="currentColor" stroke="none" />
    <circle cx="52" cy="35" r="2.5" fill="currentColor" stroke="none" />
    <path d="M18 44 C18 52 46 52 46 44" />
    <line x1="32" y1="42" x2="32" y2="52" />
    <line x1="24" y1="52" x2="40" y2="52" />
  </svg>
);

const IconShield = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M32 6 L54 16 L54 32 C54 44 44 54 32 58 C20 54 10 44 10 32 L10 16 Z" />
    <polyline points="24,31 30,37 40,26" />
  </svg>
);

const IconTarget = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <circle cx="32" cy="32" r="22" />
    <circle cx="32" cy="32" r="13" />
    <circle cx="32" cy="32" r="4" fill="currentColor" stroke="none" />
    <line x1="32" y1="6"  x2="32" y2="14" />
    <line x1="32" y1="50" x2="32" y2="58" />
    <line x1="6"  y1="32" x2="14" y2="32" />
    <line x1="50" y1="32" x2="58" y2="32" />
    <line x1="48" y1="10" x2="38" y2="22" strokeWidth="2" />
    <polyline points="52,8 48,8 48,12" strokeWidth="2" />
  </svg>
);

/* ─── Card Data ──────────────────────────────────────────────────────────── */
const services = [
  {
    id: 1,
    title: "Full Stack Development",
    desc: "Building scalable, responsive web applications using React, Java, Spring Boot, PostgreSQL, and REST APIs with clean architecture and modern development practices.",
    Icon: IconCode,
  },
  {
    id: 2,
    title: "Backend Engineering",
    desc: "Developing secure backend systems, REST APIs, authentication, database integration, and scalable server-side applications using Java and Spring Boot.",
    Icon: IconServer,
  },
  {
    id: 3,
    title: "Web Application Security",
    desc: "Performing penetration testing, vulnerability assessments, secure code reviews, and implementing OWASP security best practices for modern web applications.",
    Icon: IconShield,
  },
  {
    id: 4,
    title: "Vulnerability Research",
    desc: "Researching, identifying, validating, and responsibly disclosing security vulnerabilities through manual testing and bug bounty methodologies.",
    Icon: IconTarget,
  },
];

/* ─── Card Component ─────────────────────────────────────────────────────── */
function ServiceCard({ svc, index }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSpot(s => ({ ...s, active: false }));
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.13, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`ec-card ${spot.active ? 'ec-active' : ''}`}
      style={{
        '--sx': `${spot.x}%`,
        '--sy': `${spot.y}%`,
      }}
    >
      {/* Mouse-tracking spotlight */}
      <div className="ec-spotlight" />

      {/* Top sweep bar */}
      <div className="ec-sweep" />

      {/* Corner brackets */}
      <span className="ec-corner ec-tl" />
      <span className="ec-corner ec-tr" />
      <span className="ec-corner ec-bl" />
      <span className="ec-corner ec-br" />

      {/* Icon with glow ring */}
      <div className="ec-icon-wrap">
        <div className="ec-icon-ring" />
        <div className="ec-icon-inner">
          <svc.Icon />
        </div>
      </div>

      {/* Number */}
      <span className="ec-num">0{svc.id}</span>

      {/* Title */}
      <h3 className="ec-title font-bebas">{svc.title}</h3>

      {/* Description */}
      <p className="ec-desc font-sans">{svc.desc}</p>
    </motion.div>
  );
}

/* ─── Section ────────────────────────────────────────────────────────────── */
export default function Services() {
  return (
    <>
      <style>{`
        /* ── Card shell ── */
        .ec-card {
          position: relative;
          border: 1px solid rgba(255,255,255,0.07);
          background: #060606;
          padding: 2.5rem 2rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          cursor: none;
          overflow: hidden;
          transition:
            transform 400ms cubic-bezier(0.23,1,0.32,1),
            border-color 400ms ease,
            box-shadow 400ms ease;
        }
        .ec-card.ec-active {
          transform: translateY(-10px);
          border-color: rgba(255,255,255,0.22);
          box-shadow:
            0 20px 60px rgba(0,0,0,0.7),
            0 0 0 1px rgba(255,255,255,0.1);
        }

        /* ── Spotlight ── */
        .ec-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 400ms ease;
          background: radial-gradient(
            280px circle at var(--sx, 50%) var(--sy, 50%),
            rgba(255,255,255,0.055) 0%,
            transparent 70%
          );
        }
        .ec-active .ec-spotlight { opacity: 1; }

        /* ── Top sweep bar ── */
        .ec-sweep {
          position: absolute;
          top: 0; left: 0;
          height: 2px;
          width: 0%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent);
          transition: width 500ms cubic-bezier(0.23,1,0.32,1);
          pointer-events: none;
        }
        .ec-active .ec-sweep { width: 100%; }

        /* ── Corner brackets ── */
        .ec-corner {
          position: absolute;
          width: 14px; height: 14px;
          border-color: rgba(255,255,255,0);
          border-style: solid;
          transition: border-color 400ms ease, width 400ms ease, height 400ms ease;
          pointer-events: none;
        }
        .ec-tl { top: 8px;    left: 8px;  border-width: 1.5px 0 0 1.5px; }
        .ec-tr { top: 8px;   right: 8px;  border-width: 1.5px 1.5px 0 0; }
        .ec-bl { bottom: 8px; left: 8px;  border-width: 0 0 1.5px 1.5px; }
        .ec-br { bottom: 8px;right: 8px;  border-width: 0 1.5px 1.5px 0; }
        .ec-active .ec-corner {
          border-color: rgba(255,255,255,0.55);
          width: 20px; height: 20px;
        }

        /* ── Icon ── */
        .ec-icon-wrap {
          position: relative;
          width: 56px; height: 56px;
          margin-bottom: 1.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ec-icon-ring {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0);
          transition:
            border-color 400ms ease,
            box-shadow 400ms ease,
            transform 400ms ease;
        }
        .ec-active .ec-icon-ring {
          border-color: rgba(255,255,255,0.25);
          box-shadow: 0 0 16px rgba(255,255,255,0.1);
          transform: scale(1.1);
        }
        .ec-icon-inner {
          width: 100%; height: 100%;
          color: rgba(255,255,255,0.45);
          transition: color 400ms ease;
        }
        .ec-active .ec-icon-inner { color: rgba(255,255,255,0.92); }

        /* ── Number ── */
        .ec-num {
          font-family: 'Courier New', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 0.6rem;
          transition: color 400ms ease;
        }
        .ec-active .ec-num { color: rgba(255,255,255,0.5); }

        /* ── Title ── */
        .ec-title {
          font-size: 1.45rem;
          letter-spacing: 0.04em;
          color: rgba(255,255,255,0.88);
          margin-bottom: 1rem;
          line-height: 1.2;
          transform: translateY(0);
          transition:
            transform 400ms cubic-bezier(0.23,1,0.32,1),
            color 400ms ease;
        }
        .ec-active .ec-title {
          transform: translateY(-4px);
          color: #fff;
        }

        /* ── Description ── */
        .ec-desc {
          font-size: 0.82rem;
          font-weight: 300;
          line-height: 1.75;
          color: rgba(255,255,255,0.4);
          transition: color 400ms ease;
        }
        .ec-active .ec-desc { color: rgba(255,255,255,0.72); }
      `}</style>

      <section id="services" className="py-32 px-6 bg-black relative border-y border-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-tight">EXPERTISE</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((svc, i) => (
              <ServiceCard key={svc.id} svc={svc} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
