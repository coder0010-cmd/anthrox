import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ANNOUNCEMENTS } from '../../data/research';
import { getDivisionById } from '../../data/divisions';

export const NewsPage: React.FC = () => (
  <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6 lg:px-10">
    <div className="mb-12 max-w-2xl">
      <div className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
        Announcements &amp; Releases
      </div>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F1F5F2] sm:text-5xl">
        News &amp; Updates
      </h1>
      <p className="mt-3 text-[15px] text-[#929D96]">
        Factual release notes and ecosystem milestones directly verified from public repositories.
        No press speculation or fabricated announcements.
      </p>
    </div>

    <div className="max-w-4xl space-y-5">
      {ANNOUNCEMENTS.map((item) => {
        const div = getDivisionById(item.division);
        return (
          <article key={item.id} className="ax-card space-y-3 rounded-sm p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
              <div className="flex items-center gap-3">
                <span className="rounded-xs border border-[#16C784]/40 bg-[#030504] px-2 py-0.5 text-[#55E6A5] uppercase">
                  {item.category}
                </span>
                <span className="text-[#929D96]">{div?.name ?? item.division}</span>
              </div>
              <span className="text-[#929D96]">{item.date}</span>
            </div>

            <h2 className="font-display text-xl font-semibold text-[#F1F5F2] sm:text-2xl">
              {item.title}
            </h2>
            <p className="text-[14px] leading-relaxed text-[#929D96]">{item.summary}</p>

            {item.link && (
              <a
                href={item.link}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] text-[#16C784] hover:text-[#55E6A5]"
              >
                <span>Open Release Link</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </article>
        );
      })}
    </div>
  </div>
);
