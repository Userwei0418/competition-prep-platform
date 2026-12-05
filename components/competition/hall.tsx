'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  cleanRecordTitle,
  competitionRows,
  competitionTitleById,
  familyFor,
  matchesCompetitionRow,
  trackTitle,
  type CompetitionFamily,
  type CompetitionRow,
} from '../../lib/competition-families';
import { resolveGuide } from '../../lib/competition-guide';
import { competitionResearch } from '../../lib/competition-research';
import type { ExperiencePost } from '../../lib/experiences';
import {
  dayOffset,
  deadlineBadge,
  effectiveStatus,
  jiftMajorLabels,
  jiftMajors,
  keyTag,
  shortDate,
  type JiftMajor,
  type LedgerRecord,
} from '../../lib/ledger';
import { eventsFor, type CalendarEvent } from './calendar';
import { summarizeUsualMonths } from './prep-dialog';
import { CatalogTable, LedgerTable } from './tables';

const majorItems: Array<{ id: 'all' | JiftMajor; title: string; full: string }> = [
  { id: 'all', title: '全部专业', full: '大数据学院四个本科专业' },
  { id: '软件工程', title: '软件工程', full: jiftMajorLabels['软件工程'].full },
  { id: '数据科学', title: '数据科学', full: jiftMajorLabels['数据科学'].full },
  { id: '物联网', title: '物联网工程', full: jiftMajorLabels['物联网'].full },
  { id: '区块链', title: '区块链工程', full: jiftMajorLabels['区块链'].full },
];

type ExplorerView = 'list' | 'table' | 'catalog';

