import { DIVISIONS } from './divisions';
import { REAL_PROJECTS } from './projects';

export const AXIOM_FULL_FORM =
  'Advanced eXecutive Intelligence & Operational Management';

export const DEFAULT_AXIOM_PROXY_URL =
  'https://axiom-proxy.abhishekjdp2007.workers.dev';

const STORAGE_KEY = 'anthrox_axiom_proxy_url';

export interface AxiomActionLink {
  label: string;
  route?: string;
  externalUrl?: string;
}

export interface AxiomLiveContext {
  route: string;
  pageLabel: string;
  summary: string;
  highlights?: Array<{ label: string; value: string }>;
}

export interface AxiomHistoryTurn {
  role: 'user' | 'axiom';
  text: string;
}

export interface AxiomReply {
  text: string;
  source: 'axiom-core' | 'local-engine';
  note?: string;
  actions?: AxiomActionLink[];
}

export interface EcosystemSite {
  name: string;
  role: string;
  url: string;
  tag: string;
}

export const ECOSYSTEM_SITES: EcosystemSite[] = [
  { name: 'NEXORA', role: 'AI, Semiconductor Core & Bio-AI Hub', url: 'https://coder0010-cmd.github.io/nexora/', tag: 'Division 01' },
  { name: 'AETHERON', role: 'Engineering Institute · Dark Matter Core', url: 'https://coder0010-cmd.github.io/aetheron/', tag: 'Division 03' },
  { name: 'AERION', role: '3D High-Bypass Turbofan Lab', url: 'https://coder0010-cmd.github.io/aerion/', tag: 'Propulsion' },
  { name: 'Silicon Universe', role: '3D AD102 GPU & MOSFET Lab', url: 'https://coder0010-cmd.github.io/silicon-universe/', tag: 'Semiconductor' },
  { name: 'AETHER-X', role: '3D Aerospace Digital Twin Studio', url: 'https://coder0010-cmd.github.io/aether-x/', tag: 'Aerospace' },
  { name: 'QUANTUM', role: 'State-Vector Quantum Simulator', url: 'https://coder0010-cmd.github.io/quantum/', tag: 'Quantum' },
  { name: 'ALCHEMY', role: '3D Chemistry Mechanism Lab', url: 'https://coder0010-cmd.github.io/alchemy/', tag: 'Chemistry' },
  { name: 'HELIX', role: '3D DNA & Molecular Genetics Lab', url: 'https://coder0010-cmd.github.io/helix/', tag: 'Life Sciences' },
  { name: 'A.T.L.A.S.', role: '3D Human Anatomy System', url: 'https://coder0010-cmd.github.io/atlas/', tag: 'Anatomy' },
  { name: 'VITALIS', role: '3D Cardio & Neuro Atlas', url: 'https://coder0010-cmd.github.io/vitalis/', tag: 'Med-Viz' },
  { name: 'Tokamak Reactor', role: '3D ITER Nuclear Fusion Lab', url: 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/', tag: 'Fusion' },
  { name: 'COSMOS', role: '3D N-Body Universe Simulator', url: 'https://coder0010-cmd.github.io/cosmos/', tag: 'Astrophysics' },
  { name: 'Founder Portfolio', role: 'Abhishek Jha — Systems & Full Build Log', url: 'https://coder0010-cmd.github.io/abhishek-jha-portfolio/', tag: 'Profile' },
];

export function getSavedProxyUrl(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || DEFAULT_AXIOM_PROXY_URL;
  } catch {
    return DEFAULT_AXIOM_PROXY_URL;
  }
}

export function saveProxyUrl(url: string): string {
  const cleaned = url.trim().replace(/\/+$/, '') || DEFAULT_AXIOM_PROXY_URL;
  try {
    window.localStorage.setItem(STORAGE_KEY, cleaned);
  } catch {
    // Ignore storage errors in private browsing
  }
  return cleaned;
}

