import { and, eq } from 'drizzle-orm';
import { getDb } from '../../../db';
import { competitionOverrides } from '../../../db/schema';
import { isAdminRequest, isSameOriginJson } from '../../../lib/admin-auth';
import { recordSchema, seedRecords, type LedgerRecord } from '../../../lib/ledger';

export const dynamic = 'force-dynamic';

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function GET() {
  const records = new Map<string, LedgerRecord>(seedRecords.map(record => [record.id, record]));
  try {
    const entries = await getDb().select().from(competitionOverrides);
    for (const entry of entries) {
      const parsed = JSON.parse(entry.record) as LedgerRecord;
      records.set(entry.id, { ...parsed, revision: entry.revision });
    }
    return json({ records: [...records.values()], persisted: true });
  } catch (error) {
    console.warn('Fallback to static seed records:', error);
    return json({ records: [...records.values()], persisted: false });
  }
}

export async function POST(request: Request) {
  if (!isSameOriginJson(request)) {
    return json({ error: '无效的保存请求。' }, 403);
  }
  if (!await isAdminRequest(request)) {
    return json({ error: '请先在页面底部解锁维护模式后再编辑赛事。' }, 401);
  }
  const parsed = recordSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return json({ error: parsed.error.issues[0]?.message ?? '赛事记录格式不正确。' }, 400);
  }
  const { revision, id } = parsed.data;
  if (revision === 0 && !id.startsWith('event-') && !seedRecords.some(record => record.id === id)) {
    return json({ error: '目标赛事记录不存在。' }, 404);
  }

  const nextRevision = revision + 1;
  const record: LedgerRecord = { ...parsed.data, revision: nextRevision };
  const updatedAt = new Date().toISOString();

  try {
    const db = getDb();
    const row = { id, revision: nextRevision, record: JSON.stringify(record), updatedAt };
    const changed = revision === 0
      ? await db.insert(competitionOverrides).values(row).onConflictDoNothing().returning({ id: competitionOverrides.id })
      : await db
          .update(competitionOverrides)
          .set({ revision: row.revision, record: row.record, updatedAt: row.updatedAt })
          .where(and(eq(competitionOverrides.id, id), eq(competitionOverrides.revision, revision)))
          .returning({ id: competitionOverrides.id });

    if (!changed.length) {
      return json({ error: '该赛事刚在其他窗口更新过，请刷新后再保存。' }, 409);
    }
    return json({ record });
  } catch (error) {
    console.error('Failed to save competition override:', error);
    return json({ error: '保存未完成（请确认本地或线上数据库已完成迁移），编辑内容仍保留。' }, 503);
  }
}
