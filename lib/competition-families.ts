import type { LedgerRecord } from './ledger';

export type CompetitionFamily = {
  id: string;
  title: string;
  trackNames: Record<string, string>;
};

const sources: CompetitionFamily[] = [
  {
    id: 'ciscn',
    title: '全国大学生信息安全竞赛（CISCN）',
    trackNames: {
      'ciscn-practice': '创新实践能力赛（防护／攻防赛）',
      'ciscn-works': '信息安全作品赛（系统研发类）',
    },
  },
  {
    id: 'lanqiao',
    title: '蓝桥杯全国软件和信息技术专业人才大赛',
    trackNames: {
      'lanqiao-python': 'Python 程序设计',
      'lanqiao-data': '数据分析与可视化',
      'lanqiao-ai-agent': '智能体开发',
      'lanqiao-iot': '物联网设计与开发（电子赛）',
    },
  },
  {
    id: 'c4',
    title: '中国高校计算机大赛（C4）',
    trackNames: {
      gplt: '团体程序设计天梯赛',
      'c4-bigdata': '大数据挑战赛',
      'c4-wechat': '微信小程序应用开发赛',
      'c4-mobile': '移动应用创新赛',
      'c4-ai': '人工智能创意赛',
      'c4-network': '网络技术挑战赛',
      'c4-embedded': '嵌入式设计赛',
      'c4-hci': '智能交互创新赛',
      'c4-aigc': 'AIGC 创新赛',
    },
  },
  {
    id: 'aic',
    title: '全球校园人工智能算法精英大赛（AIC）',
    trackNames: {
      aic: '年度主赛',
      'aic-sim': '智能驾驶感知与决策仿真专项赛',
    },
  },
  { id: 'huawei-ict', title: '华为 ICT 大赛', trackNames: { 'huawei-ict': '中国赛及全球赛总览' } },
  { id: '4c', title: '中国大学生计算机设计大赛（4C）', trackNames: { '4c': '江西赛区及国赛总览' } },
  { id: 'matihorse', title: '码蹄杯全国大学生程序设计大赛', trackNames: { matihorse: '本科院校赛道' } },
];

function normalize(name: string) {
  return name.trim().normalize('NFKC').replace(/\s+/g, '').toLocaleLowerCase('zh-CN');
}

export function familyFor(record: LedgerRecord): CompetitionFamily | undefined {
  if (record.competition === undefined) return sources.find(family => Object.hasOwn(family.trackNames, record.id));
  const title = record.competition.trim();
  if (!title) return undefined;
  const match = normalize(title);
  return (
    sources.find(
      family =>
        normalize(family.title) === match ||
        family.id === match ||
        (family.id === 'lanqiao' && match === '蓝桥杯'),
    ) ?? { id: `custom:${match}`, title, trackNames: {} }
  );
}

export function trackTitle(record: LedgerRecord, family: CompetitionFamily) {
  return record.trackName?.trim() || family.trackNames[record.id] || record.title.split('｜').slice(1).join('｜') || record.title;
}

export function cleanRecordTitle(record: LedgerRecord) {
  return record.title.replace(/^「(.+?)」/, '$1 · ').replace('｜', ' · ');
}

export function familyOptions(records: LedgerRecord[]) {
  return [...new Set([...sources.map(family => family.title), ...records.flatMap(record => familyFor(record)?.title ?? [])])];
}

export type CompetitionRow =
  | { kind: 'single'; key: string; title: string; record: LedgerRecord }
  | { kind: 'family'; key: string; title: string; family: CompetitionFamily; records: LedgerRecord[] };

export function competitionRows(records: LedgerRecord[]): CompetitionRow[] {
  const families = new Map<string, LedgerRecord[]>();
  const result: CompetitionRow[] = [];
  for (const record of records) {
    const family = familyFor(record);
    if (!family) {
      result.push({ kind: 'single', key: record.id, title: cleanRecordTitle(record), record });
      continue;
    }
    const existing = families.get(family.id);
    if (existing) {
      existing.push(record);
      continue;
    }
    const tracks = [record];
    families.set(family.id, tracks);
    result.push({ kind: 'family', key: family.id, title: family.title, family, records: tracks });
  }
  return result;
}

export function canonicalCompetitionKey(record: LedgerRecord): string {
  return familyFor(record)?.id ?? record.id;
}

export function matchesCompetitionRow(competitionId: string, row: CompetitionRow): boolean {
  if (row.kind === 'single') return competitionId === row.record.id;
  return competitionId === row.family.id || row.records.some(track => track.id === competitionId);
}

export function competitionChoices(records: LedgerRecord[]): Array<{ key: string; title: string; tracks: string[] }> {
  return competitionRows(records.filter(r => !r.archived)).map(row => {
    if (row.kind === 'single') {
      return { key: row.record.id, title: row.title, tracks: [] };
    }
    return {
      key: row.family.id,
      title: row.family.title,
      tracks: row.records.map(track => trackTitle(track, row.family)),
    };
  });
}

export function competitionTitleById(competitionId: string, records: LedgerRecord[]): string {
  const sourceFamily = sources.find(f => f.id === competitionId);
  if (sourceFamily) return sourceFamily.title;
  const rows = competitionRows(records);
  for (const row of rows) {
    if (matchesCompetitionRow(competitionId, row)) return row.title;
  }
  return competitionId;
}
