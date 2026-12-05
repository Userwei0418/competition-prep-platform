'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Link2, Pencil, Plus } from 'lucide-react';
import { trackTitle, type CompetitionFamily, type CompetitionRow } from '../../lib/competition-families';
import { resolveGuide } from '../../lib/competition-guide';
import { competitionResearch } from '../../lib/competition-research';
import type { ExternalResource } from '../../lib/competition-research-types';
import type { ExperiencePost } from '../../lib/experiences';
import {
  deadlineBadge,
  effectiveStatus,
  eventOrder,
  jiftMajors,
  publicUrl,
  recordMilestones,
  shortDate,
  type LedgerRecord,
} from '../../lib/ledger';

export function Status({ value, countdown }: { value: string; countdown?: string }) {
  if (!value) return <span className="muted">—</span>;
  const isOpen = value === '报名中';
  const isScheduled = value === '赛程已公布';
  return (
    <span className={`meta-status ${isOpen ? 'open' : isScheduled ? 'scheduled' : ''}`}>
      {isOpen && <i className="dot-open" aria-hidden="true" />}
      <span>{value}</span>
      {isOpen && countdown && <em>（{countdown}）</em>}
    </span>
  );
}

export function extractDomain(rawUrl: string): string {
  const clean = publicUrl(rawUrl);
  if (!clean) return '';
  try {
    return new URL(clean).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function summarizeUsualMonths(record: LedgerRecord, researchMonths?: string): string {
  if (researchMonths) return researchMonths;
  if (record.registration && record.registration.length <= 28) return record.registration;
  if (record.previous && record.previous.length <= 28) return record.previous;
  if (record.deadline && record.start) {
    return `${Number(record.deadline.slice(5, 7))}月报名截止 / ${Number(record.start.slice(5, 7))}月开赛`;
  }
  if (record.deadline) return `${Number(record.deadline.slice(5, 7))}月报名截止`;
  if (record.start) return `${Number(record.start.slice(5, 7))}月开赛`;
  return record.schedule ? record.schedule.slice(0, 26) : '按年度组委会通知';
}

function fallbackExternalResources(title: string): ExternalResource[] {
  const cleanName = title.split('｜')[0].replace(/[（）()]/g, ' ').trim();
  const encoded = encodeURIComponent(`${cleanName} 参赛经验`);
  const encodedWp = encodeURIComponent(`${cleanName} 历年真题`);
  const encodedGh = encodeURIComponent(cleanName);
  return [
    {
      category: '经验社区',
      label: `知乎检索：${cleanName} 参赛复盘与经验`,
      description: '往届参赛学生关于备赛周期、分工搭配与答辩注意事项的讨论记录。',
      url: `https://www.zhihu.com/search?type=content&q=${encoded}`,
    },
    {
      category: '真题题库',
      label: `CSDN 检索：${cleanName} 历年真题与解析`,
      description: '公开赛题题解、开发环境配置与作品技术总结文章。',
      url: `https://so.csdn.net/so/search?q=${encodedWp}`,
    },
    {
      category: '开源复盘',
      label: `GitHub 开源检索：${cleanName}`,
      description: '往届参赛团队公开的源码仓库、算法基线或设计文档参考。',
      url: `https://github.com/search?q=${encodedGh}&type=repositories`,
    },
  ];
}

export function PrepDialog({
  row,
  initialTrackId,
  today,
  experiences,
  isAdmin,
  onClose,
  onCopyLink,
  onShareExperience,
  onReadExperience,
  onEditRecord,
  onAddTrack,
}: {
  row: CompetitionRow;
  initialTrackId?: string;
  today: string;
  experiences: ExperiencePost[];
  isAdmin: boolean;
  onClose: () => void;
  onCopyLink?: () => void;
  onShareExperience: (competitionKey: string, trackName?: string) => void;
  onReadExperience: (post: ExperiencePost) => void;
  onEditRecord: (record: LedgerRecord) => void;
  onAddTrack: (family: CompetitionFamily) => void;
}) {
  const [activeTab, setActiveTab] = useState<'exam' | 'res' | 'reg'>('exam');

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const tracks = (() => {
    if (row.kind === 'single') return [row.record];
    const preferred = Object.keys(row.family.trackNames);
    const score = (record: LedgerRecord) =>
      preferred.includes(record.id) ? preferred.indexOf(record.id) : preferred.length;
    return [...row.records].sort((a, b) => score(a) - score(b));
  })();

  const activeRecord =
    (initialTrackId ? tracks.find(t => t.id === initialTrackId) : undefined) ?? tracks[0];
  const status = effectiveStatus(activeRecord, today);
  const countdown = deadlineBadge(activeRecord.deadline, today);
  const guide = resolveGuide(activeRecord);
  const research = competitionResearch[row.key];

  const allMilestones = tracks
    .flatMap(t =>
      recordMilestones(t).map(m => ({
        ...m,
        trackLabel: row.kind === 'family' && tracks.length > 1 ? `${trackTitle(t, row.family)} · ` : '',
      })),
    )
    .sort(eventOrder);

  const combinedMajors =
    row.kind === 'family'
      ? jiftMajors.filter(m => row.records.some(r => resolveGuide(r).majors.includes(m)))
      : guide.majors;

  const catalogNumbers = [...new Set(tracks.flatMap(r => (r.catalog ? [r.catalog] : [])))];
  const rankDisplay = [
    catalogNumbers.length > 0 ? `全国84项目录 #${catalogNumbers.join('、#')}` : '',
    guide.tierBadge,
  ]
    .filter(Boolean)
    .join(' · ') || '学科专业竞赛';

  const externalList = research?.externalResources?.length
    ? research.externalResources
    : fallbackExternalResources(row.title);

  const officialDomain = extractDomain(guide.officialUrl);
  const usualMonths = summarizeUsualMonths(activeRecord, research?.usualMonths);

  const statusHeadline =
    status === '报名中'
      ? `报名中${countdown ? ` · ${countdown}` : activeRecord.deadline ? ` · ${shortDate(activeRecord.deadline)}截止` : ''}`
      : status === '赛程已公布'
        ? `赛程已定${activeRecord.start ? ` · ${shortDate(activeRecord.start)}开赛` : ''}`
        : status || '待新届通知';

  const allEditionChanges = tracks.flatMap(t => {
    const tInfo = research?.tracks[t.id];
    if (!tInfo?.changes?.length) return [];
    const prefix =
      row.kind === 'family' && tracks.length > 1 ? `【${trackTitle(t, row.family)}】` : '';
    return tInfo.changes.map(c => ({
      ...c,
      editionLabel: `${prefix}${c.edition}`,
    }));
  });

  return (
    <article className="s3-detail-shell">
      <div className="s3-detail-topbar">
        <button type="button" className="s3-back-link" onClick={onClose}>
          <ArrowLeft size={15} />
          <span>返回全院赛事索引列表</span>
        </button>

        <div className="admin-inline-buttons">
          {onCopyLink && (
            <button type="button" className="button small" onClick={onCopyLink}>
              <Link2 size={13} />
              复制本页链接
            </button>
          )}
          {isAdmin && (
            <>
              <button type="button" className="button small" onClick={() => onEditRecord(activeRecord)}>
                <Pencil size={13} />
                编辑记录
              </button>
              {row.kind === 'family' && (
                <button type="button" className="button small" onClick={() => onAddTrack(row.family)}>
                  <Plus size={13} />
                  补充赛道
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* 上半部分：双列硬核参数档案卡 + 右侧状态与官方直达 */}
      <section className="s3-archive-card" aria-label="赛事核心档案参数">
        <div>
          <h1 className="s3-archive-title">{row.title}</h1>

          <div className="s3-kv-grid">
            <div className="s3-kv-row">
              <span className="s3-kv-label">榜单级别：</span>
              <span className="s3-kv-val">{rankDisplay}</span>
            </div>

            <div className="s3-kv-row">
              <span className="s3-kv-label">常规月份：</span>
              <span className="s3-kv-val">{usualMonths}</span>
            </div>

            <div className="s3-kv-row">
              <span className="s3-kv-label">组队人数：</span>
              <span className="s3-kv-val">{guide.teamSizeNote}</span>
            </div>

            <div className="s3-kv-row">
              <span className="s3-kv-label">报名机制：</span>
              <span className="s3-kv-val">{guide.registrationModeLabel}</span>
            </div>

            <div className="s3-kv-row">
              <span className="s3-kv-label">江服归口：</span>
              <span className="s3-kv-val">
                {activeRecord.department || '待校方确认'}
                {activeRecord.recognition ? `（${activeRecord.recognition}）` : ''}
              </span>
            </div>

            <div className="s3-kv-row">
              <span className="s3-kv-label">适用专业：</span>
              <span className="s3-kv-val">{combinedMajors.join(' / ')}</span>
            </div>

            {research?.organizer && (
              <div className="s3-kv-row s3-kv-span2">
                <span className="s3-kv-label">指导／主办：</span>
                <span className="s3-kv-val">{research.organizer}</span>
              </div>
            )}
          </div>
        </div>

        <div className="s3-archive-rail">
          <span className="s3-rail-kicker">
            {activeRecord.season ? `${activeRecord.season} · 当届状态` : '当届赛程状态'}
          </span>
          <div className={`s3-rail-status ${status === '报名中' ? '' : 'idle'}`}>
            {statusHeadline}
          </div>

          {guide.officialUrl && (
            <a
              className="s3-btn-primary"
              href={guide.officialUrl}
              target="_blank"
              rel="noreferrer"
            >
              {officialDomain ? `官网：${officialDomain}` : '访问大赛官网'}
              <ArrowUpRight size={14} />
            </a>
          )}

          {guide.noticeUrl && (
            <a
              className="s3-btn-secondary"
              href={guide.noticeUrl}
              target="_blank"
              rel="noreferrer"
            >
              查看通知／规程原文 ↗
            </a>
          )}
        </div>
      </section>

      {/* 下半部分：三栏页签按需展开 */}
      <section className="s3-body-card">
        <div className="s3-tabs-bar" role="tablist" aria-label="赛事详情分栏">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'exam'}
            className={`s3-tab ${activeTab === 'exam' ? 'active' : ''}`}
            onClick={() => setActiveTab('exam')}
          >
            比什么与往届考题
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'res'}
            className={`s3-tab ${activeTab === 'res' ? 'active' : ''}`}
            onClick={() => setActiveTab('res')}
          >
            公开题库与经验分享（{externalList.length + experiences.length}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reg'}
            className={`s3-tab ${activeTab === 'reg' ? 'active' : ''}`}
            onClick={() => setActiveTab('reg')}
          >
            报名流程与历届变动
          </button>
        </div>

        {/* 页签一：比什么与往届考题 */}
        {activeTab === 'exam' && (
          <div className="s3-prose">
            <h2 className="s3-sec-h2">整体赛制说明</h2>
            <p className="s3-lead-p">
              {research?.summary || activeRecord.deliverable || '赛事基本规则整理自组委会公开通知。'}
            </p>

            <h2 className="s3-sec-h2">
              {tracks.length > 1 ? `各赛道考核内容对比（共 ${tracks.length} 个赛道）` : '考核内容与专业切入建议'}
            </h2>

            {tracks.length <= 3 ? (
              <div className="s3-table-wrap">
                <table className="s3-track-table">
                  <thead>
                    <tr>
                      <th style={{ width: '15%' }}>对比维度</th>
                      {tracks.map(track => {
                        const tInfo = research?.tracks[track.id];
                        const heading =
                          row.kind === 'family'
                            ? trackTitle(track, row.family)
                            : tInfo?.title || row.title;
                        return (
                          <th key={track.id}>
                            <div className="s3-th-flex">
                              <span>{heading}</span>
                              {isAdmin && tracks.length > 1 && (
                                <button
                                  type="button"
                                  className="text-button"
                                  onClick={() => onEditRecord(track)}
                                >
                                  编辑
                                </button>
                              )}
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>时间与状态</strong></td>
                      {tracks.map(track => {
                        const tStatus = effectiveStatus(track, today);
                        const tInfo = research?.tracks[track.id];
                        return (
                          <td key={track.id}>
                            <Status value={tStatus} countdown={deadlineBadge(track.deadline, today)} />
                            {tInfo?.basis && <div className="s3-cell-sub">{tInfo.basis}</div>}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td><strong>考什么 / 交什么</strong></td>
                      {tracks.map(track => {
                        const tInfo = research?.tracks[track.id];
                        return (
                          <td key={track.id}>
                            {tInfo?.format || track.deliverable || '按当届赛题要求执行。'}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td><strong>参赛资格限制</strong></td>
                      {tracks.map(track => {
                        const tInfo = research?.tracks[track.id];
                        const tGuide = resolveGuide(track);
                        return <td key={track.id}>{tInfo?.eligibility || tGuide.teamSizeNote}</td>;
                      })}
                    </tr>
                    <tr>
                      <td><strong>评审与晋级</strong></td>
                      {tracks.map(track => {
                        const tInfo = research?.tracks[track.id];
                        return (
                          <td key={track.id}>
                            {tInfo?.assessment || track.schedule || '按当届组委会规程评审。'}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td><strong>本院专业建议</strong></td>
                      {tracks.map(track => {
                        const tInfo = research?.tracks[track.id];
                        const tGuide = resolveGuide(track);
                        return <td key={track.id}>{tInfo?.majorFit || tGuide.teamRoleAdvice}</td>;
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="s3-multi-tracks">
                {tracks.map((track, idx) => {
                  const tInfo = research?.tracks[track.id];
                  const tGuide = resolveGuide(track);
                  const tStatus = effectiveStatus(track, today);
                  const heading =
                    row.kind === 'family' ? trackTitle(track, row.family) : tInfo?.title || track.title;
                  return (
                    <div className="s3-track-item" key={track.id}>
                      <div className="s3-track-item-head">
                        <strong>
                          {idx + 1}. {heading}
                        </strong>
                        <Status value={tStatus} countdown={deadlineBadge(track.deadline, today)} />
                        {isAdmin && (
                          <button
                            type="button"
                            className="text-button"
                            onClick={() => onEditRecord(track)}
                          >
                            编辑此赛道
                          </button>
                        )}
                      </div>
                      <p className="s3-note-item">
                        <strong>考核内容：</strong>
                        {tInfo?.format || track.deliverable || '按当届赛题要求执行。'}
                      </p>
                      <p className="s3-note-item">
                        <strong>资格与评审：</strong>
                        {tInfo?.eligibility || tGuide.teamSizeNote}；
                        {tInfo?.assessment || track.schedule || '按当届规程评审。'}
                      </p>
                      <p className="s3-note-item" style={{ marginBottom: 0 }}>
                        <strong>专业建议：</strong>
                        {tInfo?.majorFit || tGuide.teamRoleAdvice}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {!!research?.references?.length && (
              <details className="prose-details">
                <summary>展开该赛事下设的其他方向参考（共 {research.references.length} 项）</summary>
                <ul className="prose-list">
                  {research.references.map((refItem, idx) => (
                    <li key={idx}>
                      <strong>{refItem.title}：</strong>
                      {refItem.format}（{refItem.assessment}）
                    </li>
                  ))}
                </ul>
              </details>
            )}

            {research?.pastReferences && research.pastReferences.length > 0 && (
              <>
                <h2 className="s3-sec-h2">往届真题构成与入围参考</h2>
                {research.pastReferences.map((item, idx) => (
                  <p className="s3-note-item" key={idx}>
                    <strong>
                      {item.title}（{item.tag}）：
                    </strong>
                    {item.detail}
                  </p>
                ))}
              </>
            )}

            {activeRecord.ruleNotes && (
              <>
                <h2 className="s3-sec-h2">补充规则说明</h2>
                <p className="s3-note-item">{activeRecord.ruleNotes}</p>
              </>
            )}
          </div>
        )}

        {/* 页签二：公开题库与经验分享 */}
        {activeTab === 'res' && (
          <div className="s3-prose">
            <h2 className="s3-sec-h2">公开真题靶场、开源仓库与经验检索</h2>
            <div>
              {externalList.map((res, idx) => {
                const href = publicUrl(res.url);
                if (!href) return null;
                const domain = extractDomain(href);
                return (
                  <div className="s3-res-item" key={idx}>
                    <div>
                      <a className="s3-res-link" href={href} target="_blank" rel="noreferrer">
                        {res.label}
                        <ArrowUpRight size={14} />
                      </a>
                      <p className="s3-res-desc">{res.description}</p>
                    </div>
                    {domain && <span className="s3-domain-tag">{domain}</span>}
                  </div>
                );
              })}
            </div>

            <div className="s3-exp-header-row">
              <h2 className="s3-sec-h2" style={{ margin: 0 }}>
                江服本院往届参赛记录（{experiences.length}）
              </h2>
              <button
                type="button"
                className="button small"
                onClick={() =>
                  onShareExperience(
                    row.key,
                    row.kind === 'family' ? trackTitle(activeRecord, row.family) : undefined,
                  )
                }
              >
                <Plus size={13} />
                录入参赛经验
              </button>
            </div>

            {experiences.length > 0 ? (
              <div>
                {experiences.map(post => (
                  <div className="s3-res-item" key={post.id}>
                    <div>
                      <button
                        type="button"
                        className="s3-res-btn-title"
                        onClick={() => onReadExperience(post)}
                      >
                        {post.title} →
                      </button>
                      <p className="s3-res-desc">{post.prepTimeline}</p>
                    </div>
                    <span className="s3-domain-tag">
                      {post.authorName} · {post.award}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="prose-muted-note">
                目前暂无本院学生提交该赛项的实战记录。参加过往届比赛的同学可点击右上角「录入参赛经验」免登录补充备赛周期与考场注意事项，经核实后挂载在此处。
              </p>
            )}
          </div>
        )}

        {/* 页签三：报名流程与历届变动 */}
        {activeTab === 'reg' && (
          <div className="s3-prose">
            <h2 className="s3-sec-h2">全年时间节奏与已定档节点</h2>

            {research?.annualCycle && research.annualCycle.length > 0 ? (
              <div className="s3-timeline">
                {research.annualCycle.map((phase, idx) => (
                  <div className="s3-tl-node" key={idx}>
                    <div className="s3-tl-head">
                      {phase.period} · {phase.stage}
                    </div>
                    <div className="s3-tl-desc">{phase.detail}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="prose-paragraphs">
                {activeRecord.registration && (
                  <p className="s3-note-item">
                    <strong>报名安排：</strong>
                    {activeRecord.registration}
                  </p>
                )}
                {activeRecord.schedule && (
                  <p className="s3-note-item">
                    <strong>比赛安排：</strong>
                    {activeRecord.schedule}
                  </p>
                )}
                {activeRecord.previous && (
                  <p className="s3-note-item">
                    <strong>往届时间参考：</strong>
                    {activeRecord.previous}
                  </p>
                )}
              </div>
            )}

            {allMilestones.length > 0 && (
              <div className="prose-callout">
                <strong>本届已核实具体日期（北京时间）：</strong>
                {allMilestones.map((m, i) => (
                  <span key={`${m.date}-${i}`}>
                    {i > 0 && '；'}
                    <time dateTime={m.date}>
                      {m.date}
                      {m.time ? ` ${m.time}` : ''}
                    </time>{' '}
                    {m.trackLabel}
                    {m.label}
                    {m.tentative ? '（暂定）' : ''}
                  </span>
                ))}
                。
              </div>
            )}

            <h2 className="s3-sec-h2">江服报名衔接步骤（{guide.registrationModeLabel}）</h2>
            {activeRecord.action && <p className="prose-callout">{activeRecord.action}</p>}
            {guide.registrationSteps.map((step, idx) => (
              <p className="s3-note-item" key={idx}>
                <strong>第 {idx + 1} 步：</strong>
                {step}
              </p>
            ))}
            <p className="prose-muted-note">{guide.expectationNote}</p>

            {(allEditionChanges.length > 0 || activeRecord.changeNotes) && (
              <>
                <h2 className="s3-sec-h2">近届规则演变与官方出处存档</h2>
                {allEditionChanges.map((c, idx) => {
                  const href = publicUrl(c.evidence.url);
                  return (
                    <p className="s3-note-item" key={idx}>
                      <strong>{c.editionLabel}：</strong>
                      {c.detail}
                      {href && (
                        <>
                          {' '}
                          <a className="s3-source-link" href={href} target="_blank" rel="noreferrer">
                            [{c.evidence.label} ↗]
                          </a>
                        </>
                      )}
                    </p>
                  );
                })}
                {activeRecord.changeNotes && (
                  <p className="s3-note-item">{activeRecord.changeNotes}</p>
                )}
              </>
            )}

            <div className="s3-audit-footer">
              <span>
                数据依据：{activeRecord.basis || '公开资料整理'}
                {activeRecord.schoolBasis ? ` · 校内文件：${activeRecord.schoolBasis}` : ''}
                {activeRecord.checked ? ` · 最近核验：${activeRecord.checked}` : ''}
              </span>
              {research?.sources && research.sources.length > 0 && (
                <div className="s3-audit-sources">
                  {research.sources.map(src => {
                    const href = publicUrl(src.url);
                    return href ? (
                      <a key={src.url} href={href} target="_blank" rel="noreferrer">
                        {src.label} ↗
                      </a>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
