'use client';

import { Fragment, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronRight, Columns3, Download, Filter, Layers3, Search } from 'lucide-react';
import { competitionRows, familyFor, type CompetitionFamily, type CompetitionRow } from '../../lib/competition-families';
import { resolveGuide } from '../../lib/competition-guide';
import { catalog, categories, effectiveStatus, jiftMajorLabels, jiftMajors, keyTag, publicUrl, statuses, type JiftMajor, type LedgerRecord } from '../../lib/ledger';
import { Status } from './prep-dialog';

const columns = [
  ['title', '赛事／赛项'],
  ['status', '当前状态'],
  ['deadline', '报名／交稿截止'],
  ['start', '比赛／评审开始'],
  ['category', '专业方向'],
  ['tag', '重点标签'],
  ['action', '跟进节点'],
  ['end', '比赛／评审结束'],
  ['priority', '跟进优先级'],
  ['registration', '报名安排'],
  ['schedule', '比赛安排'],
  ['deliverable', '比赛与产出'],
  ['department', '江服归口'],
  ['recognition', '江服认定'],
  ['season', '届次／赛季'],
  ['basis', '日期依据'],
  ['previous', '往届参考'],
  ['checked', '核验日期'],
  ['catalog', '目录序号'],
  ['source', '官方或承办方来源'],
  ['scheduleSource', '赛程来源'],
  ['schoolBasis', '江服目录依据'],
  ['id', '赛事键'],
] as const;

type Column = typeof columns[number][0];
type TableMode = 'time' | 'category' | 'focus' | 'archived';
const initialColumns = columns.slice(0, 6).map(column => column[0]);

