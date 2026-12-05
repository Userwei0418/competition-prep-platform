export type Evidence = { label: string; url: string };
export type EditionChange = { edition: string; detail: string; evidence: Evidence };

export type AnnualPhase = {
  period: string;
  stage: string;
  detail: string;
};

export type PastReference = {
  tag: string;
  title: string;
  detail: string;
};

export type ExternalResource = {
  category: '真题题库' | '开源复盘' | '经验社区' | '入门指南' | '官方指南';
  label: string;
  description: string;
  url: string;
};

export type TrackResearch = {
  title?: string;
  basis: string;
  format: string;
  eligibility: string;
  assessment: string;
  majorFit?: string;
  changes: EditionChange[];
  evidence: Evidence[];
};

export type CompetitionResearch = {
  organizer?: string;
  usualMonths?: string;
  summary: string;
  annualCycle?: AnnualPhase[];
  pastReferences?: PastReference[];
  externalResources?: ExternalResource[];
  sources?: Evidence[];
  tracks: Record<string, TrackResearch>;
  references?: TrackResearch[];
};
