import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: "React",          slug: "react",          color: "#61DAFB" },
  { name: "TypeScript",     slug: "typescript",     color: "#3178C6" },
  { name: "Tailwind",       slug: "tailwindcss",    color: "#06B6D4" },
  { name: "Node.js",        slug: "nodedotjs",      color: "#5FA04E" },
  { name: "Python",         slug: "python",         color: "#3776AB" },
  { name: "Django",         slug: "django",         color: "#092E20" },
  { name: "PostgreSQL",     slug: "postgresql",     color: "#4169E1" },
  { name: "MongoDB",        slug: "mongodb",        color: "#47A248" },
  { name: "Java",           slug: "openjdk",        color: "#ED8B00" },
  { name: "Git",            slug: "git",            color: "#F05032" },
  { name: "Linux",          slug: "linux",          color: "#FCC624" },
  { name: "Docker",         slug: "docker",         color: "#2496ED" },
  { name: "Burp Suite",     slug: "burpsuite",      color: "#FF6633" },
  { name: "Wireshark",      slug: "wireshark",      color: "#1679A7" },
  { name: "Ethical Hacking",slug: "kalilinux",      color: "#557C94" },
  { name: "Bug Bounty",     slug: "hackerone",      color: "#494649" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black border-y border-neutral-900">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-tight">
            TECH ARSENAL
          </h2>
          <p className="font-mono text-sm uppercase tracking-widest text-neutral-500 mt-2">
            Tools &amp; technologies I work with
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative flex items-center gap-3 border border-neutral-800 bg-neutral-950 px-5 py-4 cursor-default overflow-hidden"
              style={{ '--glow': skill.color }}
            >
              {/* Glow on hover */}
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                style={{ background: skill.color }}
              />

              {/* Icon */}
              <img
                src={`https://cdn.simpleicons.org/${skill.slug}/${skill.color.replace('#', '')}`}
                alt={skill.name}
                className="w-6 h-6 flex-shrink-0 select-none"
                draggable={false}
                onError={(e) => { e.target.style.display = 'none'; }}
              />

              {/* Label */}
              <span className="font-mono text-sm text-neutral-300 group-hover:text-white transition-colors duration-200 truncate">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
