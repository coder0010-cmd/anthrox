import type { Division } from '../types/anthrox';

export const DIVISIONS: Division[] = [
  {
    id: 'nexora',
    number: '01',
    name: 'NEXORA',
    shortName: 'NEXORA',
    sector: 'Technology, Software & Digital Systems',
    summary:
      'Independent software platform unifying interactive 3D architecture labs, modular digital systems, and modern web engineering.',
    overview:
      'NEXORA serves as ANTHROX’s digital systems and software technology division. It develops browser-native engineering interfaces, semiconductor visualizations, and modular tool architectures maintained as independent repositories.',
    mandate: [
      'Modular Web & Systems Architecture',
      'Semiconductor & GPU Visualization',
      'Interactive Technical Interfaces',
      'Cross-Platform Performance Engineering',
    ],
    accent: '#55E6A5',
    status: 'Active Division',
    highlights: [
      { label: 'Public Releases', value: '3 Live Sites' },
      { label: 'Core Stack', value: 'React · TypeScript · Three.js' },
      { label: 'Repository Policy', value: 'Independent Codebases' },
    ],
    ecosystemAngle: -90,
  },
  {
    id: 'bevard',
    number: '02',
    name: 'BEVARD',
    shortName: 'BEVARD',
    sector: 'Communication & Social Technology',
    summary:
      'Established division dedicated to communication infrastructure, digital interaction design, and future social technology systems.',
    overview:
      'BEVARD operates as ANTHROX’s communication and social technology division. It is structured as an independent pillar focused on exploring clear, resilient human-to-human digital communication paradigms without premature public product claims.',
    mandate: [
      'Communication Architecture Research',
      'Human-Centered Social Interfaces',
      'Low-Friction Information Sharing',
      'Privacy-Respecting Interaction Design',
    ],
    accent: '#16C784',
    status: 'Foundational Division',
    statusNote: 'Established division — no public repositories published yet.',
    highlights: [
      { label: 'Public Releases', value: 'None Published' },
      { label: 'Division Focus', value: 'Communication & Social' },
      { label: 'Disclosure', value: 'Pre-Release / Planning' },
    ],
    ecosystemAngle: -30,
  },
  {
    id: 'aetheron',
    number: '03',
    name: 'AETHERON',
    shortName: 'AETHERON',
    sector: 'Science, Engineering & Exploration',
    summary:
      'Multidisciplinary engineering, propulsion, physics simulation, quantum computing, chemistry, and astrophysics exploration division.',
    overview:
      'AETHERON connects aerospace propulsion studies, mechanical cutaway systems, nuclear fusion visualization, quantum state-vector labs, chemistry intelligence, and N-body astrophysics into rigorous interactive digital laboratories.',
    mandate: [
      'Aerospace & Propulsion Labs',
      'Real-Time Physics & N-Body Simulation',
      'Quantum & Chemical Computing Education',
      'Structured Scientific Documentation',
    ],
    accent: '#55E6A5',
    status: 'Active Division',
    highlights: [
      { label: 'Public Releases', value: '7 Live Labs' },
      { label: 'Disciplines', value: 'Physics · Aero · Mech · Chem' },
      { label: 'Hero System', value: '3D Dark Matter Core' },
    ],
    ecosystemAngle: 30,
  },
  {
    id: 'anthrox-ai',
    number: '04',
    name: 'ANTHROX AI',
    shortName: 'ANTHROX AI',
    sector: 'Artificial Intelligence & Intelligent Systems',
    summary:
      'Intelligent systems division housing ORION, AXIOM, SCAR — three primary agents — alongside eighteen defensive security subagents.',
    overview:
      'ANTHROX AI coordinates the group’s established agent architecture. Its structure comprises three main agents — ORION, AXIOM, and SCAR — together with eighteen security subagents organized across defensive layers (internal orchestration infrastructure kept private).',
    mandate: [
      'Three Primary Agents (ORION · AXIOM · SCAR)',
      'Eighteen Security Subagents',
      'Context-Aware Engineering Assistance',
      'Private Defensive Orchestration',
    ],
    accent: '#16C784',
    status: 'Active Division',
    highlights: [
      { label: 'Main Agents', value: '3 (ORION · AXIOM · SCAR)' },
      { label: 'Subagents', value: '18 Defensive Subagents' },
      { label: 'Security Ops', value: 'Private Repository' },
    ],
    ecosystemAngle: 90,
    keyAgents: [
      {
        name: 'ORION',
        fullForm: 'Operational Reasoning & Intelligence Orchestration Network',
        status: 'Cloud Worker (Private Repo)',
        note: 'Reasoning & security commander overseeing the 18 defensive subagent roster.',
      },
      {
        name: 'AXIOM',
        fullForm: 'Advanced eXecutive Intelligence & Operational Management',
        status: 'Active (ANTHROX / NEXORA / AETHERON / AERION)',
        note: 'Context-aware engineering & UI assistant integrated across ANTHROX, NEXORA, AETHERON, AERION, ATLAS, QUANTUM, ALCHEMY, and VITALIS.',
      },
      {
        name: 'SCAR',
        fullForm: 'Synthetic Cognitive Autonomous Response System',
        status: 'Offline · Phase 2 Pending',
        note: 'Planned local Linux laptop agent. Bridge remains offline pending Phase 2.',
      },
    ],
    subagentNote:
      '18 defensive security subagents organized across 4 layers: Entry (4), WAF (6), AI Guard (4), and Auth & Supply (4). Internal orchestration tooling is kept private.',
  },
  {
    id: 'life-sciences',
    number: '05',
    name: 'ANTHROX LIFE SCIENCES',
    shortName: 'Life Sciences',
    sector: 'Biology, Genetics & Biotechnology',
    summary:
      'Molecular intelligence, genetics simulation, and real-mesh 3D human anatomy platforms built for transparent scientific education.',
    overview:
      'ANTHROX LIFE SCIENCES focuses on molecular genetics, structural biology, and cardiovascular/anatomical visualization — utilizing open-source Z-Anatomy and BodyParts3D geometry while explicitly labeling educational simplifications.',
    mandate: [
      'Molecular Genetics & DNA Simulation',
      '3D Anatomical Structure Visualization',
      'Cardiovascular System Exploration',
      'Open-Data Scientific Transparency',
    ],
    accent: '#55E6A5',
    status: 'Active Division',
    highlights: [
      { label: 'Public Releases', value: '3 Live Labs' },
      { label: 'Geometry Basis', value: 'Z-Anatomy / BodyParts3D' },
      { label: 'Focus', value: 'Genetics & Anatomy' },
    ],
    ecosystemAngle: 150,
  },
  {
    id: 'human-studies',
    number: '06',
    name: 'ANTHROX HUMAN STUDIES',
    shortName: 'Human Studies',
    sector: 'Psychology, Neuroscience & Human Behaviour',
    summary:
      'Explores human cognition, local-first behavioral reflection software, and 3D neuroanatomy atlases.',
    overview:
      'ANTHROX HUMAN STUDIES bridges neuroscience anatomy and local-first psychological analysis software — emphasizing privacy-preserving desktop tooling and clear educational boundaries.',
    mandate: [
      'Local-First Behavioral Analysis Software',
      '3D Neuroanatomy Visualization',
      'Human-Computer Interaction Reflection',
      'Privacy-First Desktop Architecture',
    ],
    accent: '#16C784',
    status: 'Active Division',
    highlights: [
      { label: 'Tracked Builds', value: '2 Independent Projects' },
      { label: 'Privacy Model', value: 'Local-First (SQLite)' },
      { label: 'Scope', value: 'Educational & Personal' },
    ],
    ecosystemAngle: 210,
  },
];

export function getDivisionById(id: string | undefined): Division | undefined {
  return DIVISIONS.find((d) => d.id === id);
}
