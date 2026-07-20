import React from 'react';
import { motion } from 'framer-motion';

const text = "BUILD. BREAK. SECURE.";

export default function Glitch() {
  return (
    <section className="relative w-full bg-white flex items-center justify-center border-y border-neutral-200">
      <style>{`
        @keyframes glitch-clip-1 {
          0%,89%          { clip-path: inset(100% 0 0 0); transform: translateX(0); }
          90%             { clip-path: inset(8% 0 85% 0);  transform: translateX(-4px); }
          92%             { clip-path: inset(55% 0 28% 0); transform: translateX(4px);  }
          94%             { clip-path: inset(30% 0 62% 0); transform: translateX(-3px); }
          96%             { clip-path: inset(72% 0 12% 0); transform: translateX(3px);  }
          98%             { clip-path: inset(18% 0 74% 0); transform: translateX(-4px); }
          100%            { clip-path: inset(100% 0 0 0); transform: translateX(0); }
        }
        @keyframes glitch-clip-2 {
          0%,91%          { clip-path: inset(100% 0 0 0); transform: translateX(0); }
          92%             { clip-path: inset(40% 0 42% 0); transform: translateX(5px);  }
          94%             { clip-path: inset(65% 0 20% 0); transform: translateX(-5px); }
          96%             { clip-path: inset(10% 0 78% 0); transform: translateX(4px);  }
          98%             { clip-path: inset(80% 0 8% 0);  transform: translateX(-3px); }
          100%            { clip-path: inset(100% 0 0 0); transform: translateX(0); }
        }

        .glitch-wrap {
          position: relative;
          display: inline-block;
        }
        .glitch-wrap::before,
        .glitch-wrap::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          font: inherit;
          letter-spacing: inherit;
          color: #000;
          pointer-events: none;
          white-space: nowrap;
        }
        .glitch-wrap::before {
          animation: glitch-clip-1 4s steps(1) infinite;
          mix-blend-mode: multiply;
          opacity: 0.85;
        }
        .glitch-wrap::after {
          animation: glitch-clip-2 4s steps(1) infinite;
          mix-blend-mode: multiply;
          opacity: 0.85;
        }
      `}</style>

      <div className="py-3 px-4">
        <h2
          className="glitch-wrap font-bebas text-4xl sm:text-5xl md:text-6xl leading-none tracking-tighter text-black text-center flex flex-wrap justify-center"
          data-text={text}
        >
          {text.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.03,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                display: "inline-block",
                lineHeight: 1.15,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h2>
      </div>
    </section>
  );
}
