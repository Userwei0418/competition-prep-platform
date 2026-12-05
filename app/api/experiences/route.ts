import { desc, inArray } from 'drizzle-orm';
import { getDb } from '../../../db';
import { experiencePosts } from '../../../db/schema';
import { isAdminRequest, isSameOriginJson } from '../../../lib/admin-auth';
import {
  experienceInputSchema,
  type AwardOption,
  type ExperiencePost,
  type ExperienceStatus,
  type ResourceLink,
} from '../../../lib/experiences';

export const dynamic = 'force-dynamic';

const WINDOW_MS = 30 * 60 * 1000;
const MAX_PER_IP = 5;
const ipWindow = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

function clientKey(request: Request): string {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'anonymous-client'
  );
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const timestamps = (ipWindow.get(key) ?? []).filter(time => now - time < WINDOW_MS);
  if (timestamps.length >= MAX_PER_IP) {
    ipWindow.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  ipWindow.set(key, timestamps);
  return true;
}

function deserializePost(row: typeof experiencePosts.$inferSelect): ExperiencePost {
  let links: ResourceLink[] = [];
  try {
    links = JSON.parse(row.resourceLinks) as ResourceLink[];
  } catch {
    links = [];
  }
  return {
    id: row.id,
    competitionId: row.competitionId,
    trackName: row.trackName,
    edition: row.edition,
    award: row.award as AwardOption,
    title: row.title,
    authorName: row.authorName,
    authorGrade: row.authorGrade,
    prepTimeline: row.prepTimeline,
    pitfalls: row.pitfalls,
    advice: row.advice,
    resourceLinks: links,
    status: row.status as ExperienceStatus,
    createdAt: row.createdAt,
    reviewedAt: row.reviewedAt,
  };
}

const statusRank: Record<string, number> = { pending: 0, featured: 1, approved: 2 };

export async function GET(request: Request) {
  const url = new URL(request.url);
  const wantAll = url.searchParams.get('scope') === 'all';
  const isAdmin = wantAll ? await isAdminRequest(request) : false;

  try {
    const db = getDb();
    const rows = isAdmin
      ? await db.select().from(experiencePosts).orderBy(desc(experiencePosts.createdAt))
      : await db
          .select()
          .from(experiencePosts)
          .where(inArray(experiencePosts.status, ['approved', 'featured']))
          .orderBy(desc(experiencePosts.createdAt));

    const posts = rows
      .map(deserializePost)
      .sort((a, b) => (statusRank[a.status] ?? 9) - (statusRank[b.status] ?? 9) || b.createdAt.localeCompare(a.createdAt));

    return json({ posts });
  } catch (error) {
    console.warn('Experience posts unavailable yet:', error);
    return json({ posts: [] });
  }
}

export async function POST(request: Request) {
  if (!isSameOriginJson(request)) {
    return json({ error: '无效的提交请求。' }, 403);
  }
  const isAdmin = await isAdminRequest(request);
  if (!isAdmin && !checkRateLimit(clientKey(request))) {
    return json({ error: '提交过于频繁，请稍后再试。' }, 429);
  }

  const parsed = experienceInputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return json({ error: parsed.error.issues[0]?.message ?? '请检查填写的经验内容格式。' }, 400);
  }

  const now = new Date().toISOString();
  const data = parsed.data;
  const directApprove = Boolean(isAdmin && data.publishImmediately);
  const status: ExperienceStatus = directApprove ? 'approved' : 'pending';

  const row: typeof experiencePosts.$inferInsert = {
    id: `exp-${crypto.randomUUID()}`,
    competitionId: data.competitionId,
    trackName: data.trackName,
    edition: data.edition,
    award: data.award,
    title: data.title,
    authorName: data.authorName,
    authorGrade: data.authorGrade,
    authorStudentNo: null,
    prepTimeline: data.prepTimeline,
    pitfalls: data.pitfalls,
    advice: data.advice,
    resourceLinks: JSON.stringify(data.resourceLinks),
    status,
    createdAt: now,
    reviewedAt: directApprove ? now : null,
  };

  try {
    await getDb().insert(experiencePosts).values(row);
    return json({ post: deserializePost(row as typeof experiencePosts.$inferSelect) }, 201);
  } catch (error) {
    console.error('Failed to insert experience post:', error);
    return json({ error: '经验暂时未能保存，请稍后重试。' }, 503);
  }
}
