import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Terminal } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "SentinelX — SOC Dashboard",
    description: "Next-generation AI-powered Security Operations Center with realtime threat detection, Socket.io live feeds, and a stunning cyberpunk glassmorphic UI.",
    tech: ["React 18", "Node.js", "PostgreSQL", "Socket.io", "GPT-4", "Prisma", "Docker"],
    details: "Full-stack SOC platform featuring JWT + RBAC auth (Admin / Analyst / Viewer), live terminal-style threat feed via Socket.io, GPT-4 AI assistant for threat analysis and incident reports, IP reputation checker, searchable log explorer with CSV export, and a one-click attack simulator. Fully containerised with Docker Compose.",
    github: "https://github.com/Razeen0/Soc-dashboard",
    live: "#"
  },
  {
    id: 2,
    title: "SPRUT — Expense Tracker",
    description: "Privacy-first cyberpunk offline expense tracking app with a Smart Financial Health Engine — no servers, no cloud, no data leaks.",
    tech: ["React Native", "Expo", "AsyncStorage", "React Navigation", "react-native-chart-kit"],
    details: "100% offline-first mobile app with a custom Financial Health Engine that scores spending patterns (0–100), raises real-time budget warnings, and generates smart saving insights. Features category-based transactions, pie-chart analytics, auto-lock on inactivity, and a premium Cyberpunk Neon Glassmorphism design system.",
    github: "https://github.com/Razeen0/expense",
    live: "#"
  },
  {
    id: 3,
    title: "BlackScanner",
    description: "Automated web security scanning tool that orchestrates vulnerability checks and generates actionable reports for penetration testers.",
    tech: ["Python", "Django", "Burp Suite API", "Docker", "OWASP"],
    details: "Engineered with Python and a Django web interface, integrating the Burp Suite API to automate vulnerability scans against target domains. Detects XSS, SQLi, CSRF, IDOR and other OWASP Top 10 issues. Outputs structured reports with severity ratings and remediation guidance.",
    github: "https://github.com/Razeen0/blackscanner",
    live: "#"
  },
  {
    id: 4,
    title: "Gym Fee Tracker Pro",
    description: "Enterprise-grade Gym Membership Management System with real-time dashboards, role-based access, and a full payment audit trail.",
    tech: ["Django 5", "React 19", "PostgreSQL", "TypeScript", "Docker", "JWT", "Recharts"],
    details: "Full-stack gym management platform built with Django REST Framework + SimpleJWT and React 19 + Vite. Features member lifecycle management (add/edit/suspend/activate), auto-generated member IDs and receipt numbers, monthly fee tracking with paid/pending/overdue states, payment history export to CSV/Excel, and a real-time analytics dashboard with revenue charts and membership growth graphs. Secured with JWT refresh token rotation and granular RBAC (Admin, Owner, Receptionist). Fully containerised with Docker Compose and Nginx reverse proxy.",
    github: "https://github.com/Razeen0/gym-fees-tracker",
    live: "#"
  }
];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        delay: index * 0.12
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      className="relative w-full h-[400px] overflow-hidden cursor-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered(!hovered)}
    >
      {/* ── FRONT PANEL ── */}
      <div className="absolute inset-0 bg-neutral-950 border border-neutral-800 p-8 flex flex-col justify-between z-10">
        <motion.div
          animate={{ y: hovered ? -8 : 0, opacity: hovered ? 0.12 : 1 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-neutral-500 text-sm">0{project.id} //</span>
          <h3 className="font-bebas text-4xl text-white mt-4 tracking-wide">{project.title}</h3>
          <p className="font-sans text-neutral-400 mt-4 leading-relaxed font-light">
            {project.description}
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-2"
          animate={{ opacity: hovered ? 0 : 1, y: hovered ? 8 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {project.tech.map(t => (
            <span key={t} className="font-mono text-xs border border-neutral-700 text-neutral-300 px-2 py-1">
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── BACK PANEL — slides up from bottom ── */}
      <motion.div
        className="absolute inset-0 bg-white p-8 flex flex-col justify-between z-20"
        initial={false}
        animate={{ y: hovered ? "0%" : "100%" }}
        transition={{ duration: 0.52, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Animated top accent bar */}
        <motion.div
          className="absolute top-0 left-0 h-[3px] bg-black"
          animate={{ width: hovered ? "100%" : "0%" }}
          transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
        />

        <div>
          <motion.span
            className="font-mono text-neutral-400 text-xs uppercase tracking-widest"
            animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -12 }}
            transition={{ duration: 0.32, delay: 0.22 }}
          >
            0{project.id} // Details
          </motion.span>

          <motion.h3
            className="font-bebas text-4xl text-black tracking-wide mt-3"
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 14 }}
            transition={{ duration: 0.32, delay: 0.26 }}
          >
            {project.title}
          </motion.h3>

          <motion.p
            className="font-sans text-neutral-600 mt-4 leading-relaxed font-light text-sm"
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 14 }}
            transition={{ duration: 0.32, delay: 0.32 }}
          >
            {project.details}
          </motion.p>
        </div>

        <motion.div
          className="flex gap-6"
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 14 }}
          transition={{ duration: 0.32, delay: 0.4 }}
        >
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-mono text-sm border-b-2 border-black text-black pb-1 uppercase tracking-widest hover:opacity-50 transition-opacity"
          >
            Live Demo <ExternalLink size={14} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-mono text-sm border-b-2 border-black text-black pb-1 uppercase tracking-widest hover:opacity-50 transition-opacity"
          >
            Source <Terminal size={14} />
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-tight">FEATURED WORK</h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
