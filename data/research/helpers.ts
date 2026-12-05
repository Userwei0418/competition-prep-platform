import type { EditionChange, Evidence } from '../../lib/competition-research-types';

export const source = (label: string, url: string): Evidence => ({ label, url });

export const change = (
  edition: string,
  detail: string,
  evidence: Evidence,
): EditionChange => ({ edition, detail, evidence });
