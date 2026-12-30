import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DIVISIONS } from '../../data/divisions';
import { REAL_PROJECTS } from '../../data/projects';
import type { DivisionId } from '../../types/anthrox';

export const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | DivisionId>('all');

  const visible =
    filter === 'all' ? REAL_PROJECTS : REAL_PROJECTS.filter((p) => p.division === filter);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6 lg:px-10">
      <div className="mb-10 max-w-2xl">
        <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
          Verified Independent Portfolio
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F1F5F2] sm:text-5xl">
          Projects
        </h1>
        <p className="mt-3 text-[15px] text-[#929D96]">
          Every project below links to its own independent repository and verified deployment
          status. Codebases remain separate across divisions.
        </p>
      </div>

      {/* Division Filter Rail */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`rounded-sm border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
            filter === 'all'
              ? 'border-[#16C784] bg-[#16C784] font-semibold text-[#030504]'
              : 'border-[#F1F5F2]/12 bg-[#070B09] text-[#929D96] hover:border-[#16C784]/45 hover:text-[#F1F5F2]'
          }`}
        >
          All ({REAL_PROJECTS.length})
        </button>
        {DIVISIONS.map((d) => {
          const count = REAL_PROJECTS.filter((p) => p.division === d.id).length;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setFilter(d.id)}
              className={`rounded-sm border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                filter === d.id
                  ? 'border-[#16C784] bg-[#0B100D] text-[#55E6A5]'
                  : 'border-[#F1F5F2]/12 bg-[#070B09] text-[#929D96] hover:border-[#16C784]/45 hover:text-[#F1F5F2]'
              }`}
            >
              {d.shortName} ({count})
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="ax-card rounded-sm p-10 text-center">
          <p className="text-[14px] text-[#929D96]">
            No public repositories have been published for this division yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const div = DIVISIONS.find((d) => d.id === p.division);
            return (
              <article key={p.slug} className="group ax-card flex flex-col overflow-hidden rounded-sm">
                <div className="relative aspect-[16/10] bg-[#030504]">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="ax-subtle-grid flex h-full items-center justify-center font-mono text-[13px] tracking-[0.26em] text-[#16C784]">
                      {p.code}
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030504]/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-xs border border-[#16C784]/40 bg-[#030504]/90 px-2 py-0.5 font-mono text-[10px] text-[#55E6A5]">
                    {p.code}
                  </span>
                  <span className="absolute top-3 right-3 rounded-xs border border-[#F1F5F2]/15 bg-[#030504]/90 px-2 py-0.5 font-mono text-[9.5px] text-[#F1F5F2]">
                    {p.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="font-mono text-[10px] tracking-wider text-[#16C784] uppercase">
                      {div?.name ?? p.division}
                    </div>
                    <h2 className="mt-1 font-display text-xl font-semibold text-[#F1F5F2]">
                      {p.name}
                    </h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#929D96]">{p.summary}</p>
                    {p.credits && (
                      <p className="mt-2 font-mono text-[10px] text-[#55E6A5]">{p.credits}</p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-xs border border-[#F1F5F2]/10 bg-[#030504] px-2 py-0.5 font-mono text-[9.5px] text-[#929D96]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 border-t border-[#F1F5F2]/8 pt-3.5 font-mono text-[11px]">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#55E6A5] hover:text-[#F1F5F2]"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#929D96] hover:text-[#F1F5F2]"
                    >
                      <span>Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
