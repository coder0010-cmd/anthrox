import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EmeraldLightCanvas } from '../hero/EmeraldLightCanvas';
import { EcosystemMap } from '../ecosystem/EcosystemMap';
import { DIVISIONS } from '../../data/divisions';
import { REAL_PROJECTS } from '../../data/projects';
import { ANNOUNCEMENTS, RESEARCH_DOMAINS } from '../../data/research';
import { useRouter } from '../../context/RouterContext';

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55, ease: 'easeOut' as const },
};

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const featured = [
    REAL_PROJECTS.find((p) => p.slug === 'aetheron'),
    REAL_PROJECTS.find((p) => p.slug === 'nexora'),
    REAL_PROJECTS.find((p) => p.slug === 'aerion'),
    REAL_PROJECTS.find((p) => p.slug === 'silicon-universe'),
    REAL_PROJECTS.find((p) => p.slug === 'quantum'),
    REAL_PROJECTS.find((p) => p.slug === 'helix'),
  ].filter(Boolean);

  return (
    <div className="overflow-x-clip">
      {/* 1. FULL-SCREEN CINEMATIC HERO */}
      <section className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden border-b border-[#F1F5F2]/8 bg-[#030504] pt-20">
        <div className="absolute inset-0 z-0">
          <EmeraldLightCanvas />
        </div>

        {/* Soft void scrim ensuring ultra-crisp white typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(100deg, rgba(3,5,4,0.86) 0%, rgba(3,5,4,0.52) 45%, rgba(3,5,4,0.22) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32"
          style={{
            background: 'linear-gradient(to top, rgba(3,5,4,1) 0%, rgba(3,5,4,0) 100%)',
          }}
        />

        {/* Top subtle marker */}
        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 pt-6 font-mono text-[10px] tracking-[0.26em] text-[#929D96] uppercase sm:px-6 lg:px-10">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16C784]" />
            <span>ANTHROX GROUP</span>
          </span>
          <span className="hidden sm:inline">SIX ESTABLISHED DIVISIONS</span>
        </div>

        {/* Hero Typography */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
          <div className="max-w-4xl space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="font-mono text-[11px] tracking-[0.28em] text-[#55E6A5] uppercase"
            >
              Humanity&apos;s Mind. Tomorrow&apos;s World.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-[#F1F5F2]"
            >
              THE FUTURE IS BUILT{' '}
              <span className="text-[#16C784]">THROUGH EXPLORATION.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="max-w-xl text-[15px] leading-relaxed text-[#929D96] sm:text-[17px]"
            >
              Global technology and innovation group uniting six independent divisions across
              software, communication, engineering, artificial intelligence, life sciences, and
              human studies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 rounded-sm bg-[#16C784] px-6 py-3.5 text-[13px] font-semibold tracking-wide text-[#030504] transition-colors hover:bg-[#55E6A5]"
              >
                <span>Explore ANTHROX</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/divisions')}
                className="inline-flex items-center gap-2 rounded-sm border border-[#F1F5F2]/22 bg-[#070B09]/80 px-6 py-3.5 text-[13px] font-medium tracking-wide text-[#F1F5F2] transition-colors hover:border-[#16C784]/60"
              >
                <span>Discover Our Divisions</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Bottom discrete founder & scroll ledger */}
        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pb-7 font-mono text-[10px] tracking-[0.2em] text-[#929D96] uppercase sm:px-6 lg:px-10">
          <span>Founded by Abhishek Jha</span>
          <span className="text-[#16C784]">01 — 06 // Ecosystem Active</span>
        </div>
      </section>

      {/* 2. ABOUT OVERVIEW */}
      <motion.section
        {...reveal}
        className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-10"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
              About ANTHROX
            </div>
            <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-[#F1F5F2] sm:text-4xl">
              One parent organisation. Six independent disciplines.
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-7">
            <p className="text-[16px] leading-relaxed text-[#929D96]">
              ANTHROX connects software platforms, communication research, physical engineering
              laboratories, intelligent agent systems, molecular biology, and human behavioural
              studies under one structured umbrella — while preserving every project as its own
              independent codebase.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F1F5F2]/8 pt-5">
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#F1F5F2] uppercase">
                Founded by Abhishek Jha
              </span>
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#55E6A5] uppercase hover:text-[#F1F5F2]"
              >
                <span>Mission &amp; Philosophy</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="ax-luminous-rule mx-auto h-px max-w-[1440px] opacity-40" />

      {/* 3. SIX ESTABLISHED DIVISIONS */}
      <motion.section
        {...reveal}
        className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
              Structure
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1F5F2] sm:text-4xl">
              Six Established Divisions
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/divisions')}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#929D96] uppercase hover:text-[#55E6A5]"
          >
            <span>All Divisions</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => navigate(`/divisions/${d.id}`)}
              className="group ax-card flex flex-col justify-between gap-6 rounded-sm p-6 text-left"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#16C784]">
                    {d.number}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#929D96] transition-colors group-hover:text-[#55E6A5]" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#F1F5F2] transition-colors group-hover:text-[#55E6A5]">
                  {d.name}
                </h3>
                <p className="font-mono text-[10.5px] text-[#55E6A5]/85">{d.sector}</p>
                <p className="text-[13px] leading-relaxed text-[#929D96]">{d.summary}</p>
              </div>
              <div className="border-t border-[#F1F5F2]/8 pt-3 font-mono text-[10px] tracking-wider text-[#929D96] uppercase">
                {d.highlights[0]?.value}
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      {/* 4. INTERACTIVE ECOSYSTEM MAP */}
      <motion.section
        {...reveal}
        className="border-y border-[#F1F5F2]/8 bg-[#070B09] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
              Ecosystem Architecture
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1F5F2] sm:text-4xl">
              Connected Under ANTHROX
            </h2>
            <p className="mt-2.5 text-[14px] text-[#929D96]">
              Select any division node below to inspect its mandate and independently maintained
              projects.
            </p>
          </div>
          <EcosystemMap />
        </div>
      </motion.section>

      {/* 5. SELECTED REAL PROJECTS */}
      <motion.section
        {...reveal}
        className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
              Verified Portfolio
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1F5F2] sm:text-4xl">
              Independent Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#929D96] uppercase hover:text-[#55E6A5]"
          >
            <span>All {REAL_PROJECTS.length} Projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((proj) => {
            if (!proj) return null;
            return (
              <div key={proj.slug} className="group ax-card flex flex-col overflow-hidden rounded-sm">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#030504]">
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.name}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="ax-subtle-grid flex h-full items-center justify-center">
                      <span className="font-mono text-[12px] tracking-[0.24em] text-[#16C784]">
                        {proj.code}
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030504]/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-xs border border-[#16C784]/40 bg-[#030504]/90 px-2 py-0.5 font-mono text-[10px] text-[#55E6A5]">
                    {proj.code}
                  </span>
                  <span className="absolute top-3 right-3 rounded-xs border border-[#F1F5F2]/14 bg-[#030504]/90 px-2 py-0.5 font-mono text-[9.5px] text-[#F1F5F2]">
                    {proj.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F1F5F2]">
                      {proj.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13px] text-[#929D96]">
                      {proj.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 border-t border-[#F1F5F2]/8 pt-3 font-mono text-[11px]">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#55E6A5] hover:text-[#F1F5F2]"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={proj.repoUrl}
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
            );
          })}
        </div>
      </motion.section>

      {/* 6. RESEARCH + UPDATES PREVIEW */}
      <motion.section
        {...reveal}
        className="border-t border-[#F1F5F2]/8 bg-[#070B09] py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
              Research Disciplines
            </div>
            <h2 className="mb-6 font-display text-2xl font-semibold text-[#F1F5F2] sm:text-3xl">
              Eight Active Domains
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {RESEARCH_DOMAINS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => navigate('/research')}
                  className="ax-card rounded-sm p-3.5 text-left transition-colors hover:border-[#16C784]/45"
                >
                  <div className="font-mono text-[9.5px] text-[#16C784]">{r.code}</div>
                  <div className="mt-0.5 text-[13.5px] font-medium text-[#F1F5F2]">{r.title}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
              Verified Updates
            </div>
            <h2 className="mb-6 font-display text-2xl font-semibold text-[#F1F5F2] sm:text-3xl">
              Recent Releases
            </h2>
            <div className="space-y-3">
              {ANNOUNCEMENTS.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate('/news')}
                  className="ax-card block w-full rounded-sm p-4 text-left"
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#55E6A5]">{item.category}</span>
                    <span className="text-[#929D96]">{item.date}</span>
                  </div>
                  <div className="mt-1 text-[14px] font-medium text-[#F1F5F2]">{item.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