export function CompetitionHall({
  allRecords,
  today,
  experiences,
  isAdmin,
  onOpenRow,
  onOpenRecord,
  onOpenFamily,
  onGoCalendar,
  onGoExperiences,
  onShareExperience,
  onReadExperience,
  onCreateCompetition,
}: {
  allRecords: LedgerRecord[];
  today: string;
  experiences: ExperiencePost[];
  isAdmin: boolean;
  onOpenRow: (row: CompetitionRow, trackId?: string) => void;
  onOpenRecord: (record: LedgerRecord) => void;
  onOpenFamily: (family: CompetitionFamily, archived?: boolean) => void;
  onGoCalendar: () => void;
  onGoExperiences: () => void;
  onShareExperience: () => void;
  onReadExperience: (post: ExperiencePost) => void;
  onCreateCompetition: () => void;
}) {
  const activeRecords = useMemo(() => allRecords.filter(r => !r.archived), [allRecords]);

  const [viewMode, setViewMode] = useState<ExplorerView>('list');
  const [major, setMajor] = useState<'all' | JiftMajor>('all');
  const [teamFilter, setTeamFilter] = useState<'all' | 'individual' | 'team'>('all');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyFocus, setOnlyFocus] = useState(false);
  const [onlyCsIndex, setOnlyCsIndex] = useState(false);
  const [query, setQuery] = useState('');
  const [catalogFilter, setCatalogFilter] = useState<number | null>(null);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  const upcomingDeadlines = useMemo(() => {
    const future = eventsFor(activeRecords).filter(
      event => event.kind === 'deadline' && event.date >= today && event.date <= dayOffset(today, 45),
    );
    const seen = new Set<string>();
    const unique: CalendarEvent[] = [];
    for (const ev of future) {
      const fam = familyFor(ev.record);
      const k = `${ev.date}-${fam?.id ?? ev.record.id}`;
      if (!seen.has(k)) {
        seen.add(k);
        unique.push(ev);
      }
    }
    return unique.slice(0, 4);
  }, [activeRecords, today]);

  const allCompetitionRows = useMemo(() => competitionRows(activeRecords), [activeRecords]);

  const majorCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allCompetitionRows.length };
    for (const m of jiftMajors) {
      const subset = activeRecords.filter(r => resolveGuide(r).majors.includes(m));
      counts[m] = competitionRows(subset).length;
    }
    return counts;
  }, [activeRecords, allCompetitionRows.length]);

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();

    return activeRecords
      .filter(record => {
        const guide = resolveGuide(record);
        if (major !== 'all' && !guide.majors.includes(major)) return false;
        const status = effectiveStatus(record, today);
        if (onlyOpen && status !== '报名中' && status !== '赛程已公布') return false;
        if (onlyFocus && record.tag !== keyTag) return false;
        if (onlyCsIndex && !guide.computerIndex) return false;
        if (teamFilter === 'individual' && guide.teamMode !== 'individual' && guide.teamMode !== 'flexible') {
          return false;
        }
        if (teamFilter === 'team' && guide.teamMode !== 'team' && guide.teamMode !== 'flexible') {
          return false;
        }
        if (!q) return true;
        return [
          record.title,
          familyFor(record)?.title ?? '',
          record.deliverable,
          record.department,
          ...guide.majors,
          ...guide.skillTags,
          guide.tierBadge,
        ].some(text => text.toLocaleLowerCase().includes(q));
      })
      .sort((a, b) => {
        const sA = effectiveStatus(a, today);
        const sB = effectiveStatus(b, today);
        const rank = (s: string) =>
          s === '报名中' ? 0 : s === '赛程已公布' ? 1 : s === '待校内通知' ? 2 : 3;
        return (
          rank(sA) - rank(sB) ||
          (a.deadline || '9999').localeCompare(b.deadline || '9999') ||
          Number(b.priority === '优先关注') - Number(a.priority === '优先关注')
        );
      });
  }, [activeRecords, major, onlyOpen, onlyFocus, onlyCsIndex, teamFilter, query, today]);

  const listRows = useMemo(() => competitionRows(filteredRecords), [filteredRecords]);
  const recentExperiences = experiences.slice(0, 2);

  function resetAllFilters() {
    setMajor('all');
    setTeamFilter('all');
    setOnlyOpen(false);
    setOnlyFocus(false);
    setOnlyCsIndex(false);
    setQuery('');
  }

  function handleSelectCatalog(catalogNumber: number) {
    const matched = activeRecords.filter(r => r.catalog === catalogNumber);
    if (matched.length === 1) {
      onOpenRecord(matched[0]);
      return;
    }
    const rows = competitionRows(matched);
    if (rows.length === 1) {
      onOpenRow(rows[0]);
      return;
    }
    setCatalogFilter(catalogNumber);
    setViewMode('table');
  }

  const hasActiveFilters =
    major !== 'all' ||
    teamFilter !== 'all' ||
    onlyOpen ||
    onlyFocus ||
    onlyCsIndex ||
    Boolean(query.trim());

  const activeMajorTitle =
    major === 'all' ? '全院学科竞赛档案索引' : `${majorItems.find(m => m.id === major)?.title ?? major}关联赛事`;

  return (
    <div className="s3-hall-wrap">
      {/* 顶部近期截点横条（克制单行卡片，45天内有截止才出现） */}
      {upcomingDeadlines.length > 0 && (
        <section className="s3-upcoming-banner" aria-label="近期关键截点">
          <div className="s3-upcoming-items">
            <span className="s3-upcoming-tag">近期截止提醒</span>
            {upcomingDeadlines.map((ev, idx) => {
              const fam = familyFor(ev.record);
              const name = fam ? fam.title : cleanRecordTitle(ev.record);
              const left = deadlineBadge(ev.date, today);
              return (
                <button
                  key={`${ev.record.id}-${idx}`}
                  type="button"
                  className="s3-upcoming-link"
                  onClick={() => onOpenRecord(ev.record)}
                >
                  <time dateTime={ev.date}>{ev.date.slice(5)}</time>
                  <span>{name}</span>
                  {left && <em>({left})</em>}
                </button>
              );
            })}
          </div>
          <button type="button" className="text-button" onClick={onGoCalendar}>
            查看完整赛历 →
          </button>
        </section>
      )}

      {recentExperiences.length > 0 && (
        <section className="s3-upcoming-banner" aria-label="本院近期经验贴">
          <div className="s3-upcoming-items">
            <span className="s3-upcoming-tag">本院实战记录</span>
            {recentExperiences.map(post => (
              <button
                key={post.id}
                type="button"
                className="s3-upcoming-link"
                onClick={() => onReadExperience(post)}
              >
                <span>{post.title}</span>
                <em>({competitionTitleById(post.competitionId, allRecords)} · {post.authorName})</em>
              </button>
            ))}
          </div>
          <button type="button" className="text-button" onClick={onGoExperiences}>
            全部经验（{experiences.length}）→
          </button>
        </section>
      )}

      {viewMode === 'list' ? (
        <div className="s3-list-layout">
          {/* 左侧：分面筛选白卡（桌面端常驻展开；手机端首屏仅展示搜索+专业胶囊，其余折叠） */}
          <aside className="s3-sidebar-card" aria-label="赛事分面筛选">
            <div className="s3-search-row">
              <label className="s3-search-box">
                <Search size={14} />
                <input
                  type="search"
                  placeholder="搜比赛、CTF、嵌入式..."
                  value={query}
                  onChange={ev => setQuery(ev.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    className="clear-btn"
                    onClick={() => setQuery('')}
                    aria-label="清空搜索"
                  >
                    <X size={13} />
                  </button>
                )}
              </label>

              <button
                type="button"
                className={`s3-mobile-filter-toggle ${mobileMoreOpen || onlyOpen || teamFilter !== 'all' || onlyFocus || onlyCsIndex ? 'active' : ''}`}
                aria-expanded={mobileMoreOpen}
                onClick={() => setMobileMoreOpen(v => !v)}
              >
                <SlidersHorizontal size={14} />
                <span>筛选</span>
              </button>
            </div>

            <div className="s3-mobile-majors" role="tablist" aria-label="手机端专业快筛">
              {majorItems.map(({ id, title }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={major === id}
                  className={`s3-mobile-major-pill ${major === id ? 'active' : ''}`}
                  onClick={() => setMajor(id)}
                >
                  {title} ({majorCounts[id]})
                </button>
              ))}
            </div>

            <div className={`s3-collapsible-facets ${mobileMoreOpen ? 'open' : ''}`}>
              <div className="s3-facet-section s3-desktop-majors">
                <div className="s3-facet-heading">按本院专业</div>
                {majorItems.map(({ id, title, full }) => (
                  <button
                    key={id}
                    type="button"
                    title={full}
                    className={`s3-facet-item ${major === id ? 'active' : ''}`}
                    onClick={() => setMajor(id)}
                  >
                    <span>{title}</span>
                    <span className="s3-facet-count">{majorCounts[id]}</span>
                  </button>
                ))}
              </div>

              <div className="s3-facet-section">
                <div className="s3-facet-heading">按状态与参赛形式</div>
                <button
                  type="button"
                  className={`s3-facet-item ${onlyOpen ? 'active' : ''}`}
                  onClick={() => setOnlyOpen(v => !v)}
                >
                  <span>正在报名 / 已定档</span>
                </button>
                <button
                  type="button"
                  className={`s3-facet-item ${teamFilter === 'individual' ? 'active' : ''}`}
                  onClick={() => setTeamFilter(c => (c === 'individual' ? 'all' : 'individual'))}
                >
                  <span>个人独立参赛</span>
                </button>
                <button
                  type="button"
                  className={`s3-facet-item ${teamFilter === 'team' ? 'active' : ''}`}
                  onClick={() => setTeamFilter(c => (c === 'team' ? 'all' : 'team'))}
                >
                  <span>团队组队参赛</span>
                </button>
              </div>

              <div className="s3-facet-section">
                <div className="s3-facet-heading">按权威榜单</div>
                <button
                  type="button"
                  className={`s3-facet-item ${onlyFocus ? 'active' : ''}`}
                  onClick={() => setOnlyFocus(v => !v)}
                >
                  <span>全国普通高校84项目录</span>
                </button>
                <button
                  type="button"
                  className={`s3-facet-item ${onlyCsIndex ? 'active' : ''}`}
                  onClick={() => setOnlyCsIndex(v => !v)}
                >
                  <span>计算机类竞赛指数</span>
                </button>
              </div>

              {hasActiveFilters && (
                <div className="s3-facet-section">
                  <button type="button" className="s3-reset-full" onClick={resetAllFilters}>
                    <RotateCcw size={13} />
                    重置全部筛选条件
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* 右侧：豆瓣式高信息密度条目流白卡 */}
          <section className="s3-list-card" aria-label="竞赛条目列表">
            <div className="s3-list-header">
              <div>
                <h1>{activeMajorTitle}</h1>
                <span className="s3-list-sub">
                  共 {listRows.length} 项赛事 · 点击标题查看赛制拆解、往届真题与报名步骤
                </span>
              </div>

              <div className="s3-header-actions">
                <button type="button" className="button small" onClick={onShareExperience}>
                  <Plus size={13} />
                  录入经验
                </button>
                {isAdmin && (
                  <button type="button" className="button primary small" onClick={onCreateCompetition}>
                    <Plus size={13} />
                    新增赛事
                  </button>
                )}
                <div className="mode-group" role="group" aria-label="视图切换">
                  <button type="button" aria-pressed={true} onClick={() => setViewMode('list')}>
                    目录
                  </button>
                  <button type="button" aria-pressed={false} onClick={() => setViewMode('table')}>
                    全表
                  </button>
                  <button type="button" aria-pressed={false} onClick={() => setViewMode('catalog')}>
                    84项对照
                  </button>
                </div>
              </div>
            </div>

            {listRows.length > 0 ? (
              <div>
                {listRows.map(row => {
                  const primary = row.kind === 'family' ? row.records[0] : row.record;
                  const status = effectiveStatus(primary, today);
                  const countdown = deadlineBadge(primary.deadline, today);
                  const guide = resolveGuide(primary);
                  const research = competitionResearch[row.key];
                  const expCount = experiences.filter(post =>
                    matchesCompetitionRow(post.competitionId, row),
                  ).length;

                  const combinedMajors =
                    row.kind === 'family'
                      ? jiftMajors.filter(m => row.records.some(r => resolveGuide(r).majors.includes(m)))
                      : guide.majors;
                  const majorText =
                    combinedMajors.length === 4 ? '四专业通用' : combinedMajors.join('、');

                  const catalogNum =
                    row.kind === 'family'
                      ? row.records.find(r => r.catalog)?.catalog
                      : primary.catalog;
                  const rankPart = [
                    catalogNum ? `国榜 #${catalogNum}` : '',
                    guide.tierBadge && (!catalogNum || guide.tierBadge !== `84项重点 #${catalogNum}`)
                      ? guide.tierBadge
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' · ') || '学科专业赛';

                  const usualMonths = summarizeUsualMonths(primary, research?.usualMonths);

                  const summaryText =
                    research?.summary
                      ? research.summary
                      : row.kind === 'family' && row.records.length > 1
                        ? `含 ${row.records.length} 个赛道：${row.records.map(t => trackTitle(t, row.family)).join('、')}。${primary.deliverable || ''}`
                        : primary.deliverable || '点击查看考核内容、往届真题渠道与报名说明。';

                  const statusRight =
                    status === '报名中'
                      ? `报名中${primary.deadline ? ` · ${shortDate(primary.deadline)}截止` : ''}`
                      : status === '赛程已公布'
                        ? `已定档${primary.start ? ` · ${shortDate(primary.start)}开赛` : ''}`
                        : '待新届通知';

                  return (
                    <article
                      className="s3-entry-row"
                      key={row.key}
                      onClick={ev => {
                        if ((ev.target as HTMLElement).closest('a')) return;
                        onOpenRow(row, primary.id);
                      }}
                    >
                      <div className="s3-entry-main">
                        <div className="s3-entry-title-line">
                          <h3>
                            <button
                              type="button"
                              className="s3-entry-title-btn"
                              onClick={ev => {
                                ev.stopPropagation();
                                onOpenRow(row, primary.id);
                              }}
                            >
                              {row.title}
                            </button>
                          </h3>
                          {expCount > 0 && (
                            <span className="s3-exp-count-pill">{expCount} 篇本院经验</span>
                          )}
                        </div>

                        <div className="s3-entry-params">
                          <span>{rankPart}</span>
                          <i>/</i>
                          <span>常规：{usualMonths}</span>
                          <i>/</i>
                          <span>{guide.teamModeLabel}</span>
                          <i>/</i>
                          <span>适用：{majorText}</span>
                        </div>

                        <p className="s3-entry-desc">{summaryText}</p>
                      </div>

                      <div className="s3-entry-side">
                        {status === '报名中' ? (
                          <span className="s3-badge-open">
                            {statusRight}
                            {countdown ? ` (${countdown})` : ''}
                          </span>
                        ) : status === '赛程已公布' ? (
                          <span className="s3-badge-scheduled">{statusRight}</span>
                        ) : (
                          <span className="s3-badge-calm">{statusRight}</span>
                        )}

                        {guide.officialUrl && (
                          <a
                            className="s3-entry-ext"
                            href={guide.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={ev => ev.stopPropagation()}
                          >
                            官网 <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state-box">
                <p>当前筛选条件下没有匹配的赛事记录。</p>
                <button type="button" className="button small" onClick={resetAllFilters}>
                  清除筛选条件
                </button>
              </div>
            )}
          </section>
        </div>
      ) : (
        <section className="s3-list-card">
          <div className="s3-list-header" style={{ marginBottom: '12px' }}>
            <div>
              <h1>{viewMode === 'table' ? '全院竞赛完整台账表' : '全国普通高校大学生竞赛 84 项目录对照'}</h1>
              <span className="s3-list-sub">支持按列排序、导出 CSV 备份或核对全国排行榜序号</span>
            </div>
            <div className="mode-group" role="group" aria-label="视图切换">
              <button type="button" aria-pressed={false} onClick={() => setViewMode('list')}>
                返回条目目录
              </button>
              <button type="button" aria-pressed={viewMode === 'table'} onClick={() => setViewMode('table')}>
                全表
              </button>
              <button type="button" aria-pressed={viewMode === 'catalog'} onClick={() => setViewMode('catalog')}>
                84项对照
              </button>
            </div>
          </div>

          {viewMode === 'table' ? (
            <LedgerTable
              records={allRecords}
              today={today}
              isAdmin={isAdmin}
              catalogFilter={catalogFilter}
              clearCatalog={() => setCatalogFilter(null)}
              onOpenRecord={onOpenRecord}
              onOpenFamily={onOpenFamily}
            />
          ) : (
            <CatalogTable records={allRecords} onSelectCatalog={handleSelectCatalog} />
          )}
        </section>
      )}
    </div>
  );
}
