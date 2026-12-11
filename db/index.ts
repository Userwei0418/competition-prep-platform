import type { competitionOverrides, experiencePosts } from "./schema";

export type CompetitionOverrideRow = typeof competitionOverrides.$inferSelect;
export type ExperiencePostRow = typeof experiencePosts.$inferSelect;

interface InMemoryStore {
  competitionOverrides: Map<string, CompetitionOverrideRow>;
  experiencePosts: Map<string, ExperiencePostRow>;
}

const globalForDb = globalThis as typeof globalThis & {
  __jiftMemoryDb?: InMemoryStore;
};

// MOCKED — in-memory store replacing Cloudflare D1 binding in Node.js runtime
function getMemoryStore(): InMemoryStore {
  if (!globalForDb.__jiftMemoryDb) {
    globalForDb.__jiftMemoryDb = {
      competitionOverrides: new Map(),
      experiencePosts: new Map(),
    };
  }
  return globalForDb.__jiftMemoryDb;
}

export function listCompetitionOverrides(): CompetitionOverrideRow[] {
  return [...getMemoryStore().competitionOverrides.values()];
}

export function saveCompetitionOverride(
  row: CompetitionOverrideRow,
  expectedRevision: number,
): boolean {
  const table = getMemoryStore().competitionOverrides;
  const existing = table.get(row.id);

  if (expectedRevision === 0) {
    if (existing) return false;
    table.set(row.id, row);
    return true;
  }

  if (!existing || existing.revision !== expectedRevision) {
    return false;
  }

  table.set(row.id, row);
  return true;
}

export function listExperiencePosts(includePending: boolean): ExperiencePostRow[] {
  const rows = [...getMemoryStore().experiencePosts.values()];
  const filtered = includePending
    ? rows
    : rows.filter(row => row.status === "approved" || row.status === "featured");
  return filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function insertExperiencePost(row: ExperiencePostRow): ExperiencePostRow {
  getMemoryStore().experiencePosts.set(row.id, row);
  return row;
}

export function updateExperiencePost(
  id: string,
  updates: Partial<ExperiencePostRow>,
): ExperiencePostRow | null {
  const table = getMemoryStore().experiencePosts;
  const existing = table.get(id);
  if (!existing) return null;
  const updated: ExperiencePostRow = { ...existing, ...updates };
  table.set(id, updated);
  return updated;
}

export function deleteExperiencePost(id: string): boolean {
  return getMemoryStore().experiencePosts.delete(id);
}
