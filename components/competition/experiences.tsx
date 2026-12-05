'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  FileText,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  competitionChoices,
  competitionTitleById,
} from '../../lib/competition-families';
import {
  awardOptions,
  experienceInputSchema,
  templateExample,
  type AwardOption,
  type ExperienceInput,
  type ExperiencePost,
  type ExperienceStatus,
  type ResourceLink,
} from '../../lib/experiences';
import { publicUrl, type LedgerRecord } from '../../lib/ledger';

export function AdminPendingBar({
  pendingPosts,
  records,
  onModerate,
  onDelete,
  onRead,
}: {
  pendingPosts: ExperiencePost[];
  records: LedgerRecord[];
  onModerate: (id: string, status: ExperienceStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onRead: (post: ExperiencePost) => void;
}) {
  const [busyId, setBusyId] = useState<string | null>(null);
  if (!pendingPosts.length) return null;

  async function act(id: string, fn: () => Promise<void>) {
    setBusyId(id);
    try {
      await fn();
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="admin-pending-bar" aria-label="待审核经验队列">
      <div className="up-head">
        <strong>待审核参赛记录（{pendingPosts.length}）</strong>
        <span className="muted-text">核实无广告及无关外链后可公开展示</span>
      </div>

      <div className="pending-list">
        {pendingPosts.map(post => (
          <article key={post.id} className="pending-item">
            <div className="pending-info">
              <div className="dir-item-sub">
                <span>{competitionTitleById(post.competitionId, records)}</span>
                {post.trackName && <span>· {post.trackName}</span>}
                <span>· {post.edition}</span>
                <span>· {post.award}</span>
                <span>· 署名：{post.authorName}</span>
              </div>
              <strong>{post.title}</strong>
              <p>
                <strong>备赛：</strong>
                {post.prepTimeline}
              </p>
              <p>
                <strong>注意：</strong>
                {post.pitfalls}
              </p>
            </div>
            <div className="pending-actions">
              <button type="button" className="button small" onClick={() => onRead(post)}>
                预览全文
              </button>
              <button
                type="button"
                className="button small primary"
                disabled={busyId === post.id}
                onClick={() => void act(post.id, () => onModerate(post.id, 'approved'))}
              >
                <Check size={14} />
                通过公开
              </button>
              <button
                type="button"
                className="button small"
                disabled={busyId === post.id}
                onClick={() => void act(post.id, () => onModerate(post.id, 'featured'))}
              >
                <Star size={14} />
                设为重点
              </button>
              <button
                type="button"
                className="button small danger-text"
                disabled={busyId === post.id}
                onClick={() => void act(post.id, () => onDelete(post.id))}
              >
                <Trash2 size={14} />
                删除
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ExperiencesView({
  posts,
  records,
  isAdmin,
  onShare,
  onRead,
  onOpenCompetitionById,
  onModerate,
  onDelete,
}: {
  posts: ExperiencePost[];
  records: LedgerRecord[];
  isAdmin: boolean;
  onShare: (competitionKey?: string) => void;
  onRead: (post: ExperiencePost) => void;
  onOpenCompetitionById: (competitionId: string) => void;
  onModerate: (id: string, status: ExperienceStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [competitionFilter, setCompetitionFilter] = useState('');
  const [awardFilter, setAwardFilter] = useState('');

  const choices = useMemo(() => competitionChoices(records), [records]);
  const publicPosts = useMemo(
    () => posts.filter(p => p.status === 'approved' || p.status === 'featured'),
    [posts],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return publicPosts.filter(post => {
      if (competitionFilter && post.competitionId !== competitionFilter) return false;
      if (awardFilter && post.award !== awardFilter) return false;
      if (!q) return true;
      const compTitle = competitionTitleById(post.competitionId, records);
      return [
        post.title,
        compTitle,
        post.trackName,
        post.authorName,
        post.prepTimeline,
        post.pitfalls,
        post.advice,
      ].some(t => t.toLocaleLowerCase().includes(q));
    });
  }, [publicPosts, competitionFilter, awardFilter, query, records]);

  return (
    <div className="directory-page">
      <header className="directory-header">
        <div className="dir-title-row">
          <div>
            <h1>往届参赛记录与经验</h1>
            <p>
              收录本院学生参加各学科竞赛后的备赛周期、工具配置与考场注意事项。无需注册账号即可录入，经核实后挂载至对应赛事页面下。
            </p>
          </div>
          <button type="button" className="button primary small" onClick={() => onShare()}>
            <Plus size={14} />
            录入参赛经验
          </button>
        </div>
      </header>

      {publicPosts.length > 0 && (
        <div className="dir-filters">
          <label className="dir-search">
            <Search size={14} />
            <input
              type="search"
              placeholder="检索标题、赛事或工具关键词..."
              aria-label="搜索经验贴"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </label>

          <label className="select-filter">
            <select
              aria-label="按赛事筛选"
              value={competitionFilter}
              onChange={event => setCompetitionFilter(event.target.value)}
            >
              <option value="">全部关联赛事</option>
              {choices.map(choice => (
                <option key={choice.key} value={choice.key}>
                  {choice.title}
                </option>
              ))}
            </select>
          </label>

          <div className="dir-chips">
            <button
              type="button"
              className={`filter-link ${awardFilter === '' ? 'active' : ''}`}
              onClick={() => setAwardFilter('')}
            >
              全部阶段
            </button>
            {awardOptions.map(option => (
              <button
                key={option}
                type="button"
                className={`filter-link ${awardFilter === option ? 'active' : ''}`}
                onClick={() => setAwardFilter(cur => (cur === option ? '' : option))}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      {publicPosts.length === 0 ? (
        <section className="archive-empty-note">
          <h2>暂无已录入的院内参赛记录</h2>
          <p>
            本栏目仅展示本院学生实际提交并核实的参赛复盘，不预置虚构样例。参加过往届竞赛的同学（无论获奖或完赛）均可补充备赛时间安排、所用工具及现场注意事项，供后续参赛同学查阅参考。
          </p>
          <div className="archive-empty-actions">
            <button type="button" className="button small" onClick={() => onShare()}>
              <Plus size={14} />
              补充第一条参赛记录
            </button>
          </div>

          <details className="prose-details">
            <summary>查看录入字段说明（结构示例，非真实参赛记录）</summary>
            <ul className="prose-list">
              <li>
                <strong>备赛准备与工具路线：</strong>
                {templateExample.prepTimeline}
              </li>
              <li>
                <strong>实战过程与注意事项：</strong>
                {templateExample.pitfalls}
              </li>
              <li>
                <strong>组队与起步建议：</strong>
                {templateExample.advice}
              </li>
            </ul>
          </details>
        </section>
      ) : filtered.length > 0 ? (
        <div className="directory-list">
          {filtered.map(post => {
            const compName = competitionTitleById(post.competitionId, records);
            return (
              <article
                key={post.id}
                className="dir-item"
                onClick={ev => {
                  if ((ev.target as HTMLElement).closest('.no-card-open')) return;
                  onRead(post);
                }}
              >
                <div className="dir-item-main">
                  <div className="dir-item-head">
                    <h3>
                      <button
                        type="button"
                        className="dir-title-btn"
                        onClick={ev => {
                          ev.stopPropagation();
                          onRead(post);
                        }}
                      >
                        {post.title}
                      </button>
                    </h3>
                    <span className="dir-tag">{post.award}</span>
                    {post.status === 'featured' && <span className="dir-tag">重点参考</span>}
                  </div>
                  <p className="dir-item-desc">{post.prepTimeline}</p>
                  <div className="dir-item-sub">
                    <button
                      type="button"
                      className="text-button no-card-open"
                      onClick={ev => {
                        ev.stopPropagation();
                        onOpenCompetitionById(post.competitionId);
                      }}
                    >
                      {compName} ↗
                    </button>
                    <span>·</span>
                    <span>
                      {post.authorName}
                      {post.authorGrade ? `（${post.authorGrade}）` : ''}
                    </span>
                    <span>·</span>
                    <span>{post.edition}</span>
                  </div>
                </div>

                <div className="dir-item-side no-card-open">
                  <button type="button" className="text-button" onClick={() => onRead(post)}>
                    阅读全文 →
                  </button>
                  {isAdmin && (
                    <div className="admin-inline-buttons">
                      <button
                        type="button"
                        className="text-button"
                        onClick={() =>
                          void onModerate(
                            post.id,
                            post.status === 'featured' ? 'approved' : 'featured',
                          )
                        }
                      >
                        {post.status === 'featured' ? '取消重点' : '设为重点'}
                      </button>
                      <button
                        type="button"
                        className="text-button danger-text"
                        onClick={() => void onDelete(post.id)}
                      >
                        删除
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state-box">
          <p>当前筛选条件下没有匹配的参赛记录。</p>
          <button
            type="button"
            className="button small"
            onClick={() => {
              setQuery('');
              setCompetitionFilter('');
              setAwardFilter('');
            }}
          >
            重置筛选
          </button>
        </div>
      )}
    </div>
  );
}

export function ExperienceReadDialog({
  post,
  records,
  isAdmin,
  onClose,
  onOpenCompetition,
  onModerate,
  onDelete,
}: {
  post: ExperiencePost;
  records: LedgerRecord[];
  isAdmin: boolean;
  onClose: () => void;
  onOpenCompetition: (competitionId: string) => void;
  onModerate: (id: string, status: ExperienceStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const compName = competitionTitleById(post.competitionId, records);

  return (
    <dialog
      ref={dialog}
      className="record-dialog"
      aria-labelledby="exp-read-title"
      onCancel={onClose}
      onClick={ev => {
        if (ev.target === dialog.current) onClose();
      }}
    >
      <div className="dialog-head">
        <div>
          <span className="eyebrow">
            {compName}
            {post.trackName ? ` · ${post.trackName}` : ''} · {post.award}
          </span>
          <h2 id="exp-read-title">{post.title}</h2>
          <p className="author-byline">
            署名：{post.authorName}
            {post.authorGrade ? ` · ${post.authorGrade}` : ''} · {post.edition}
          </p>
        </div>
        <button type="button" className="icon-button" aria-label="关闭经验详情" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="dialog-content">
        <section className="exp-detail-block">
          <h3>一、备赛准备与工具路线</h3>
          <p>{post.prepTimeline}</p>
        </section>

        <section className="exp-detail-block">
          <h3>二、参赛过程与注意事项</h3>
          <p>{post.pitfalls}</p>
        </section>

        {post.advice && (
          <section className="exp-detail-block">
            <h3>三、补充建议</h3>
            <p>{post.advice}</p>
          </section>
        )}

        {post.resourceLinks.length > 0 && (
          <section className="exp-detail-block">
            <h3>参考资料链接</h3>
            <ul className="resource-list">
              {post.resourceLinks.map((link, idx) => {
                const href = publicUrl(link.url);
                return href ? (
                  <li key={idx}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {link.label}
                      <ArrowUpRight size={13} />
                    </a>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
        )}
      </div>

      <div className="dialog-actions">
        <div className="admin-inline-buttons">
          <button
            type="button"
            className="button small"
            onClick={() => {
              onClose();
              onOpenCompetition(post.competitionId);
            }}
          >
            查看对应赛事说明 →
          </button>
          {isAdmin && post.status === 'pending' && (
            <button
              type="button"
              className="button primary small"
              onClick={() => {
                void onModerate(post.id, 'approved');
                onClose();
              }}
            >
              通过公开
            </button>
          )}
          {isAdmin && (
            <button
              type="button"
              className="button small danger-text"
              onClick={() => {
                void onDelete(post.id);
                onClose();
              }}
            >
              删除
            </button>
          )}
        </div>
        <button type="button" className="button small" onClick={onClose}>
          关闭
        </button>
      </div>
    </dialog>
  );
}

export function ExperienceSubmitDialog({
  records,
  initialCompetitionId,
  initialTrackName,
  isAdmin,
  onClose,
  onSubmit,
}: {
  records: LedgerRecord[];
  initialCompetitionId?: string;
  initialTrackName?: string;
  isAdmin: boolean;
  onClose: () => void;
  onSubmit: (input: ExperienceInput) => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const choices = useMemo(() => competitionChoices(records), [records]);

  const [competitionId, setCompetitionId] = useState(
    () => initialCompetitionId || choices[0]?.key || '',
  );
  const [trackName, setTrackName] = useState(initialTrackName ?? '');
  const [edition, setEdition] = useState('2026年');
  const [award, setAward] = useState<AwardOption>('省级二／三等奖');
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorGrade, setAuthorGrade] = useState('');
  const [prepTimeline, setPrepTimeline] = useState('');
  const [pitfalls, setPitfalls] = useState('');
  const [advice, setAdvice] = useState('');
  const [links, setLinks] = useState<ResourceLink[]>([]);
  const [publishImmediately, setPublishImmediately] = useState(isAdmin);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const selectedChoice = choices.find(c => c.key === competitionId);

  function updateLink(index: number, patch: Partial<ResourceLink>) {
    setLinks(prev => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanLinks = links.filter(l => l.label.trim() || l.url.trim());
    const parsed = experienceInputSchema.safeParse({
      competitionId,
      trackName,
      edition,
      award,
      title,
      authorName,
      authorGrade,
      prepTimeline,
      pitfalls,
      advice,
      resourceLinks: cleanLinks,
      publishImmediately: isAdmin ? publishImmediately : false,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? '请检查表单内容。');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit(parsed.data);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '提交未完成，请稍后重试。');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="record-dialog"
      aria-labelledby="exp-submit-title"
      onCancel={ev => {
        if (submitting) ev.preventDefault();
        else onClose();
      }}
      onClick={ev => {
        if (!submitting && ev.target === dialog.current) onClose();
      }}
    >
      <div className="dialog-head">
        <div>
          <span className="eyebrow">免注册录入 · 核实后展示</span>
          <h2 id="exp-submit-title">录入往届参赛经验</h2>
        </div>
        <button
          type="button"
          className="icon-button"
          aria-label="关闭经验投稿"
          disabled={submitting}
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="record-form">
        <div className="dialog-content">
          <div className="field-grid">
            <label>
              关联赛事 *
              <select
                required
                value={competitionId}
                onChange={ev => {
                  setCompetitionId(ev.target.value);
                  setTrackName('');
                }}
              >
                {choices.map(choice => (
                  <option key={choice.key} value={choice.key}>
                    {choice.title}
                  </option>
                ))}
              </select>
            </label>

            <label>
              具体赛道／组别（选填）
              <input
                list="exp-track-suggestions"
                placeholder="如：Python 大学B组 / 大数据应用"
                value={trackName}
                onChange={ev => setTrackName(ev.target.value)}
              />
              <datalist id="exp-track-suggestions">
                {(selectedChoice?.tracks ?? []).map(t => (
                  <option key={t} value={t} />
                ))}
              </datalist>
            </label>

            <label>
              参赛年份／届次 *
              <input
                required
                placeholder="如：2026年（第17届）"
                value={edition}
                onChange={ev => setEdition(ev.target.value)}
              />
            </label>

            <label>
              取得成绩或参与阶段 *
              <select value={award} onChange={ev => setAward(ev.target.value as AwardOption)}>
                {awardOptions.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label>
              公开署名或昵称 *
              <input
                required
                placeholder="如：23级数科 王同学 / 匿名"
                value={authorName}
                onChange={ev => setAuthorName(ev.target.value)}
              />
            </label>

            <label>
              年级与专业方向（选填）
              <input
                placeholder="如：2023级 数据科学与大数据技术"
                value={authorGrade}
                onChange={ev => setAuthorGrade(ev.target.value)}
              />
            </label>
          </div>

          <div className="long-fields">
            <label>
              标题 *
              <input
                required
                placeholder="如：蓝桥杯 Python 省赛备赛周期与刷题记录"
                value={title}
                onChange={ev => setTitle(ev.target.value)}
              />
            </label>

            <label>
              备赛准备与工具路线 *（至少 15 字）
              <textarea
                required
                rows={4}
                placeholder="说明准备周期、刷过的公开题单或使用过的开发与建模工具。"
                value={prepTimeline}
                onChange={ev => setPrepTimeline(ev.target.value)}
              />
            </label>

            <label>
              参赛过程与注意事项 *（至少 10 字）
              <textarea
                required
                rows={3}
                placeholder="报名审核、考试环境、数据清洗、作品打包或现场答辩中的具体注意事项。"
                value={pitfalls}
                onChange={ev => setPitfalls(ev.target.value)}
              />
            </label>

            <label>
              补充建议（选填）
              <textarea
                rows={2}
                placeholder="如适用年级、组队角色搭配建议等。"
                value={advice}
                onChange={ev => setAdvice(ev.target.value)}
              />
            </label>
          </div>

          <section className="milestone-edit">
            <div className="section-title">
              <div>
                <FileText size={15} />
                <h3>公开参考链接（选填，最多 3 条）</h3>
              </div>
              {links.length < 3 && (
                <button
                  type="button"
                  className="button small"
                  onClick={() => setLinks(prev => [...prev, { label: '', url: '' }])}
                >
                  <Plus size={13} />
                  添加链接
                </button>
              )}
            </div>
            {links.map((item, idx) => (
              <div className="link-input-row" key={idx}>
                <input
                  placeholder="资料名称（如：开源代码仓库 / 官方样题）"
                  value={item.label}
                  onChange={ev => updateLink(idx, { label: ev.target.value })}
                />
                <input
                  type="url"
                  placeholder="https://..."
                  value={item.url}
                  onChange={ev => updateLink(idx, { url: ev.target.value })}
                />
                <button
                  type="button"
                  className="icon-button"
                  aria-label="移除该链接"
                  onClick={() => setLinks(prev => prev.filter((_, i) => i !== idx))}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </section>

          {isAdmin && (
            <label className="check admin-direct-check">
              <input
                type="checkbox"
                checked={publishImmediately}
                onChange={ev => setPublishImmediately(ev.target.checked)}
              />
              当前处于维护模式：提交后直接公开展示
            </label>
          )}
        </div>

        {error && (
          <p role="alert" className="dialog-error">
            {error}
          </p>
        )}

        <div className="dialog-actions">
          <button type="button" className="button small" disabled={submitting} onClick={onClose}>
            取消
          </button>
          <button className="button primary small" disabled={submitting}>
            {submitting ? '正在提交...' : '提交记录'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
