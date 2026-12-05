'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Lock, ShieldCheck, X } from 'lucide-react';
import {
  competitionRows,
  familyFor,
  familyOptions,
  matchesCompetitionRow,
  type CompetitionFamily,
  type CompetitionRow,
} from '../../lib/competition-families';
import type { ExperienceInput, ExperiencePost, ExperienceStatus } from '../../lib/experiences';
import { emptyRecord, seedRecords, type LedgerRecord } from '../../lib/ledger';
import { MonthCalendar } from './calendar';
import {
  AdminPendingBar,
  ExperienceReadDialog,
  ExperienceSubmitDialog,
  ExperiencesView,
} from './experiences';
import { CompetitionHall } from './hall';
import { PrepDialog } from './prep-dialog';
import { RecordDialog } from './record-dialog';

const navigation = [
  { id: 'home', title: '赛事目录', short: '目录' },
  { id: 'calendar', title: '报名赛历', short: '赛历' },
  { id: 'experiences', title: '往届经验', short: '经验' },
] as const;

type Page = typeof navigation[number]['id'];

function AdminAuthDialog({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [passcode, setPasscode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? '口令校验未通过。');
        return;
      }
      onSuccess();
      onClose();
    } catch {
      setError('网络请求失败，请稍后重试。');
    } finally {
      setLoading(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="passcode-dialog"
      aria-labelledby="admin-auth-title"
      onCancel={onClose}
      onClick={ev => {
        if (!loading && ev.target === dialog.current) onClose();
      }}
    >
      <form onSubmit={submit}>
        <div className="dialog-head">
          <div>
            <span className="eyebrow">学院维护入口</span>
            <h2 id="admin-auth-title">解锁原位管理模式</h2>
          </div>
          <button type="button" className="icon-button" aria-label="关闭口令框" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="passcode-body">
          <p>输入维护口令后，即可直接在当前页面审核学长经验贴或微调全院公共赛事信息。</p>
          <label>
            维护口令
            <input
              type="password"
              required
              autoFocus
              placeholder="请输入 ADMIN_PASSCODE"
              value={passcode}
              onChange={ev => setPasscode(ev.target.value)}
            />
          </label>
          {error && (
            <p role="alert" className="dialog-error">
              {error}
            </p>
          )}
        </div>
        <div className="dialog-actions">
          <button type="button" className="button" disabled={loading} onClick={onClose}>
            取消
          </button>
          <button className="button primary" disabled={loading}>
            {loading ? '正在验证...' : '进入维护模式'}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default function CompetitionCenter({ date }: { date: string }) {
  const [page, setPage] = useState<Page>('home');
  const [records, setRecords] = useState<LedgerRecord[]>(seedRecords);
  const [experiences, setExperiences] = useState<ExperiencePost[]>([]);
  const today = date;
  const [isAdmin, setIsAdmin] = useState(false);

  const [prepTarget, setPrepTarget] = useState<{
    key: string;
    archived: boolean;
    trackId?: string;
  } | null>(null);
  const [editTarget, setEditTarget] = useState<{ record: LedgerRecord; isNew: boolean } | null>(null);
  const [readingExp, setReadingExp] = useState<ExperiencePost | null>(null);
  const [submitContext, setSubmitContext] = useState<{
    open: boolean;
    competitionId?: string;
    trackName?: string;
  }>({ open: false });
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [message, setMessage] = useState('');

  const loadData = useCallback(async (adminActive?: boolean) => {
    try {
      const adminNow =
        adminActive !== undefined
          ? adminActive
          : await fetch('/api/admin/session', { cache: 'no-store' })
              .then(res => (res.ok ? (res.json() as Promise<{ isAdmin: boolean }>) : { isAdmin: false }))
              .then(data => data.isAdmin);

      const [compRes, expRes] = await Promise.all([
        fetch('/api/competitions', { cache: 'no-store' }),
        fetch(`/api/experiences${adminNow ? '?scope=all' : ''}`, { cache: 'no-store' }),
      ]);

      setIsAdmin(adminNow);
      if (compRes.ok) {
        const compJson = (await compRes.json()) as { records: LedgerRecord[] };
        if (Array.isArray(compJson.records)) setRecords(compJson.records);
      }
      if (expRes.ok) {
        const expJson = (await expRes.json()) as { posts: ExperiencePost[] };
        if (Array.isArray(expJson.posts)) setExperiences(expJson.posts);
      }
    } catch {
      // Gracefully retain built-in seed snapshot when offline
    }
  }, []);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'admin') {
        setShowAdminAuth(true);
        window.history.replaceState(null, '', '#home');
        setPrepTarget(null);
        setPage('home');
        return;
      }
      if (hash.startsWith('comp=')) {
        const params = new URLSearchParams(hash);
        const compKey = params.get('comp')?.trim();
        const trackParam = params.get('track')?.trim() || undefined;
        if (compKey) {
          setPrepTarget({ key: compKey, archived: false, trackId: trackParam });
          return;
        }
      }
      const matched = navigation.find(item => item.id === hash);
      if (matched) {
        setPrepTarget(null);
        setPage(matched.id);
      } else if (!hash) {
        setPrepTarget(null);
      }
    };
    queueMicrotask(syncHash);
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    queueMicrotask(() => {
      void loadData();
    });
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, [loadData]);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(''), 3800);
    return () => window.clearTimeout(timer);
  }, [message]);

  const scrollRef = useRef(0);

  function pushCompHash(key: string, trackId?: string) {
    const suffix = trackId && trackId !== key ? `&track=${encodeURIComponent(trackId)}` : '';
    window.history.pushState(null, '', `#comp=${encodeURIComponent(key)}${suffix}`);
  }

  function go(next: Page) {
    setPrepTarget(null);
    setPage(next);
    window.history.pushState(null, '', `#${next}`);
    window.scrollTo({ top: 0 });
  }

  function closePrep() {
    setPrepTarget(null);
    window.history.pushState(null, '', `#${page}`);
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollRef.current });
    });
  }

  function openRow(row: CompetitionRow, trackId?: string) {
    if (!prepTarget) scrollRef.current = window.scrollY;
    const archived = row.kind === 'single' ? row.record.archived : row.records.every(r => r.archived);
    setPrepTarget({ key: row.key, archived, trackId });
    if (!archived) pushCompHash(row.key, trackId);
    window.scrollTo({ top: 0 });
  }

  function openRecord(record: LedgerRecord) {
    if (!prepTarget) scrollRef.current = window.scrollY;
    const family = familyFor(record);
    const key = family?.id ?? record.id;
    setPrepTarget({
      key,
      archived: record.archived,
      trackId: record.id,
    });
    if (!record.archived) pushCompHash(key, record.id);
    window.scrollTo({ top: 0 });
  }

  function openFamily(family: CompetitionFamily, archived = false, trackId?: string) {
    if (!prepTarget) scrollRef.current = window.scrollY;
    setPrepTarget({ key: family.id, archived, trackId });
    if (!archived) pushCompHash(family.id, trackId);
    window.scrollTo({ top: 0 });
  }

  function openCompetitionById(competitionId: string) {
    const activeRows = competitionRows(records.filter(r => !r.archived));
    const found = activeRows.find(row => matchesCompetitionRow(competitionId, row));
    if (found) {
      openRow(found, competitionId);
    }
  }

  const resolvedPrepRow = useMemo(() => {
    if (!prepTarget) return null;
    const pool = records.filter(r => r.archived === prepTarget.archived);
    const rows = competitionRows(pool);
    return rows.find(r => r.key === prepTarget.key) ?? null;
  }, [prepTarget, records]);

  const approvedExperiences = useMemo(
    () => experiences.filter(p => p.status === 'approved' || p.status === 'featured'),
    [experiences],
  );
  const pendingExperiences = useMemo(
    () => experiences.filter(p => p.status === 'pending'),
    [experiences],
  );

  async function saveCompetition(record: LedgerRecord) {
    const res = await fetch('/api/competitions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    const data = (await res.json()) as { record?: LedgerRecord; error?: string };
    if (!res.ok || !data.record) {
      if (res.status === 409) void loadData(isAdmin);
      throw new Error(data.error ?? '保存失败，请重试。');
    }
    const saved = data.record;
    setRecords(prev =>
      prev.some(item => item.id === saved.id)
        ? prev.map(item => (item.id === saved.id ? saved : item))
        : [...prev, saved],
    );
    setMessage(saved.archived ? '赛事已归档隐藏。' : '赛事信息已更新并同步全院视图。');
    return saved;
  }

  async function submitExperience(input: ExperienceInput) {
    const res = await fetch('/api/experiences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const data = (await res.json()) as { post?: ExperiencePost; error?: string };
    if (!res.ok || !data.post) {
      throw new Error(data.error ?? '提交未成功，请重试。');
    }
    const created = data.post;
    if (isAdmin || created.status !== 'pending') {
      setExperiences(prev => [created, ...prev]);
    }
    setMessage(
      created.status === 'pending'
        ? '记录已提交，经核实后公开展示。'
        : '记录已公开展示。',
    );
  }

  async function moderateExperience(id: string, status: ExperienceStatus) {
    const res = await fetch(`/api/experiences/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const data = (await res.json()) as { post?: ExperiencePost; error?: string };
    if (!res.ok || !data.post) {
      setMessage(data.error ?? '操作失败，请重试。');
      return;
    }
    setExperiences(prev => prev.map(p => (p.id === id ? data.post! : p)));
    setMessage(status === 'featured' ? '已设为精选经验。' : '经验贴已公开展示。');
  }

  async function deleteExperience(id: string) {
    const res = await fetch(`/api/experiences/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      setMessage('删除未完成，请重试。');
      return;
    }
    setExperiences(prev => prev.filter(p => p.id !== id));
    setMessage('已移除该条经验记录。');
  }

  async function logoutAdmin() {
    await fetch('/api/admin/session', { method: 'DELETE' });
    setIsAdmin(false);
    setExperiences(prev => prev.filter(p => p.status === 'approved' || p.status === 'featured'));
    setMessage('已退出维护模式。');
  }

  const activeRecords = useMemo(() => records.filter(r => !r.archived), [records]);

  return (
    <div className="shell">
      <a
        className="skip-link"
        href="#workspace"
        onClick={event => {
          event.preventDefault();
          document.getElementById('workspace')?.focus();
        }}
      >
        跳到正文
      </a>

      <header className="topbar">
        <div className="topbar-inner">
          <a
            href="#home"
            className="brand"
            onClick={ev => {
              ev.preventDefault();
              go('home');
            }}
          >
            <strong>江西服装学院 · 大数据学院</strong>
            <span className="brand-sep">/</span>
            <span className="brand-sub">学科竞赛目录</span>
          </a>

          <nav className="site-nav" aria-label="主导航">
            {navigation.map(({ id, title, short }) => (
              <button
                type="button"
                key={id}
                aria-label={title}
                aria-current={page === id && !resolvedPrepRow ? 'page' : undefined}
                className="nav-button"
                onClick={() => go(id)}
              >
                <span className="nav-full">{title}</span>
                <span className="nav-short">{short}</span>
                {id === 'experiences' && approvedExperiences.length > 0 && (
                  <span className="nav-badge">{approvedExperiences.length}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="topbar-meta">
            {isAdmin ? (
              <button type="button" className="admin-active-pill" onClick={() => void logoutAdmin()}>
                <ShieldCheck size={14} />
                维护模式{pendingExperiences.length > 0 ? ` (${pendingExperiences.length})` : ''} · 退出
              </button>
            ) : (
              <time dateTime={today}>更新基准：{today}</time>
            )}
          </div>
        </div>
      </header>

      <main id="workspace" className="workspace" tabIndex={-1}>
        {isAdmin && (
          <AdminPendingBar
            pendingPosts={pendingExperiences}
            records={records}
            onModerate={moderateExperience}
            onDelete={deleteExperience}
            onRead={setReadingExp}
          />
        )}

        {resolvedPrepRow && (
          <PrepDialog
            key={`${resolvedPrepRow.key}-${prepTarget?.trackId ?? ''}`}
            row={resolvedPrepRow}
            initialTrackId={prepTarget?.trackId}
            today={today}
            experiences={approvedExperiences.filter(post =>
              matchesCompetitionRow(post.competitionId, resolvedPrepRow),
            )}
            isAdmin={isAdmin}
            onClose={closePrep}
            onCopyLink={() => {
              void navigator.clipboard
                ?.writeText(window.location.href)
                .then(() => setMessage('已复制本赛事直达链接，可直接粘贴至班级或社团群。'))
                .catch(() => setMessage('请直接复制浏览器地址栏链接分享。'));
            }}
            onShareExperience={(compKey, track) =>
              setSubmitContext({ open: true, competitionId: compKey, trackName: track })
            }
            onReadExperience={setReadingExp}
            onEditRecord={rec => setEditTarget({ record: rec, isNew: false })}
            onAddTrack={family =>
              setEditTarget({
                record: { ...emptyRecord(), competition: family.title },
                isNew: true,
              })
            }
          />
        )}

        <div hidden={Boolean(resolvedPrepRow)}>
          {page === 'home' && (
            <CompetitionHall
              allRecords={records}
              today={today}
              experiences={approvedExperiences}
              isAdmin={isAdmin}
              onOpenRow={openRow}
              onOpenRecord={openRecord}
              onOpenFamily={openFamily}
              onGoCalendar={() => go('calendar')}
              onGoExperiences={() => go('experiences')}
              onShareExperience={() => setSubmitContext({ open: true })}
              onReadExperience={setReadingExp}
              onCreateCompetition={() => setEditTarget({ record: emptyRecord(), isNew: true })}
            />
          )}

          {page === 'calendar' && (
            <div className="s3-list-card">
              <div className="s3-list-header" style={{ marginBottom: '20px' }}>
                <div>
                  <h1>报名与比赛日程月历</h1>
                  <span className="s3-list-sub">
                    按月汇总已公布具体日期的报名截止与比赛评审节点，点击条目可查看完整赛事档案
                  </span>
                </div>
                <button type="button" className="button small" onClick={() => go('home')}>
                  返回赛事目录
                </button>
              </div>
              <MonthCalendar today={today} records={activeRecords} onOpen={openRecord} />
            </div>
          )}

          {page === 'experiences' && (
            <ExperiencesView
              posts={experiences}
              records={records}
              isAdmin={isAdmin}
              onShare={compKey => setSubmitContext({ open: true, competitionId: compKey })}
              onRead={setReadingExp}
              onOpenCompetitionById={openCompetitionById}
              onModerate={moderateExperience}
              onDelete={deleteExperience}
            />
          )}
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>
            江西服装学院大数据学院 · 学科竞赛资料目录 · 页面信息整理自各赛事组委会公开通知，涉及院内选拔及学分认定请以学院与校团委当届通知为准
          </p>
          <div className="footer-links">
            {isAdmin ? (
              <button type="button" className="footer-admin-btn" onClick={() => void logoutAdmin()}>
                <ShieldCheck size={14} />
                退出维护模式
              </button>
            ) : (
              <button type="button" className="footer-admin-btn" onClick={() => setShowAdminAuth(true)}>
                <Lock size={13} />
                维护管理
              </button>
            )}
          </div>
        </div>
      </footer>

      {editTarget && (
        <RecordDialog
          key={editTarget.record.id}
          record={editTarget.record}
          isNew={editTarget.isNew}
          onClose={() => setEditTarget(null)}
          onSave={saveCompetition}
          competitionOptions={familyOptions(records)}
        />
      )}

      {readingExp && (
        <ExperienceReadDialog
          post={readingExp}
          records={records}
          isAdmin={isAdmin}
          onClose={() => setReadingExp(null)}
          onOpenCompetition={openCompetitionById}
          onModerate={moderateExperience}
          onDelete={deleteExperience}
        />
      )}

      {submitContext.open && (
        <ExperienceSubmitDialog
          records={records}
          initialCompetitionId={submitContext.competitionId}
          initialTrackName={submitContext.trackName}
          isAdmin={isAdmin}
          onClose={() => setSubmitContext({ open: false })}
          onSubmit={submitExperience}
        />
      )}

      {showAdminAuth && (
        <AdminAuthDialog
          onClose={() => setShowAdminAuth(false)}
          onSuccess={() => {
            setMessage('已解锁维护模式：可在页面顶部审核经验，或在赛事详情中直接编辑。');
            void loadData(true);
          }}
        />
      )}

      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}
    </div>
  );
}
