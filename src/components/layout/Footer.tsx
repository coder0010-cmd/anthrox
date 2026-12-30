import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { DIVISIONS } from '../../data/divisions';
import { AnthroxMark } from '../brand/AnthroxLogo';

const ECOSYSTEM_LINKS = [
  { label: 'NEXORA', href: 'https://coder0010-cmd.github.io/nexora/' },
  { label: 'AETHERON', href: 'https://coder0010-cmd.github.io/aetheron/' },
  { label: 'AERION', href: 'https://coder0010-cmd.github.io/aerion/' },
  { label: 'HELIX Bio-AI', href: 'https://coder0010-cmd.github.io/helix/' },
  { label: 'A.T.L.A.S.', href: 'https://coder0010-cmd.github.io/atlas/' },
  { label: 'VITALIS', href: 'https://coder0010-cmd.github.io/vitalis/' },
  { label: 'QUANTUM', href: 'https://coder0010-cmd.github.io/quantum/' },
  { label: 'ALCHEMY', href: 'https://coder0010-cmd.github.io/alchemy/' },
  { label: 'Portfolio', href: 'https://coder0010-cmd.github.io/abhishek-jha-portfolio/' },
];

export const Footer: React.FC = () => {
  const { navigate, openAxiom } = useRouter();
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="mt-24 border-t border-[#F1F5F2]/8 bg-[#030504]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="space-y-4 lg:col-span-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center gap-2.5"
              >
                <AnthroxMark className="h-6 w-6" />
                <span className="font-display text-[16px] font-semibold tracking-[0.28em] text-[#F1F5F2]">
                  ANTHROX
                </span>
              </button>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#16C784] uppercase">
                Humanity&apos;s Mind. Tomorrow&apos;s World.
              </p>
              <p className="max-w-sm text-[13px] leading-relaxed text-[#929D96]">
                Parent organisation connecting six independent divisions spanning software,
                communication, engineering, artificial intelligence (AXIOM live · ORION,
                SYNAPSE &amp; SOVEREIGN private), life sciences, and human studies.
              </p>
              <button
                type="button"
                onClick={() => openAxiom()}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#16C784]/45 bg-[#16C784]/10 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.14em] text-[#55E6A5] uppercase transition-colors hover:bg-[#16C784] hover:text-[#030504]"
              >
                <Sparkles className="h-3 w-3" />
                <span>Launch AXIOM Console</span>
              </button>
            </div>

            {/* Divisions */}
            <div className="space-y-3 lg:col-span-3">
              <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#F1F5F2] uppercase">
                Divisions
              </h3>
              <ul className="space-y-2">
                {DIVISIONS.map((d) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => navigate(`/divisions/${d.id}`)}
                      className="text-left text-[13px] text-[#929D96] transition-colors hover:text-[#55E6A5]"
                    >
                      <span className="mr-1.5 font-mono text-[10px] text-[#16C784]">
                        {d.number}
                      </span>
                      {d.shortName}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live Ecosystem */}
            <div className="space-y-3 lg:col-span-3">
              <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#F1F5F2] uppercase">
                Live Ecosystem
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {ECOSYSTEM_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-[13px] text-[#929D96] transition-colors hover:text-[#55E6A5]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Group & Legal */}
            <div className="space-y-3 lg:col-span-2">
              <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#F1F5F2] uppercase">
                Group &amp; Legal
              </h3>
              <ul className="space-y-2">
                {[
                  { label: 'About', path: '/about' },
                  { label: 'Projects', path: '/projects' },
                  { label: 'Research', path: '/research' },
                  { label: 'News & Updates', path: '/news' },
                  { label: 'Contact', path: '/contact' },
                ].map((l) => (
                  <li key={l.path}>
                    <button
                      type="button"
                      onClick={() => navigate(l.path)}
                      className="text-[13px] text-[#929D96] transition-colors hover:text-[#55E6A5]"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('privacy')}
                    className="text-[13px] text-[#929D96] transition-colors hover:text-[#55E6A5]"
                  >
                    Privacy Notice
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('terms')}
                    className="text-[13px] text-[#929D96] transition-colors hover:text-[#55E6A5]"
                  >
                    Terms &amp; Scope
                  </button>
                </li>
                <li>
                  <a
                    href="https://github.com/coder0010-cmd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-[#929D96] transition-colors hover:text-[#55E6A5]"
                  >
                    GitHub (@coder0010-cmd)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F1F5F2]/8 pt-6 font-mono text-[11px] text-[#929D96] sm:flex-row sm:items-center">
            <span>© 2026 ANTHROX Global Technology &amp; Innovation Group · AXIOM Integrated</span>
            <span>Founded by Abhishek Jha · Updated Dec 2026</span>
          </div>
        </div>
      </footer>

      {legalTab && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#030504]/85 p-4"
          onClick={() => setLegalTab(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Legal Information"
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#F1F5F2]/14 bg-[#070B09] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-medium text-[#F1F5F2]">
                {legalTab === 'privacy' ? 'Privacy Notice' : 'Terms & Educational Scope'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalTab(null)}
                className="p-1 text-[#929D96] hover:text-[#F1F5F2]"
                aria-label="Close legal dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-[13px] leading-relaxed text-[#929D96]">
              {legalTab === 'privacy'
                ? 'This website operates as a static frontend without tracking cookies or third-party advertising pixels. Inquiries drafted in the contact form remain client-side until you choose to send them through your own mail client or copy the message.'
                : 'Projects linked from ANTHROX remain independent repositories with their own licenses and open-data attributions (such as Z-Anatomy / BodyParts3D CC-BY-SA 4.0 where applicable). Scientific visualizations are educational models, not certified clinical or aerospace artifacts.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
