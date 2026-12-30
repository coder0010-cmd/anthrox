import React from 'react';
import { RESEARCH_DOMAINS } from '../../data/research';
import type { ResearchDomain } from '../../types/anthrox';

const MiniDiagram: React.FC<{ kind: ResearchDomain['diagramType'] }> = ({ kind }) => {
  if (kind === 'neural') {
    return (
      <svg viewBox="0 0 180 64" className="h-14 w-full" aria-hidden="true">
        <line x1="20" y1="16" x2="90" y2="32" stroke="#16C784" strokeOpacity="0.45" />
        <line x1="20" y1="48" x2="90" y2="32" stroke="#16C784" strokeOpacity="0.45" />
        <line x1="90" y1="32" x2="160" y2="18" stroke="#55E6A5" strokeOpacity="0.55" />
        <line x1="90" y1="32" x2="160" y2="46" stroke="#55E6A5" strokeOpacity="0.55" />
        {[
          [20, 16],
          [20, 48],
          [90, 32],
          [160, 18],
          [160, 46],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 2 ? 4.5 : 3}
            fill={i === 2 ? '#55E6A5' : '#0B100D'}
            stroke="#16C784"
          />
        ))}
      </svg>
    );
  }
  if (kind === 'orbit') {
    return (
      <svg viewBox="0 0 180 64" className="h-14 w-full" aria-hidden="true">
        <ellipse cx="90" cy="32" rx="64" ry="18" fill="none" stroke="#16C784" strokeOpacity="0.5" />
        <ellipse cx="90" cy="32" rx="34" ry="11" fill="none" stroke="#55E6A5" strokeOpacity="0.35" />
        <circle cx="90" cy="32" r="4" fill="#F1F5F2" />
        <circle cx="144" cy="23" r="3" fill="#55E6A5" />
      </svg>
    );
  }
  if (kind === 'wave') {
    return (
      <svg viewBox="0 0 180 64" className="h-14 w-full" aria-hidden="true">
        <path d="M10 32 Q 35 6, 60 32 T 110 32 T 160 32" fill="none" stroke="#55E6A5" strokeWidth="1.5" />
        <path d="M10 32 Q 35 58, 60 32 T 110 32 T 160 32" fill="none" stroke="#16C784" strokeOpacity="0.4" />
      </svg>
    );
  }
  if (kind === 'helix') {
    return (
      <svg viewBox="0 0 180 64" className="h-14 w-full" aria-hidden="true">
        <path d="M15 20 Q 50 50, 90 20 T 165 20" fill="none" stroke="#16C784" strokeWidth="1.4" />
        <path d="M15 44 Q 50 14, 90 44 T 165 44" fill="none" stroke="#55E6A5" strokeOpacity="0.7" />
        {[30, 56, 82, 108, 134, 154].map((x) => (
          <line key={x} x1={x} y1="22" x2={x} y2="42" stroke="rgba(241,245,242,0.22)" />
        ))}
      </svg>
    );
  }
  if (kind === 'circuit') {
    return (
      <svg viewBox="0 0 180 64" className="h-14 w-full" aria-hidden="true">
        <path d="M16 44 H54 V20 H112 V44 H164" fill="none" stroke="#16C784" strokeWidth="1.4" />
        <rect x="74" y="12" width="22" height="16" fill="#0B100D" stroke="#55E6A5" />
        <circle cx="16" cy="44" r="2.5" fill="#F1F5F2" />
        <circle cx="164" cy="44" r="2.5" fill="#55E6A5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 64" className="h-14 w-full" aria-hidden="true">
      <polygon points="30,48 64,16 98,48" fill="none" stroke="#16C784" strokeOpacity="0.6" />
      <polygon points="82,48 116,16 150,48" fill="none" stroke="#55E6A5" strokeOpacity="0.5" />
      <line x1="64" y1="16" x2="116" y2="16" stroke="#F1F5F2" strokeOpacity="0.35" />
    </svg>
  );
};

export const ResearchPage: React.FC = () => (
  <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6 lg:px-10">
    <div className="mb-12 max-w-2xl">
      <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
        Cross-Discipline Research
      </div>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F1F5F2] sm:text-5xl">
        Research
      </h1>
      <p className="mt-3 text-[15px] text-[#929D96]">
        Core scientific domains studied across ANTHROX’s interactive web laboratories — paired with
        foundational equations and reference frameworks.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {RESEARCH_DOMAINS.map((r) => (
        <article key={r.id} className="ax-card flex flex-col justify-between gap-4 rounded-sm p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#16C784]">
              <span>{r.code}</span>
            </div>
            <div className="rounded-sm border border-[#F1F5F2]/8 bg-[#030504] px-3 py-2">
              <MiniDiagram kind={r.diagramType} />
            </div>
            <h2 className="font-display text-xl font-medium text-[#F1F5F2]">{r.title}</h2>
            <p className="text-[13px] leading-relaxed text-[#929D96]">{r.summary}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {r.focusAreas.map((fa) => (
                <span
                  key={fa}
                  className="rounded-xs border border-[#F1F5F2]/8 bg-[#030504] px-2 py-0.5 font-mono text-[9.5px] text-[#929D96]"
                >
                  {fa}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#F1F5F2]/8 pt-3 font-mono text-[10.5px] text-[#55E6A5]">
            {r.referenceConcept}
          </div>
        </article>
      ))}
    </div>
  </div>
);
