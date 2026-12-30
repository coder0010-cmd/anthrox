import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe,
  Send,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import {
  AXIOM_FULL_FORM,
  ECOSYSTEM_SITES,
  askAxiom,
  getSavedProxyUrl,
  saveProxyUrl,
  type AxiomActionLink,
  type AxiomHistoryTurn,
  type AxiomLiveContext,
} from '../../data/axiomEngine';
import { getDivisionById } from '../../data/divisions';

interface MessageEntry {
  id: string;
  role: 'user' | 'axiom';
  text: string;
  meta?: string;
  note?: string;
  actions?: AxiomActionLink[];
}

function renderFormatted(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={j} className="font-semibold text-[#F1F5F2]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return (
              <em key={j} className="italic text-[#B6C7BD]">
                {part.slice(1, -1)}
              </em>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={j}
                className="rounded-xs border border-[#F1F5F2]/12 bg-[#030504] px-1.5 py-0.5 font-mono text-[11px] text-[#55E6A5]"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={j}>{part}</span>;
        })}
      </p>
    );
  });
}

const QUICK_PROMPTS = [
  'Main kahan hun?',
  '6 divisions bata',
  'ORION & SOVEREIGN kaun hain?',
  'Abhishek ke projects',
  'AETHERON ke baare mein bata',
  'Life Sciences kya karta hai?',
];

