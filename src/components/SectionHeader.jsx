import React from 'react';

export default function SectionHeader({ number, title }) {
  return (
    <div className="flex items-center gap-4 mb-12 select-none">
      <span className="font-mono text-xs md:text-sm text-neutral-500 font-bold tracking-tight">
        [{number}]
      </span>
      <h2 className="text-base md:text-lg font-bold font-orbitron tracking-[0.15em] uppercase text-white">
        {title}
      </h2>
      <div className="flex-1 h-[1px] bg-border-dark" />
    </div>
  );
}
