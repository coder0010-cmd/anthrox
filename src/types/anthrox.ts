export type DivisionId =
  | 'nexora'
  | 'bevard'
  | 'aetheron'
  | 'anthrox-ai'
  | 'life-sciences'
  | 'human-studies';

export interface Division {
  id: DivisionId;
  number: string;
  name: string;
  shortName: string;
  sector: string;
  summary: string;
  overview: string;
  mandate: string[];
  accent: string;
  status: 'Active Division' | 'Foundational Division';
  statusNote?: string;
  highlights: Array<{ label: string; value: string }>;
  ecosystemAngle: number; // degrees for circular map
  keyAgents?: Array<{ name: string; fullForm: string; status: string; note: string }>;
  subagentNote?: string;
}

export interface RealProject {
  slug: string;
  division: DivisionId;
  code: string;
  name: string;
  status: 'Live' | 'Desktop Repository' | 'Phase 2 Pending';
  summary: string;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  repoUrl: string;
  credits?: string;
}

export interface ResearchDomain {
  id: string;
  code: string;
  title: string;
  summary: string;
  focusAreas: string[];
  referenceConcept: string;
  diagramType: 'neural' | 'wave' | 'orbit' | 'helix' | 'lattice' | 'circuit';
}

export interface Announcement {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  division: DivisionId;
  link?: string;
  external?: boolean;
}