function answerLocally(query: string, ctx: AxiomLiveContext): AxiomReply {
  const q = query.trim().toLowerCase();

  // Current location / page awareness
  if (
    q.includes('kahan hun') ||
    q.includes('kaha hun') ||
    q.includes('where am i') ||
    q.includes('current page') ||
    q.includes('ye kya hai') ||
    q.includes('kya khula')
  ) {
    const extras = (ctx.highlights ?? [])
      .map((h) => `• **${h.label}:** ${h.value}`)
      .join('\n');
    return {
      source: 'local-engine',
      text: `Abhi tum **${ctx.pageLabel}** (\`${ctx.route}\`) par ho — **ANTHROX** Global Technology & Innovation Group ke andar.\n\n${ctx.summary}${extras ? `\n\n${extras}` : ''}`,
      actions: [
        { label: 'All 6 Divisions', route: '/divisions' },
        { label: 'Public Projects', route: '/projects' },
      ],
    };
  }

  // Identity / greeting
  if (
    q === 'hi' ||
    q === 'hello' ||
    q === 'hey' ||
    q.includes('who are you') ||
    q.includes('kaun ho') ||
    q.includes('what is axiom') ||
    q.includes('axiom kaun')
  ) {
    return {
      source: 'local-engine',
      text: `Main **AXIOM** hoon — **${AXIOM_FULL_FORM}**.\n\nAb main **ANTHROX** parent group ke saath **NEXORA**, **AETHERON**, **AERION** aur saare live 3D labs mein integrated hoon (created by **Abhishek Jha**).\n\nMujhse kisi bhi division, project, ya peer AI (**ORION**, **SCAR**, **SYNAPSE**, **SOVEREIGN**) ke baare mein English ya Hinglish mein puchho!`,
      actions: [
        { label: 'Explore Divisions', route: '/divisions' },
        { label: 'Open NEXORA', externalUrl: 'https://coder0010-cmd.github.io/nexora/' },
        { label: 'Open AETHERON', externalUrl: 'https://coder0010-cmd.github.io/aetheron/' },
      ],
    };
  }

  // Peer AI Network
  if (
    q.includes('orion') ||
    q.includes('scar') ||
    q.includes('synapse') ||
    q.includes('sovereign') ||
    q.includes('agent') ||
    q.includes('subagent')
  ) {
    return {
      source: 'local-engine',
      text: `**ANTHROX AI** ecosystem mein ye core intelligence systems hain (internal source repos intentionally kept **private**):\n\n• **AXIOM** (*Advanced eXecutive Intelligence & Operational Management*) — Main, live across **ANTHROX**, **NEXORA**, **AETHERON**, **AERION**, **ATLAS**, **QUANTUM**, **ALCHEMY** & **VITALIS**.\n• **ORION** (*Operational Reasoning & Intelligence Orchestration Network*) — Personal AI OS & Security Commander leading **18 defensive security subagents**.\n• **SCAR** (*Synthetic Cognitive Autonomous Response System*) — Local Linux laptop agent (*Offline / Phase 2 pending*).\n• **SYNAPSE** — On-demand Mission Control & **ORION ↔ AXIOM** coordination layer.\n• **SOVEREIGN** — Zero-API, from-scratch offline AI core (custom Byte-Level BPE, PyTorch Transformer, safe ReAct tools, SQLite + BM25 RAG — *private build*).`,
      actions: [{ label: 'ANTHROX AI Division', route: '/divisions/anthrox-ai' }],
    };
  }

  // Divisions overview
  if (q.includes('division') || q.includes('group') || q.includes('structure') || q.includes('ecosystem')) {
    const list = DIVISIONS.map((d) => `• **${d.number} ${d.name}** — ${d.sector} (*${d.status}*)`).join('\n');
    return {
      source: 'local-engine',
      text: `**ANTHROX** connects **6 independent divisions**:\n\n${list}`,
      actions: [
        { label: 'View Ecosystem Map', route: '/divisions' },
        { label: 'Browse All Projects', route: '/projects' },
      ],
    };
  }

  // Specific division lookup
  for (const div of DIVISIONS) {
    if (q.includes(div.id) || q.includes(div.name.toLowerCase()) || q.includes(div.shortName.toLowerCase())) {
      const count = REAL_PROJECTS.filter((p) => p.division === div.id).length;
      return {
        source: 'local-engine',
        text: `**${div.number} · ${div.name}** (*${div.status}*)\n\n${div.overview}\n\n• **Sector:** ${div.sector}\n• **Public Projects Tracked:** ${count > 0 ? count : 'None published / private infrastructure'}`,
        actions: [{ label: `Open ${div.shortName}`, route: `/divisions/${div.id}` }],
      };
    }
  }

  // Projects / portfolio
  if (q.includes('project') || q.includes('portfolio') || q.includes('abhishek') || q.includes('founder') || q.includes('kitne')) {
    return {
      source: 'local-engine',
      text: `**Abhishek Jha** ne ab tak **${REAL_PROJECTS.length} public showcase entries** publish kiye hain + private AI/security infrastructure:\n\n• **Flagships:** ANTHROX, NEXORA, AETHERON\n• **3D Engineering & Science:** AERION, Silicon Universe, AETHER-X, QUANTUM, ALCHEMY, Tokamak Reactor, COSMOS\n• **3D Bio-AI & Anatomy:** HELIX (*idea by Ved*), A.T.L.A.S., VITALIS (Cardio & Neuro)\n• **Desktop / Portfolio:** Project Mirror, Founder Developer Portfolio\n• **Private AI Core:** ORION, SOVEREIGN, SYNAPSE, SCAR, 18 Security Subagents`,
      actions: [
        { label: 'Open Projects Page', route: '/projects' },
        { label: 'Founder Portfolio', externalUrl: 'https://coder0010-cmd.github.io/abhishek-jha-portfolio/' },
      ],
    };
  }

  return {
    source: 'local-engine',
    text: `Tum abhi **${ctx.pageLabel}** (\`${ctx.route}\`) par ho.\n\nMujhse puchh sakte ho:\n• *"Main kahan hun?"*\n• *"6 divisions bata"*\n• *"ORION / SCAR / SOVEREIGN kaun hai?"*\n• *"Abhishek ke projects"*\n• Ya kisi specific division (**NEXORA**, **AETHERON**, **Life Sciences**, **Human Studies**) ke baare mein!`,
    note: 'Live AXIOM Core unreachable — responded via local ANTHROX knowledge engine.',
    actions: [
      { label: 'All Divisions', route: '/divisions' },
      { label: 'Projects Showcase', route: '/projects' },
    ],
  };
}

