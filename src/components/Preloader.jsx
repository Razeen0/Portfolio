import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
const TARGET = 'RAZEEN';

function useScramble(target, active, duration = 1400) {
  const [display, setDisplay] = useState(() => Array(target.length).fill('_'));
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    startTimeRef.current = Date.now();

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      setDisplay((prev) =>
        prev.map((_, i) => {
          const charRevealAt = (i / target.length) * 0.85;
          if (progress >= charRevealAt) return target[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
      );

      if (progress >= 1) clearInterval(intervalRef.current);
    }, 50);

    return () => clearInterval(intervalRef.current);
  }, [active, target, duration]);

  return display;
}

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState('enter');   // enter | reveal | exit
  const [counter, setCounter] = useState(0);
  const [scrambleActive, setScrambleActive] = useState(false);
  const letters = useScramble(TARGET, scrambleActive);

  /* ── Timeline ── */
  useEffect(() => {
    // Phase 1: show loader panel, start scramble & counter
    const t1 = setTimeout(() => {
      setScrambleActive(true);
    }, 300);

    // Tick counter 0→100 over 2.2 s
    let frame = 0;
    const totalFrames = 88; // ~25fps × 3.5s
    const counterInterval = setInterval(() => {
      frame++;
      // Ease-out curve for counter
      const eased = Math.min(Math.round(Math.pow(frame / totalFrames, 0.6) * 100), 100);
      setCounter(eased);
      if (frame >= totalFrames) clearInterval(counterInterval);
    }, 40);

    // Phase 2: curtain slides out
    const t2 = setTimeout(() => setPhase('exit'), 3200);

    // Phase 3: notify parent
    const t3 = setTimeout(() => onComplete?.(), 4000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearInterval(counterInterval);
    };
  }, [onComplete]);

  /* ── Curtain panel variants ── */
  const topPanel = {
    initial: { y: 0 },
    exit: {
      y: '-100%',
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };
  const bottomPanel = {
    initial: { y: 0 },
    exit: {
      y: '100%',
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="preloader-root"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          {/* ── Top Curtain ── */}
          <motion.div
            variants={topPanel}
            initial="initial"
            animate={phase === 'exit' ? 'exit' : 'initial'}
            onAnimationComplete={() => phase === 'exit' && setPhase('done')}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: '#000',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingBottom: '2px',
            }}
          >
            {/* Name scramble */}
            <div
              style={{
                display: 'flex',
                gap: '0.04em',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(5rem, 14vw, 12rem)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: '#fff',
                userSelect: 'none',
              }}
            >
              {letters.map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* ── Bottom Curtain ── */}
          <motion.div
            variants={bottomPanel}
            initial="initial"
            animate={phase === 'exit' ? 'exit' : 'initial'}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: '#000',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              paddingTop: '2px',
            }}
          >
            {/* Thin separator line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                height: '1px',
                background: 'rgba(255,255,255,0.15)',
                transformOrigin: 'left',
              }}
            />

            {/* Bottom row: subtitle + counter */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: '1.5rem clamp(1.5rem, 5vw, 4rem)',
                boxSizing: 'border-box',
              }}
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 'clamp(0.6rem, 1.2vw, 0.85rem)',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.4)',
                }}
              >
                Developer &amp; Security Analyst
              </motion.span>

              <motion.span
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 'clamp(0.6rem, 1.2vw, 0.85rem)',
                  letterSpacing: '0.15em',
                  color: 'rgba(255,255,255,0.4)',
                }}
              >
                {String(counter).padStart(3, '0')}%
              </motion.span>
            </div>
          </motion.div>

          {/* ── Centre divider line (expands left & right) ── */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: '1px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                height: '1px',
                background: 'rgba(255,255,255,0.08)',
                transformOrigin: 'center',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
