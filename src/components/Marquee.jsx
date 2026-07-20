import React from 'react';

const row1 = [
  "DEVELOPER", "SECURITY ANALYST", "ETHICAL HACKER",
  "BUG BOUNTY HUNTER", "REACT", "PYTHON CODER",
];

const row2 = [
  { name: "React",       slug: "react",       hex: "61DAFB" },
  { name: "Node.js",     slug: "nodedotjs",   hex: "5FA04E" },
  { name: "Django",      slug: "django",      hex: "092E20" },
  { name: "MongoDB",     slug: "mongodb",     hex: "47A248" },
  { name: "PostgreSQL",  slug: "postgresql",  hex: "4169E1" },
  { name: "Docker",      slug: "docker",      hex: "2496ED" },
  { name: "Linux",       slug: "linux",       hex: "000000" },
  { name: "Python",      slug: "python",      hex: "3776AB" },
  { name: "TypeScript",  slug: "typescript",  hex: "3178C6" },
];

const GAP = 64; // px

export default function Marquee() {
  return (
    <section
      style={{
        overflow: 'hidden',
        background: '#fff',
        borderTop: '1px solid #e5e5e5',
        borderBottom: '1px solid #e5e5e5',
        padding: '10px 0',
      }}
    >
      {/* ── Row 1: text scrolls left ── */}
      <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: `${GAP}px`,
            animation: 'marquee-scroll-left 22s linear infinite',
            willChange: 'transform',
          }}
        >
          {[...row1, ...row1, ...row1, ...row1].map((item, i) => (
            <React.Fragment key={i}>
              <span
                className="font-bebas text-4xl md:text-6xl tracking-tight"
                style={{ color: '#000', opacity: 0.9 }}
              >
                {item}
              </span>
              <span style={{ color: '#bbb', fontSize: '0.45rem' }}>●</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── Row 2: icons + names scroll right ── */}
      <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', marginTop: '6px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: `${GAP}px`,
            animation: 'marquee-scroll-right 22s linear infinite',
            willChange: 'transform',
          }}
        >
          {[...row2, ...row2, ...row2, ...row2].map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <img
                src={`https://cdn.simpleicons.org/${item.slug}/${item.hex}`}
                alt={item.name}
                style={{
                  width: 22,
                  height: 22,
                  pointerEvents: 'none',
                  userSelect: 'none',
                  flexShrink: 0,
                }}
                draggable={false}
              />
              <span
                className="font-mono"
                style={{ fontSize: '11px', color: '#555', textTransform: 'uppercase', letterSpacing: '0.08em' }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
