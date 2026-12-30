import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Sparkles, X } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { DIVISIONS } from '../../data/divisions';
import { AnthroxMark } from '../brand/AnthroxLogo';

const LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Divisions', path: '/divisions', dropdown: true },
  { label: 'Projects', path: '/projects' },
  { label: 'Research', path: '/research' },
  { label: 'News', path: '/news' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const { route, navigate, openAxiom } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [openDrop, setOpenDrop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenDrop(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const go = (path: string) => {
    navigate(path);
    setOpenDrop(false);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-[#030504]/96 border-[#F1F5F2]/10'
          : 'bg-[#030504]/68 border-[#F1F5F2]/6'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand */}
        <button
          type="button"
          onClick={() => go('/')}
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="ANTHROX Home"
        >
          <AnthroxMark className="h-6 w-6 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col items-start leading-none">
            <span className="font-display text-[15px] font-semibold tracking-[0.28em] text-[#F1F5F2]">
              ANTHROX
            </span>
            <span className="mt-0.5 hidden font-mono text-[8.5px] tracking-[0.22em] text-[#929D96] uppercase sm:block">
              Global Technology Group
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {LINKS.map((item) => {
            const active = item.path === '/' ? route.base === '/' : route.base === item.path;
            if (item.dropdown) {
              return (
                <div key={item.path} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDrop((v) => !v)}
                    className={`flex items-center gap-1 px-3 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                      active || openDrop ? 'text-[#55E6A5]' : 'text-[#929D96] hover:text-[#F1F5F2]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${openDrop ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {openDrop && (
                    <div className="absolute top-full left-0 z-50 mt-2 w-[380px] rounded-sm border border-[#F1F5F2]/12 bg-[#070B09] p-2 shadow-2xl">
                      <div className="mb-1 flex items-center justify-between border-b border-[#F1F5F2]/8 px-3 py-1.5">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-[#929D96] uppercase">
                          Six Established Divisions
                        </span>
                        <button
                          type="button"
                          onClick={() => go('/divisions')}
                          className="font-mono text-[10px] tracking-wider text-[#16C784] uppercase hover:text-[#55E6A5]"
                        >
                          Overview →
                        </button>
                      </div>
                      <div className="grid gap-0.5">
                        {DIVISIONS.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => go(`/divisions/${d.id}`)}
                            className="group flex w-full items-start justify-between gap-3 rounded-sm px-3 py-2 text-left transition-colors hover:bg-[#0B100D]"
                          >
                            <div>
                              <div className="text-[13px] font-medium text-[#F1F5F2] group-hover:text-[#55E6A5]">
                                {d.name}
                              </div>
                              <div className="line-clamp-1 text-[11px] text-[#929D96]">{d.sector}</div>
                            </div>
                            <span className="pt-0.5 font-mono text-[10px] text-[#16C784]">
                              {d.number}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className={`relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                  active ? 'text-[#55E6A5]' : 'text-[#929D96] hover:text-[#F1F5F2]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-3 bottom-0.5 left-3 h-[1.5px] bg-[#16C784]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openAxiom()}
            className="hidden items-center gap-1.5 rounded-sm border border-[#16C784]/55 bg-[#16C784]/12 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#55E6A5] uppercase transition-colors hover:bg-[#16C784] hover:text-[#030504] sm:inline-flex"
          >
            <Sparkles className="h-3 w-3" />
            <span>AXIOM</span>
          </button>

          <button
            type="button"
            onClick={() => go('/divisions')}
            className="hidden rounded-sm border border-[#F1F5F2]/16 bg-[#070B09] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#F1F5F2] uppercase transition-colors hover:border-[#16C784]/55 hover:text-[#55E6A5] md:inline-flex"
          >
            Ecosystem
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-sm border border-[#F1F5F2]/14 bg-[#070B09] p-2 text-[#F1F5F2] lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[82svh] overflow-y-auto border-t border-[#F1F5F2]/10 bg-[#030504] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((item) => {
              const active = item.path === '/' ? route.base === '/' : route.base === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => go(item.path)}
                  className={`flex w-full items-center justify-between rounded-sm border px-3 py-2.5 text-left text-[14px] font-medium ${
                    active
                      ? 'border-[#16C784]/40 bg-[#0B100D] text-[#55E6A5]'
                      : 'border-transparent text-[#F1F5F2] hover:bg-[#070B09]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#16C784]" />}
                </button>
              );
            })}
          </div>
          <div className="mt-4 border-t border-[#F1F5F2]/10 pt-4">
            <div className="mb-2 px-3 font-mono text-[10px] tracking-[0.2em] text-[#929D96] uppercase">
              Divisions
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {DIVISIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => go(`/divisions/${d.id}`)}
                  className="rounded-sm border border-[#F1F5F2]/8 bg-[#070B09] px-2.5 py-2 text-left text-[12px] text-[#929D96] hover:border-[#16C784]/45 hover:text-[#F1F5F2]"
                >
                  <span className="mr-1.5 font-mono text-[9px] text-[#16C784]">{d.number}</span>
                  {d.shortName}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
