import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { DIVISIONS, getDivisionById } from '../../data/divisions';
import { getProjectsByDivision } from '../../data/projects';
import { useRouter } from '../../context/RouterContext';

export const DivisionsPage: React.FC = () => {
  const { route, navigate } = useRouter();
  const active = route.param ? getDivisionById(route.param) : undefined;

  if (active) {
    const projects = getProjectsByDivision(active.id);
    return (
      <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav
          className="mb-8 flex items-center gap-2 font-mono text-[11px] text-[#929D96]"
          aria-label="Breadcrumb"
        >
          <button type="button" onClick={() => navigate('/')} className="hover:text-[#55E6A5]">
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button
            type="button"
            onClick={() => navigate('/divisions')}
            className="hover:text-[#55E6A5]"
          >
            Divisions
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#F1F5F2]">{active.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <span className="tracking-[0.22em] text-[#16C784]">DIVISION {active.number}</span>
              <span className="rounded-xs border border-[#16C784]/40 bg-[#070B09] px-2 py-0.5 text-[10px] text-[#55E6A5] uppercase">
                {active.status}
              </span>
            </div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F1F5F2] sm:text-5xl">
              {active.name}
            </h1>
            <p className="font-mono text-[12px] text-[#55E6A5]">{active.sector}</p>
            <p className="text-[16px] leading-relaxed text-[#929D96]">{active.overview}</p>

            {active.statusNote && (
              <div className="rounded-sm border border-[#F1F5F2]/12 bg-[#070B09] px-4 py-3 font-mono text-[11px] text-[#929D96]">
                {active.statusNote}
              </div>
            )}

            <button
              type="button"
              onClick={() => navigate('/divisions')}
              className="inline-flex items-center gap-2 text-[13px] text-[#929D96] hover:text-[#55E6A5]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Six Divisions</span>
            </button>
          </div>

          <div className="ax-card space-y-5 rounded-sm p-6 lg:col-span-5">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#16C784] uppercase">
              Division Mandate
            </div>
            <ul className="space-y-2.5">
              {active.mandate.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-[13.5px] text-[#F1F5F2]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16C784]" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 gap-3 border-t border-[#F1F5F2]/8 pt-4 sm:grid-cols-3 lg:grid-cols-1">
              {active.highlights.map((h) => (
                <div key={h.label} className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="text-[#929D96]">{h.label}</span>
                  <span className="font-mono text-[#55E6A5]">{h.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dedicated ANTHROX AI Agent Roster (ORION, AXIOM, SCAR + 18 Subagents) */}
        {active.keyAgents && (
          <section className="mt-14">
            <div className="mb-6">
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#16C784] uppercase">
                Three Main Agents · Eighteen Security Subagents
              </div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F2] sm:text-3xl">
                Established Agent Architecture
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {active.keyAgents.map((agent) => (
                <div key={agent.name} className="ax-card space-y-3 rounded-sm p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-semibold tracking-wider text-[#F1F5F2]">
                      {agent.name}
                    </span>
                    <span className="rounded-xs border border-[#16C784]/35 bg-[#030504] px-2 py-0.5 font-mono text-[9.5px] text-[#55E6A5]">
                      {agent.status}
                    </span>
                  </div>
                  <p className="font-mono text-[10.5px] text-[#16C784]">{agent.fullForm}</p>
                  <p className="text-[13px] leading-relaxed text-[#929D96]">{agent.note}</p>
                </div>
              ))}
            </div>

            {active.subagentNote && (
              <div className="mt-5 rounded-sm border border-[#16C784]/25 bg-[#070B09] p-5">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#55E6A5] uppercase">
                  18 Defensive Security Subagents
                </div>
                <p className="mt-1.5 text-[13px] text-[#929D96]">{active.subagentNote}</p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { layer: 'Entry Layer', count: '4 Subagents' },
                    { layer: 'WAF Layer', count: '6 Subagents' },
                    { layer: 'AI Guard Layer', count: '4 Subagents' },
                    { layer: 'Auth & Supply', count: '4 Subagents' },
                  ].map((l) => (
                    <div
                      key={l.layer}
                      className="rounded-sm border border-[#F1F5F2]/8 bg-[#030504] p-3"
                    >
                      <div className="font-mono text-[10px] text-[#929D96] uppercase">{l.layer}</div>
                      <div className="mt-1 font-mono text-[13px] text-[#F1F5F2]">{l.count}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Division Projects */}
        <section className="mt-16">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#16C784] uppercase">
                Independent Repositories
              </div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F5F2]">
                {active.shortName} Projects ({projects.length})
              </h2>
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="ax-card rounded-sm p-8 text-center">
              <p className="text-[14px] text-[#929D96]">
                No public repositories have been released under {active.name} yet. This division is
                maintained in planning without fabricated product listings.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <div key={p.slug} className="group ax-card flex flex-col overflow-hidden rounded-sm">
                  <div className="relative aspect-[16/10] bg-[#030504]">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="ax-subtle-grid flex h-full items-center justify-center font-mono text-[12px] tracking-[0.24em] text-[#16C784]">
                        {p.code}
                      </div>
                    )}
                    <span className="absolute top-3 right-3 rounded-xs border border-[#F1F5F2]/14 bg-[#030504]/90 px-2 py-0.5 font-mono text-[9.5px] text-[#55E6A5]">
                      {p.status}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F1F5F2]">
                        {p.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[#929D96]">{p.summary}</p>
                      {p.credits && (
                        <p className="mt-2 font-mono text-[10px] text-[#55E6A5]">{p.credits}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 border-t border-[#F1F5F2]/8 pt-3 font-mono text-[11px]">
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
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6 lg:px-10">
      <div className="mb-12 max-w-2xl">
        <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
          Group Directory
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F1F5F2] sm:text-5xl">
          Six Established Divisions
        </h1>
        <p className="mt-3 text-[15px] text-[#929D96]">
          Each division carries its own technical mandate, visual focus, and independent codebase
          lineage.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {DIVISIONS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => navigate(`/divisions/${d.id}`)}
            className="group ax-card flex flex-col justify-between gap-6 rounded-sm p-7 text-left"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="tracking-[0.2em] text-[#16C784]">{d.number}</span>
                <span className="text-[10px] text-[#929D96] uppercase">{d.status}</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#F1F5F2] group-hover:text-[#55E6A5]">
                {d.name}
              </h2>
              <p className="font-mono text-[11px] text-[#55E6A5]/85">{d.sector}</p>
              <p className="text-[13.5px] leading-relaxed text-[#929D96]">{d.overview}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#F1F5F2]/8 pt-4 font-mono text-[11px] text-[#55E6A5]">
              <span>Explore Division</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
