import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldAlert, ShieldCheck, Bug, ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { fadeUpVariant } from '../utils/animations';

export default function BugBounty() {
  const badges = [
    { name: "Hall of Fame", icon: Award },
    { name: "Security Auditing", icon: ShieldCheck },
    { name: "Ethical Hacking", icon: ShieldAlert }
  ];

  return (
    <section id="bugbounty" className="py-24 px-6 bg-black border-t border-border-dark relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeader number="04" title="bug_bounty_findings" />

        <motion.div 
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row items-center gap-8 p-8 border border-border-dark bg-bg-cardDark rounded"
        >
          {/* Left Icon Panel */}
          <div className="w-24 h-24 flex-shrink-0 rounded-full border border-border-dark flex items-center justify-center relative overflow-hidden select-none bg-black shadow-[3px_3px_0px_#ffffff]">
            <div className="absolute inset-0 grid-bg-dark opacity-20" />
            <Bug className="w-8 h-8 text-white" />
          </div>

          {/* Right Text & Tags */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <h3 className="font-mono text-base md:text-lg font-bold uppercase tracking-widest text-white">
              Bugcrowd Security Researcher
            </h3>
            
            <p className="text-sm sm:text-base font-sans font-light leading-relaxed text-neutral-400">
              I actively participate in bug bounty programs to discover and responsibly report security vulnerabilities. I am proud to have been recognized in the <strong className="text-white font-medium">Hall of Fame</strong> for my contributions to securing public programs! Check out my Bugcrowd profile for a live look at my accepted findings, rank, and statistics.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
              {badges.map((badge) => {
                const BadgeIcon = badge.icon;
                return (
                  <span
                    key={badge.name}
                    className="inline-flex items-center gap-1.5 font-mono text-xs px-3.5 py-1.5 border border-border-dark text-neutral-400 bg-black rounded"
                  >
                    <BadgeIcon className="w-3.5 h-3.5" />
                    {badge.name}
                  </span>
                );
              })}
            </div>

            <div className="pt-4 flex justify-center md:justify-start">
              <a
                href="https://bugcrowd.com/h/razeee"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-neutral-200 text-black font-mono text-sm tracking-widest uppercase transition-all duration-300 active:scale-95 border border-white shadow-[3px_3px_0px_#333]"
              >
                View Bugcrowd Profile
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