export const AxiomConsoleModal: React.FC = () => {
  const { route, navigate, axiomOpen, setAxiomOpen, axiomInitialPrompt, clearAxiomPrompt } =
    useRouter();

  const [tab, setTab] = useState<'console' | 'context' | 'ecosystem'>('console');
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [proxyInput, setProxyInput] = useState(() => getSavedProxyUrl());
  const [proxyStatus, setProxyStatus] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageEntry[]>([
    {
      id: 'welcome',
      role: 'axiom',
      meta: 'AXIOM Core · ANTHROX Group',
      text: `Main **AXIOM** hoon — **${AXIOM_FULL_FORM}**.\n\nAb **ANTHROX** Global Technology Group ke andar live synced hoon. Saari **6 divisions**, public projects, aur peer AI network (**ORION**, **SCAR**, **SYNAPSE**, **SOVEREIGN**) ke baare mein English ya Hinglish mein kuch bhi puchho!`,
      actions: [
        { label: 'Explore 6 Divisions', route: '/divisions' },
        { label: 'All Projects', route: '/projects' },
        { label: 'Open NEXORA', externalUrl: 'https://coder0010-cmd.github.io/nexora/' },
      ],
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const liveContext = useMemo<AxiomLiveContext>(() => {
    if (route.base === '/divisions' && route.param) {
      const div = getDivisionById(route.param);
      if (div) {
        return {
          route: route.full,
          pageLabel: `${div.number} · ${div.name}`,
          summary: div.summary,
          highlights: div.highlights,
        };
      }
    }
    const labels: Record<string, [string, string]> = {
      '/': ['ANTHROX Command Overview', 'Parent technology group uniting 6 independent divisions founded by Abhishek Jha.'],
      '/about': ['About ANTHROX', 'Group mission, architecture, and founder overview.'],
      '/divisions': ['Divisions Overview', 'All six divisions: NEXORA, BEVARD, AETHERON, ANTHROX AI, Life Sciences, Human Studies.'],
      '/projects': ['Real Projects Directory', 'Live public repositories and interactive 3D engineering/science labs.'],
      '/research': ['Research Archive', 'Cross-division technical and scientific documentation.'],
      '/news': ['News & Ecosystem Updates', 'Latest public milestones across ANTHROX divisions.'],
      '/contact': ['Contact & Collaboration', 'Client-side inquiry composer and official GitHub link.'],
    };
    const [pageLabel, summary] = labels[route.base] ?? ['ANTHROX Portal', 'Global Technology & Innovation Group.'];
    return { route: route.full, pageLabel, summary };
  }, [route.base, route.full, route.param]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAxiomOpen(!axiomOpen);
      } else if (e.key === 'Escape' && axiomOpen) {
        setAxiomOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [axiomOpen, setAxiomOpen]);

  useEffect(() => {
    if (axiomOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [axiomOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const sendQuery = async (textOverride?: string) => {
    const q = (textOverride ?? input).trim();
    if (!q || sending) return;
    setTab('console');
    setInput('');
    const userMsg: MessageEntry = { id: `u-${Date.now()}`, role: 'user', text: q };
    const history: AxiomHistoryTurn[] = messages.slice(-6).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);

    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    const reply = await askAxiom(q, liveContext, history, ctrl.signal);
    setSending(false);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'axiom',
        meta: reply.source === 'axiom-core' ? 'AXIOM Core · Live' : 'AXIOM Local Engine',
        text: reply.text,
        note: reply.note,
        actions: reply.actions,
      },
    ]);
  };

  useEffect(() => {
    if (axiomOpen && axiomInitialPrompt) {
      const prompt = axiomInitialPrompt;
      clearAxiomPrompt();
      void sendQuery(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [axiomOpen, axiomInitialPrompt]);

  const handleAction = (action: AxiomActionLink) => {
    if (action.externalUrl) {
      window.open(action.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (action.route) {
      navigate(action.route);
      setAxiomOpen(false);
    }
  };

  return (
    <>
      {/* Floating AXIOM launcher */}
      {!axiomOpen && (
        <button
          type="button"
          onClick={() => setAxiomOpen(true)}
          className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-sm border border-[#16C784]/55 bg-[#070B09]/92 px-3.5 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#55E6A5] uppercase shadow-[0_0_24px_rgba(22,199,132,0.18)] backdrop-blur-md transition-all hover:bg-[#16C784] hover:text-[#030504] sm:right-6 sm:bottom-6"
          aria-label="Open AXIOM AI Console"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>AXIOM</span>
          <span className="hidden rounded-xs border border-current/30 px-1 text-[9px] opacity-75 sm:inline">
            ⌘K
          </span>
        </button>
      )}

      {axiomOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-end bg-[#030504]/75 p-2 backdrop-blur-xs sm:items-center sm:justify-center sm:p-6"
          onClick={() => setAxiomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="AXIOM AI Console"
        >
          <div
            className="flex h-[88svh] w-full max-w-2xl flex-col overflow-hidden rounded-sm border border-[#16C784]/35 bg-[#060A08] shadow-[0_0_60px_rgba(22,199,132,0.12)] sm:h-[640px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F1F5F2]/10 bg-[#040705] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#16C784]/50 bg-[#16C784]/12 text-[#55E6A5]">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div>
                  <div className="font-mono text-[12px] font-semibold tracking-[0.22em] text-[#F1F5F2]">
                    AXIOM
                  </div>
                  <div className="line-clamp-1 font-mono text-[9.5px] tracking-wider text-[#929D96]">
                    {liveContext.pageLabel}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTab('console')}
                  className={`rounded-xs px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    tab === 'console' ? 'bg-[#16C784] text-[#030504] font-semibold' : 'text-[#929D96] hover:text-[#F1F5F2]'
                  }`}
                >
                  Console
                </button>
                <button
                  type="button"
                  onClick={() => setTab('context')}
                  className={`rounded-xs px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    tab === 'context' ? 'bg-[#16C784] text-[#030504] font-semibold' : 'text-[#929D96] hover:text-[#F1F5F2]'
                  }`}
                >
                  Context
                </button>
                <button
                  type="button"
                  onClick={() => setTab('ecosystem')}
                  className={`rounded-xs px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    tab === 'ecosystem' ? 'bg-[#16C784] text-[#030504] font-semibold' : 'text-[#929D96] hover:text-[#F1F5F2]'
                  }`}
                >
                  Ecosystem
                </button>
                <button
                  type="button"
                  onClick={() => setAxiomOpen(false)}
                  className="ml-1 rounded-xs p-1 text-[#929D96] hover:bg-[#F1F5F2]/8 hover:text-[#F1F5F2]"
                  aria-label="Close AXIOM console"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            {tab === 'console' && (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[90%] rounded-sm border px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          m.role === 'user'
                            ? 'border-[#16C784]/40 bg-[#16C784]/12 text-[#F1F5F2]'
                            : 'border-[#F1F5F2]/10 bg-[#0A100D] text-[#C8D4CE]'
                        }`}
                      >
                        {m.meta && (
                          <div className="mb-1.5 font-mono text-[9.5px] tracking-[0.14em] text-[#55E6A5] uppercase">
                            {m.meta}
                          </div>
                        )}
                        {renderFormatted(m.text)}
                        {m.note && (
                          <div className="mt-2 font-mono text-[10px] text-[#929D96]">{m.note}</div>
                        )}
                        {m.actions && m.actions.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {m.actions.map((a) => (
                              <button
                                key={a.label}
                                type="button"
                                onClick={() => handleAction(a)}
                                className="inline-flex items-center gap-1 rounded-xs border border-[#16C784]/35 bg-[#030504] px-2.5 py-1 font-mono text-[10px] text-[#55E6A5] transition-colors hover:bg-[#16C784] hover:text-[#030504]"
                              >
                                <span>{a.label}</span>
                                {a.externalUrl ? <ArrowUpRight className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {sending && (
                    <div className="font-mono text-[11px] text-[#55E6A5] animate-pulse">
                      AXIOM thinking...
                    </div>
                  )}
                  <div ref={endRef} />
                </div>

                {/* Quick prompts */}
                <div className="flex gap-1.5 overflow-x-auto border-t border-[#F1F5F2]/8 bg-[#040705] px-4 py-2">
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => void sendQuery(qp)}
                      className="shrink-0 rounded-xs border border-[#F1F5F2]/12 bg-[#0A100D] px-2.5 py-1 font-mono text-[10px] text-[#929D96] transition-colors hover:border-[#16C784]/50 hover:text-[#55E6A5]"
                    >
                      {qp}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendQuery();
                  }}
                  className="flex items-center gap-2 border-t border-[#F1F5F2]/10 bg-[#030504] p-3"
                >
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask AXIOM about ANTHROX, divisions, ORION, SCAR, SOVEREIGN..."
                    className="flex-1 rounded-xs border border-[#F1F5F2]/14 bg-[#070B09] px-3 py-2 text-[13px] text-[#F1F5F2] placeholder:text-[#929D96]/70 focus:border-[#16C784] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    className="inline-flex items-center gap-1.5 rounded-xs bg-[#16C784] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#030504] uppercase transition-opacity hover:opacity-90 disabled:opacity-40"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </>
            )}

            {tab === 'context' && (
              <div className="flex-1 space-y-4 overflow-y-auto p-5 text-[13px]">
                <div className="rounded-sm border border-[#F1F5F2]/10 bg-[#0A100D] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#55E6A5] uppercase">
                    <Compass className="h-3.5 w-3.5" />
                    Live View Context
                  </div>
                  <div className="font-display text-base font-medium text-[#F1F5F2]">
                    {liveContext.pageLabel}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#16C784]">{liveContext.route}</div>
                  <p className="mt-2 leading-relaxed text-[#929D96]">{liveContext.summary}</p>
                </div>

                <div className="rounded-sm border border-[#F1F5F2]/10 bg-[#0A100D] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#55E6A5] uppercase">
                    <Settings2 className="h-3.5 w-3.5" />
                    AXIOM Endpoint (Optional Override)
                  </div>
                  <input
                    value={proxyInput}
                    onChange={(e) => setProxyInput(e.target.value)}
                    className="w-full rounded-xs border border-[#F1F5F2]/14 bg-[#030504] px-3 py-2 font-mono text-[11px] text-[#F1F5F2] focus:border-[#16C784] focus:outline-none"
                  />
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const saved = saveProxyUrl(proxyInput);
                        setProxyInput(saved);
                        setProxyStatus('Saved in browser storage.');
                      }}
                      className="rounded-xs bg-[#16C784] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase text-[#030504]"
                    >
                      Save Endpoint
                    </button>
                    {proxyStatus && <span className="font-mono text-[10px] text-[#55E6A5]">{proxyStatus}</span>}
                  </div>
                </div>
              </div>
            )}

            {tab === 'ecosystem' && (
              <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-3 flex items-center gap-2 px-1 font-mono text-[10px] tracking-[0.18em] text-[#55E6A5] uppercase">
                  <Globe className="h-3.5 w-3.5" />
                  Connected Public Ecosystem ({ECOSYSTEM_SITES.length} Live Sites)
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ECOSYSTEM_SITES.map((site) => (
                    <a
                      key={site.name}
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between rounded-sm border border-[#F1F5F2]/10 bg-[#0A100D] p-3 transition-colors hover:border-[#16C784]/45"
                    >
                      <div>
                        <div className="font-mono text-[9.5px] tracking-wider text-[#16C784] uppercase">
                          {site.tag}
                        </div>
                        <div className="mt-0.5 text-[13px] font-medium text-[#F1F5F2] group-hover:text-[#55E6A5]">
                          {site.name}
                        </div>
                        <div className="text-[11px] text-[#929D96]">{site.role}</div>
                      </div>
                      <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#929D96] group-hover:text-[#55E6A5]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
