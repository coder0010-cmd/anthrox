import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DIVISIONS } from '../../data/divisions';
import { getProjectsByDivision } from '../../data/projects';
import { useRouter } from '../../context/RouterContext';
import { AnthroxMark } from '../brand/AnthroxLogo';

export const EcosystemMap: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedId, setSelectedId] = useState(DIVISIONS[0].id);

  const active = DIVISIONS.find((d) => d.id === selectedId) ?? DIVISIONS[0];
  const divProjects = getProjectsByDivision(active.id);

  const cx = 300;
  const cy = 240;
  const rx = 206;
  const ry = 166;

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      {/* Interactive SVG Constellation */}
      <div className="ax-card relative overflow-hidden rounded-sm p-4 sm:p-6 lg:col-span-7">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#929D96] uppercase">
          <span>Interactive Ecosystem Topology</span>
          <span className="text-[#16C784]">Select Any Division</span>
        </div>

        <svg
          viewBox="0 0 600 480"
          className="h-auto w-full select-none"
          role="img"
          aria-label="ANTHROX Interactive Ecosystem Map connecting six divisions"
        >
          <defs>
            <radialGradient id="axCenterGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#16C784" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#16C784" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#030504" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx={cx} cy={cy} r="220" fill="url(#axCenterGlow)" />
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="rgba(241,245,242,0.08)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx="108"
            ry="88"
            fill="none"
            stroke="rgba(22,199,132,0.16)"
            strokeWidth="1"
          />

          {/* Connecting lines from center to divisions */}
          {DIVISIONS.map((d) => {
            const rad = (d.ecosystemAngle * Math.PI) / 180;
            const nx = cx + Math.cos(rad) * rx;
            const ny = cy + Math.sin(rad) * ry;
            const isSelected = d.id === selectedId;
            return (
              <line
                key={`line-${d.id}`}
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke={isSelected ? '#55E6A5' : 'rgba(22,199,132,0.22)'}
                strokeWidth={isSelected ? 1.8 : 1}
              />
            );
          })}

          {/* Center ANTHROX Node */}
          <g transform={`translate(${cx - 46}, ${cy - 46})`}>
            <circle cx="46" cy="46" r="46" fill="#070B09" stroke="#16C784" strokeWidth="1.6" />
            <circle
              cx="46"
              cy="46"
              r="38"
              fill="none"
              stroke="rgba(85,230,165,0.25)"
              strokeWidth="1"
            />
            <foreignObject x="28" y="16" width="36" height="36">
              <AnthroxMark className="h-9 w-9" />
            </foreignObject>
            <text
              x="46"
              y="66"
              textAnchor="middle"
              fill="#F1F5F2"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2"
            >
              ANTHROX
            </text>
          </g>

          {/* 6 Division Orbit Nodes */}
          {DIVISIONS.map((d) => {
            const rad = (d.ecosystemAngle * Math.PI) / 180;
            const nx = cx + Math.cos(rad) * rx;
            const ny = cy + Math.sin(rad) * ry;
            const isSelected = d.id === selectedId;
            return (
              <g
                key={d.id}
                transform={`translate(${nx}, ${ny})`}
                onClick={() => setSelectedId(d.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${d.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(d.id);
                  }
                }}
              >
                <rect
                  x="-64"
                  y="-24"
                  width="128"
                  height="48"
                  rx="2"
                  fill={isSelected ? '#0F221A' : '#070B09'}
                  stroke={isSelected ? '#55E6A5' : 'rgba(241,245,242,0.16)'}
                  strokeWidth={isSelected ? 1.5 : 1}
                />
                <text
                  x="0"
                  y="-6"
                  textAnchor="middle"
                  fill="#16C784"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.6"
                >
                  {d.number}
                </text>
                <text
                  x="0"
                  y="11"
                  textAnchor="middle"
                  fill="#F1F5F2"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {d.shortName}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Accessible quick buttons for small screens */}
        <div className="mt-4 flex flex-wrap gap-1.5 lg:hidden">
          {DIVISIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedId(d.id)}
              className={`rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase ${
                d.id === selectedId
                  ? 'border-[#16C784] bg-[#0B100D] text-[#55E6A5]'
                  : 'border-[#F1F5F2]/10 bg-[#030504] text-[#929D96]'
              }`}
            >
              {d.number} {d.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Division Inspector */}
      <div className="ax-card space-y-5 rounded-sm p-6 sm:p-7 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#16C784]">
            DIVISION {active.number}
          </span>
          <span className="rounded-xs border border-[#16C784]/35 bg-[#030504] px-2 py-0.5 font-mono text-[9.5px] tracking-wider text-[#55E6A5] uppercase">
            {active.status}
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-semibold text-[#F1F5F2] sm:text-3xl">
            {active.name}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-[#55E6A5]">{active.sector}</p>
        </div>

        <p className="text-[14px] leading-relaxed text-[#929D96]">{active.overview}</p>

        {active.statusNote && (
          <div className="rounded-sm border border-[#F1F5F2]/10 bg-[#030504] px-3.5 py-2.5 font-mono text-[11px] text-[#929D96]">
            {active.statusNote}
          </div>
        )}

        <div className="space-y-2 border-t border-[#F1F5F2]/8 pt-4">
          <div className="font-mono text-[10px] tracking-[0.18em] text-[#929D96] uppercase">
            Verified Projects ({divProjects.length})
          </div>
          {divProjects.length === 0 ? (
            <p className="text-[12px] text-[#929D96]">
              No public repositories published for this division yet.
            </p>
          ) : (
            <div className="space-y-1.5">
              {divProjects.map((p) => (
                <a
                  key={p.slug}
                  href={p.liveUrl ?? p.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-sm border border-[#F1F5F2]/8 bg-[#030504] px-3 py-2 transition-colors hover:border-[#16C784]/45"
                >
                  <div>
                    <div className="text-[13px] font-medium text-[#F1F5F2] group-hover:text-[#55E6A5]">
                      {p.name}
                    </div>
                    <div className="font-mono text-[9.5px] text-[#929D96]">{p.status}</div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#929D96] group-hover:text-[#16C784]" />
                </a>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate(`/divisions/${active.id}`)}
          className="inline-flex items-center gap-2 rounded-sm bg-[#16C784] px-5 py-2.5 text-[13px] font-semibold text-[#030504] transition-colors hover:bg-[#55E6A5]"
        >
          <span>Open {active.shortName} Division</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