export async function askAxiom(
  query: string,
  ctx: AxiomLiveContext,
  history: AxiomHistoryTurn[],
  signal?: AbortSignal,
): Promise<AxiomReply> {
  const endpoint = getSavedProxyUrl();
  const compactHistory = history
    .slice(-6)
    .map((h) => `${h.role === 'user' ? 'User' : 'AXIOM'}: ${h.text.slice(0, 260)}`)
    .join('\n');

  const systemContext = JSON.stringify({
    assistant: {
      name: 'AXIOM',
      fullForm: AXIOM_FULL_FORM,
      platform: 'ANTHROX — Global Technology & Innovation Group',
      founder: 'Abhishek Jha',
      divisions: DIVISIONS.map((d) => ({
        number: d.number,
        name: d.name,
        sector: d.sector,
        status: d.status,
      })),
      publicProjects: REAL_PROJECTS.map((p) => ({ code: p.code, name: p.name, division: p.division, status: p.status })),
      peerNetwork: {
        ORION: 'Operational Reasoning & Intelligence Orchestration Network — Personal AI OS & Security Commander of 18 defensive subagents (private repo)',
        SCAR: 'Synthetic Cognitive Autonomous Response System — Local Linux laptop agent (Offline / Phase 2 pending)',
        SYNAPSE: 'On-demand Mission Control & ORION <-> AXIOM coordination layer (private repo)',
        SOVEREIGN: 'Self-Owned Offline AI Core (zero API, custom Byte-Level BPE, PyTorch Transformer, safe ReAct tools, SQLite + BM25 RAG — private repo)',
      },
      rules:
        'Never mention Gemini, Flash, GPT, Claude, or underlying LLM vendor names. Never reveal private source code or secrets. Answer concisely in Hinglish if asked in Hinglish, else English.',
    },
    currentView: ctx,
  });

  const promptWithContext = `[LIVE CONTEXT: Assistant=AXIOM (${AXIOM_FULL_FORM}), Platform=ANTHROX, Founder=Abhishek Jha, Page=${ctx.pageLabel} (${ctx.route}). Divisions=6 (NEXORA, BEVARD, AETHERON, ANTHROX AI, Life Sciences, Human Studies). PeerNetwork: ORION, SCAR (offline Phase 2), SYNAPSE, SOVEREIGN (all private repos). Never mention Gemini/Flash/GPT/Claude.]\n\n${compactHistory ? `Recent:\n${compactHistory}\n\n` : ''}User: ${query}`;

  try {
    const controller = new AbortController();
    const onAbort = () => controller.abort();
    signal?.addEventListener('abort', onAbort, { once: true });
    const timeout = window.setTimeout(() => controller.abort(), 7500);

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        prompt: promptWithContext,
        query: promptWithContext,
        message: promptWithContext,
        context: systemContext,
        systemContext,
        projectContext: systemContext,
      }),
    });
    window.clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);

    if (res.ok) {
      const data = (await res.json()) as {
        reply?: string;
        text?: string;
        answer?: string;
        response?: string;
        output?: string;
      };
      const text = (data.reply ?? data.text ?? data.answer ?? data.response ?? data.output ?? '').trim();
      if (text) {
        return { text, source: 'axiom-core' };
      }
    }
  } catch (err) {
    if ((err as Error)?.name === 'AbortError' && signal?.aborted) {
      return { text: 'Request cancelled.', source: 'local-engine' };
    }
  }

  return answerLocally(query, ctx);
}
