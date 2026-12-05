import { eq } from 'drizzle-orm';
import { getDb } from '../../../../db';
import { experiencePosts } from '../../../../db/schema';
import { isAdminRequest, isSameOriginJson } from '../../../../lib/admin-auth';
import {
  experiencePatchSchema,
  type AwardOption,
  type ExperiencePost,
  type ExperienceStatus,
  type ResourceLink,
} from '../../../../lib/experiences';

export const dynamic = 'force-dynamic';

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } });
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

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!isSameOriginJson(request)) {
    return json({ error: '无效的修改请求。' }, 403);
  }
  if (!await isAdminRequest(request)) {
    return json({ error: '需要维护权限才能审核或编辑经验贴。' }, 401);
  }

  const { id } = await context.params;
  const parsed = experiencePatchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return json({ error: parsed.error.issues[0]?.message ?? '更新内容格式有误。' }, 400);
  }

  const patch = parsed.data;
  const updates: Partial<typeof experiencePosts.$inferInsert> = {
    reviewedAt: new Date().toISOString(),
  };
  if (patch.status !== undefined) updates.status = patch.status;
  if (patch.title !== undefined) updates.title = patch.title;
  if (patch.edition !== undefined) updates.edition = patch.edition;
  if (patch.trackName !== undefined) updates.trackName = patch.trackName;
  if (patch.award !== undefined) updates.award = patch.award;
  if (patch.authorName !== undefined) updates.authorName = patch.authorName;
  if (patch.authorGrade !== undefined) updates.authorGrade = patch.authorGrade;
  if (patch.prepTimeline !== undefined) updates.prepTimeline = patch.prepTimeline;
  if (patch.pitfalls !== undefined) updates.pitfalls = patch.pitfalls;
  if (patch.advice !== undefined) updates.advice = patch.advice;
  if (patch.resourceLinks !== undefined) updates.resourceLinks = JSON.stringify(patch.resourceLinks);

  try {
    const updated = await getDb()
      .update(experiencePosts)
      .set(updates)
      .where(eq(experiencePosts.id, id))
      .returning();

    if (!updated.length) {
      return json({ error: '未找到该条经验分享。' }, 404);
    }
    return json({ post: deserializePost(updated[0]) });
  } catch (error) {
    console.error('Failed to update experience post:', error);
    return json({ error: '操作未完成，请重试。' }, 503);
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return json({ error: '无效的删除请求。' }, 403);
  }
  if (!await isAdminRequest(request)) {
    return json({ error: '需要维护权限才能删除经验贴。' }, 401);
  }

  const { id } = await context.params;
  try {
    const deleted = await getDb()
      .delete(experiencePosts)
      .where(eq(experiencePosts.id, id))
      .returning({ id: experiencePosts.id });

    if (!deleted.length) {
      return json({ error: '记录已删除或不存在。' }, 404);
    }
    return json({ deleted: id });
  } catch (error) {
    console.error('Failed to delete experience post:', error);
    return json({ error: '删除未完成，请重试。' }, 503);
  }
}