function download(name: string, type: string, text: string) {
  const href = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = href;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

function csvCell(value: unknown) {
  let text = value == null ? '' : String(value);
  if (/^[\s]*[=+@-]|^[\t\r\n]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}

function exportCsv(rows: LedgerRecord[]) {
  const body = [
    columns.map(column => csvCell(column[1])).join(','),
    ...rows.map(row => columns.map(([column]) => csvCell(row[column])).join(',')),
  ].join('\r\n');
  download('江服备赛赛事台账.csv', 'text/csv;charset=utf-8', `\ufeff${body}`);
}

export function LedgerTable({
  records,
  today,
  isAdmin,
  catalogFilter,
  clearCatalog,
  onOpenRecord,
  onOpenFamily,
}: {
  records: LedgerRecord[];
  today: string;
  isAdmin: boolean;
  catalogFilter: number | null;
  clearCatalog: () => void;
  onOpenRecord: (record: LedgerRecord) => void;
  onOpenFamily: (family: CompetitionFamily, archived?: boolean) => void;
}) {
  const [view, setView] = useState<TableMode>('time');
  const [query, setQuery] = useState('');
  const [major, setMajor] = useState<'' | JiftMajor>('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<Column[]>(initialColumns);
  const [sort, setSort] = useState<{ column: Column; direction: 1 | -1 }>({ column: 'deadline', direction: 1 });

  const normalized = query.trim().toLocaleLowerCase();
  const hasFilters = Boolean(query || major || category || status || catalogFilter !== null);
  const activeColumns = columns.filter(([key]) => visibleColumns.includes(key));

  const matching = useMemo(
    () =>
      records
        .filter(record => {
          if (record.archived !== (view === 'archived')) return false;
          if (view === 'focus' && record.tag !== keyTag) return false;
          if (catalogFilter !== null && record.catalog !== catalogFilter) return false;
          if (major && !resolveGuide(record).majors.includes(major)) return false;
          if (category && record.category !== category) return false;
          const currentStatus = effectiveStatus(record, today);
          if (status && currentStatus !== status) return false;
          return (
            !normalized ||
            [
              record.title,
              record.id,
              record.trackName ?? '',
              familyFor(record)?.title ?? '',
              record.deliverable,
              record.action,
              record.department,
            ].some(value => value.toLocaleLowerCase().includes(normalized))
          );
        })
        .sort((a, b) => {
          const first = sort.column === 'status' ? effectiveStatus(a, today) : a[sort.column];
          const second = sort.column === 'status' ? effectiveStatus(b, today) : b[sort.column];
          if (!first && second) return 1;
          if (first && !second) return -1;
          const order =
            typeof first === 'number' && typeof second === 'number'
              ? first - second
              : String(first ?? '').localeCompare(String(second ?? ''), 'zh-CN');
          return (
            order * sort.direction ||
            (a.start || '9999').localeCompare(b.start || '9999') ||
            a.title.localeCompare(b.title, 'zh-CN')
          );
        }),
    [records, view, major, category, status, normalized, sort, catalogFilter, today],
  );

  const competitionList = competitionRows(matching);
  const categoryOf = (row: CompetitionRow) => {
    const values = row.kind === 'single' ? [row.record.category] : [...new Set(row.records.map(record => record.category))];
    return values.length > 1 ? '跨方向赛事' : values[0] || '未分类';
  };
  const categoryOrder = [...new Set([...categories, '跨方向赛事', ...competitionList.map(categoryOf)])];
  const grouped =
    view === 'category'
      ? categoryOrder
          .map(cat => [cat, competitionList.filter(row => categoryOf(row) === cat)] as const)
          .filter(([, rows]) => rows.length)
      : ([['', competitionList]] as const);

  const competitionCount = competitionList.length;
  const focus = competitionRows(records.filter(record => record.tag === keyTag && !record.archived)).length;
  const archived = competitionRows(records.filter(record => record.archived)).length;
  const tabs: [TableMode, string][] = [
    ['time', '按时间'],
    ['category', '按专业方向'],
    ['focus', '84 项重点'],
    ...(isAdmin || archived > 0 ? ([['archived', '已归档']] as [TableMode, string][]) : []),
  ];

  function clearFilters() {
    setQuery('');
    setMajor('');
    setCategory('');
    setStatus('');
    clearCatalog();
  }

  function switchView(next: TableMode) {
    setView(next);
    setSort({ column: 'deadline', direction: 1 });
  }

  function switchSort(column: Column) {
    setSort(current => ({ column, direction: current.column === column && current.direction === 1 ? -1 : 1 }));
  }

  function cell(record: LedgerRecord, key: Column) {
    const value = key === 'status' ? effectiveStatus(record, today) : record[key];
    if (key === 'title') {
      return (
        <button className="record-title" onClick={() => onOpenRecord(record)}>
          {record.title}
        </button>
      );
    }
    if (key === 'status') return <Status value={String(value)} />;
    if (key === 'tag' && value) return <span className="plain-tag">84 项重点</span>;
    if ((key === 'source' || key === 'scheduleSource') && value) {
      const href = publicUrl(String(value));
      return href ? (
        <a href={href} rel="noreferrer" target="_blank">
          打开来源
        </a>
      ) : (
        '—'
      );
    }
    if ((key === 'deadline' || key === 'start' || key === 'end' || key === 'checked') && value) {
      return <time dateTime={String(value)}>{String(value)}</time>;
    }
    return value ? String(value) : <span className="muted">—</span>;
  }

  function familyCell(family: CompetitionFamily, tracks: LedgerRecord[], key: Column) {
    if (key === 'title') {
      return (
        <button className="record-title family-title" onClick={() => onOpenFamily(family, view === 'archived')}>
          <ChevronRight size={17} aria-hidden="true" />
          <span>
            <strong>{family.title}</strong>
            <small>{tracks.length > 1 ? `${tracks.length} 个赛道 · 点击查看指南` : '查看备赛指南'}</small>
          </span>
        </button>
      );
    }
    if (key === 'tag') {
      return tracks.some(record => record.tag === keyTag) ? (
        <span className="plain-tag">84 项重点</span>
      ) : (
        <span className="muted">—</span>
      );
    }
    const values = [
      ...new Set(
        tracks
          .map(record => (key === 'status' ? effectiveStatus(record, today) : record[key]))
          .filter(Boolean),
      ),
    ];
    if ((key === 'deadline' || key === 'start' || key === 'end') && values.length === 1 && tracks.some(record => !record[key])) {
      const date = String(values[0]);
      return (
        <span className="family-dates">
          <time dateTime={date}>{date}</time>
          <small>部分赛道已定</small>
        </span>
      );
    }
    if (values.length < 2) return cell(tracks.find(record => record[key]) ?? tracks[0], key);
    if (key === 'status') return <span className="soft-tag" title={values.join('、')}>各赛道不同</span>;
    if (key === 'deadline' || key === 'start' || key === 'end' || key === 'checked') {
      const dates = values.map(String).sort();
      return (
        <span className="family-dates" title={dates.join('、')}>
          <time dateTime={dates[0]}>{dates[0]}</time>
          <small>另 {dates.length - 1} 个日期</small>
        </span>
      );
    }
    if (key === 'category') return <span title={values.join('、')}>{values.length} 个专业方向</span>;
    return <span className="muted">点开分赛道查看</span>;
  }

  return (
    <section className="table-card">
      <div className="table-tabs" aria-label="台账子视图">
        {tabs.map(([id, label]) => (
          <button key={id} className="table-tab" aria-pressed={view === id} onClick={() => switchView(id)}>
            {label}
            {id === 'focus' && <span>{focus}</span>}
            {id === 'archived' && archived > 0 && <span>{archived}</span>}
          </button>
        ))}
      </div>
      <div className="table-toolbar">
        <label className="search-box">
          <Search size={17} />
          <input
            placeholder="搜索赛事或跟进内容"
            aria-label="搜索赛事"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </label>
        <div className="filter-row">
          <label className="select-filter">
            <Filter size={16} />
            <select aria-label="适用专业" value={major} onChange={event => setMajor(event.target.value as '' | JiftMajor)}>
              <option value="">全部专业</option>
              {jiftMajors.map(item => (
                <option key={item} value={item}>
                  {jiftMajorLabels[item].full}
                </option>
              ))}
            </select>
          </label>
          <label className="select-filter">
            <select aria-label="专业方向" value={category} onChange={event => setCategory(event.target.value)}>
              <option value="">全部方向</option>
              {categories.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="select-filter">
            <select aria-label="报名状态" value={status} onChange={event => setStatus(event.target.value)}>
              <option value="">全部状态</option>
              {statuses.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="table-tools">
          <details className="menu">
            <summary className="button small">
              <Columns3 size={16} />
              显示列
            </summary>
            <div className="menu-content">
              {columns.map(([id, label]) => (
                <label key={id} className="check">
                  <input
                    type="checkbox"
                    disabled={id === 'title'}
                    checked={visibleColumns.includes(id)}
                    onChange={event =>
                      setVisibleColumns(current =>
                        event.target.checked ? [...current, id] : current.filter(column => column !== id),
                      )
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </details>
          <details className="menu">
            <summary className="button small">
              <Download size={16} />
              导出
            </summary>
            <div className="menu-content export-menu">
              <button onClick={() => exportCsv(matching)}>当前视图 CSV</button>
              <button
                onClick={() =>
                  download(
                    '江服备赛平台数据备份.json',
                    'application/json',
                    JSON.stringify({ format: 2, exportedAt: new Date().toISOString(), records, catalog }, null, 2),
                  )
                }
              >
                全部台账 JSON
              </button>
            </div>
          </details>
        </div>
      </div>

      {hasFilters && catalogFilter === null && (
        <div className="catalog-filter">
          <span>筛选结果 · {competitionCount} 项赛事</span>
          <button className="text-button" onClick={clearFilters}>
            清除筛选
          </button>
        </div>
      )}
      {catalogFilter !== null && (
        <div className="catalog-filter">
          <span>全国普通高校竞赛目录第 {catalogFilter} 项关联赛事</span>
          <button className="text-button" onClick={clearFilters}>
            显示全部赛事
          </button>
        </div>
      )}

      <div className="table-scroll" tabIndex={0} aria-label="滚动查看赛事台账">
        <table className="ledger-table">
          <thead>
            <tr>
              {activeColumns.map(([key, label]) => (
                <th
                  key={key}
                  scope="col"
                  className={`col-${key}`}
                  aria-sort={sort.column === key ? (sort.direction === 1 ? 'ascending' : 'descending') : undefined}
                >
                  <button onClick={() => switchSort(key)}>
                    {label}
                    {sort.column === key && (sort.direction === 1 ? <ArrowUp size={13} /> : <ArrowDown size={13} />)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grouped.map(([group, rows]) => (
              <Fragment key={group}>
                {group && (
                  <tr className="group-row">
                    <th scope="rowgroup" colSpan={activeColumns.length}>
                      <Layers3 size={15} />
                      {group}
                      <span>{rows.length} 项</span>
                    </th>
                  </tr>
                )}
                {rows.map(row =>
                  row.kind === 'single' ? (
                    <tr key={row.record.id}>
                      {activeColumns.map(([key]) => (
                        <td className={`col-${key}`} key={key}>
                          {cell(row.record, key)}
                        </td>
                      ))}
                    </tr>
                  ) : (
                    <tr key={row.family.id} data-competition-family={row.family.id} className="family-row">
                      {activeColumns.map(([key]) => (
                        <td className={`col-${key}`} key={key}>
                          {familyCell(row.family, row.records, key)}
                        </td>
                      ))}
                    </tr>
                  ),
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {!matching.length && <p className="empty">当前筛选条件下没有匹配的赛事。</p>}
      <div className="table-footer">
        <span role="status">
          {competitionCount} 项赛事
          {competitionCount !== matching.length && ` · ${matching.length} 条赛道记录`}
        </span>
        <span>点击赛事名称打开完整备赛指引</span>
      </div>
    </section>
  );
}

export function CatalogTable({
  records,
  onSelectCatalog,
}: {
  records: LedgerRecord[];
  onSelectCatalog: (catalogNumber: number) => void;
}) {
  const [query, setQuery] = useState('');
  const [relevance, setRelevance] = useState('');
  const filtered = catalog
    .filter(
      entry =>
        (!relevance || entry.relevance === relevance) &&
        (!query.trim() ||
          `${entry.title} ${entry.number} ${entry.category}`
            .toLocaleLowerCase()
            .includes(query.trim().toLocaleLowerCase())),
    )
    .sort((a, b) => a.number - b.number);
  const relevantOptions = [...new Set(catalog.map(entry => entry.relevance))];
  const tracked = new Set(records.filter(record => !record.archived).map(record => record.catalog));

  return (
    <section className="table-card">
      <div className="table-toolbar">
        <label className="search-box">
          <Search size={17} />
          <input
            aria-label="搜索全国目录"
            placeholder="搜索 84 项目录名称或序号"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </label>
        <label className="select-filter">
          <select aria-label="关联程度" value={relevance} onChange={event => setRelevance(event.target.value)}>
            <option value="">全部关联程度</option>
            {relevantOptions.map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <div className="table-tools">
          <a className="button small" href={publicUrl(catalog[0].source)} rel="noreferrer" target="_blank">
            查看全国 84 项目录原文 ↗
          </a>
        </div>
      </div>
      <div className="table-scroll" tabIndex={0} aria-label="滚动查看全国目录">
        <table className="ledger-table catalog-table">
          <thead>
            <tr>
              <th>序号</th>
              <th>赛事名称</th>
              <th>关联程度</th>
              <th>专业方向</th>
              <th>江服归口</th>
              <th>比赛内容</th>
              <th>备赛指南</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(entry => (
              <tr key={entry.number}>
                <td className="number">{entry.number}</td>
                <td>
                  <strong>{entry.title}</strong>
                </td>
                <td>
                  <span className={entry.relevance === '直接相关' ? 'plain-tag' : 'soft-tag'}>
                    {entry.relevance}
                  </span>
                </td>
                <td>{entry.category}</td>
                <td>{entry.department || '待核实'}</td>
                <td>{entry.description}</td>
                <td>
                  {tracked.has(entry.number) ? (
                    <button className="text-button" onClick={() => onSelectCatalog(entry.number)}>
                      查看指南 →
                    </button>
                  ) : (
                    <span className="muted">暂未入库</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!filtered.length && <p className="empty">没有匹配的全国目录条目。</p>}
      <div className="table-footer">
        <span>已筛选出与计算机、数据科学相关的 {filtered.length} 项全国目录赛事</span>
        <span>基于中国高等教育学会排行榜目录核对</span>
      </div>
    </section>
  );
}
