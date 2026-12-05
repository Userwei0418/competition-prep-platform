import { z } from 'zod';
import seed from './ledger-seed.json';

export const categories = [
  '数据分析与统计',
  'AI与机器学习',
  '算法与程序设计',
  '软件与系统',
  '区块链与数字信任',
  '网络与数据安全',
  '物联网与工程',
  '创新创业与产品',
  '职业发展',
];

export const jiftMajors = ['软件工程', '数据科学', '物联网', '区块链'] as const;
export type JiftMajor = typeof jiftMajors[number];

export const jiftMajorLabels: Record<JiftMajor, { short: string; full: string }> = {
  软件工程: { short: '软件工程', full: '软件工程' },
  数据科学: { short: '数据科学', full: '数据科学与大数据技术' },
  物联网: { short: '物联网', full: '物联网工程' },
  区块链: { short: '区块链', full: '区块链工程' },
};

export const statuses = ['报名中', '赛程已公布', '待校内通知', '待新届通知', '报名已截止'];
export const priorities = ['优先关注', '常规跟踪', '补充观察'];
export const bases = ['本届公开赛程', '江服校内正式通知', '仅往届参考', '待核实'];
export const departments = ['大数据学院', '校团委', '商学院', '创新创业学院', '就业处', '人文学院', '待校方确认'];
export const recognition = ['目录内 · 类别待核', '目录外 · 待校方确认', 'I 类（A/B 待核）', 'II 类'];
export const teamModes = ['individual', 'team', 'flexible'] as const;
export type TeamMode = typeof teamModes[number];
export const registrationModes = ['direct', 'school_audit', 'school_select', 'pending'] as const;
export type RegistrationMode = typeof registrationModes[number];

export const keyTag = '84项重点';
export const seedDate = seed.snapshot;

export function isDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const time = Date.parse(date);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date;
}

export function publicUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}

const date = z.string().refine(value => value === '' || isDate(value), '请输入有效日期');
const text = z.string().max(6000);
const short = z.string().max(100);
const link = z.string().max(2048).refine(value => value === '' || Boolean(publicUrl(value)), '链接需以 https:// 或 http:// 开头');
const milestoneSchema = z.object({
  date: z.string().refine(isDate, '比赛节点需要有效日期'),
  kind: z.enum(['deadline', 'competition']),
  label: short.trim().min(1, '请填写节点名称'),
  time: z.string().max(50),
  tentative: z.boolean(),
});
export type Milestone = z.infer<typeof milestoneSchema>;

export const recordSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,100}$/), revision: z.number().int().nonnegative(), archived: z.boolean(),
  title: z.string().trim().min(1, '赛事名称不能为空').max(160), category: short, priority: short, status: short,
  deadline: date, start: date, end: date, action: text, deliverable: text,
  department: short, recognition: short, season: short, basis: short, source: link, schoolBasis: text,
  previous: text, checked: date, tag: z.enum(['', keyTag]), registration: text, schedule: text, scheduleSource: link,
  catalog: z.number().int().min(1).max(84).nullable(),
  competition: short.trim().optional(), trackName: short.trim().optional(),
  ruleNotes: text.optional(), changeNotes: text.optional(),
  officialUrl: link.optional(),
  majors: z.array(z.enum(jiftMajors)).min(1).max(4).optional(),
  teamMode: z.enum(teamModes).optional(),
  teamSizeNote: z.string().max(160).optional(),
  teamRoleAdvice: z.string().max(600).optional(),
  registrationMode: z.enum(registrationModes).optional(),
  registrationSteps: z.string().max(1500).optional(),
  beginnerFriendly: z.boolean().optional(),
  skillTags: z.array(z.string().trim().min(1).max(30)).max(8).optional(),
  milestones: z.array(milestoneSchema).max(50),
}).refine(value => !value.start || !value.end || value.end >= value.start, { message: '比赛结束日不能早于起始日', path: ['end'] });

export type LedgerRecord = z.infer<typeof recordSchema>;
export const seedRecords = seed.records as LedgerRecord[];
export type CatalogEntry = typeof seed.catalog[number];
export const catalog = seed.catalog;

export function todayInChina() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts();
  const get = (type: string) => parts.find(part => part.type === type)?.value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export function dayOffset(date: string, amount: number) {
  const time = new Date(`${date}T00:00:00Z`);
  time.setUTCDate(time.getUTCDate() + amount);
  return time.toISOString().slice(0, 10);
}

export function daysBetween(fromDate: string, targetDate: string) {
  if (!isDate(fromDate) || !isDate(targetDate)) return null;
  const from = Date.parse(`${fromDate}T00:00:00Z`);
  const target = Date.parse(`${targetDate}T00:00:00Z`);
  return Math.round((target - from) / 86_400_000);
}

export function shortDate(date: string) {
  return date ? `${Number(date.slice(5, 7))} 月 ${Number(date.slice(8, 10))} 日` : '待公布';
}

export function effectiveStatus(record: LedgerRecord, today: string) {
  if (record.status === '报名中' && record.deadline && record.deadline < today) {
    return '报名已截止';
  }
  return record.status;
}

export function deadlineBadge(deadline: string, today: string) {
  if (!deadline) return '';
  const diff = daysBetween(today, deadline);
  if (diff === null || diff < 0 || diff > 45) return '';
  if (diff === 0) return '今天截止';
  if (diff === 1) return '明天截止';
  return `剩 ${diff} 天`;
}

export function recordMilestones(record: LedgerRecord): Milestone[] {
  const milestones = [...record.milestones];
  function add(date: string, kind: Milestone['kind'], label: string) {
    if (date && !milestones.some(item => item.date === date && item.kind === kind)) {
      milestones.push({ date, label, kind, tentative: false, time: '' });
    }
  }
  add(record.deadline, 'deadline', '报名／交稿截止');
  add(record.start, 'competition', '比赛／评审开始');
  if (record.start !== record.end) add(record.end, 'competition', '比赛／评审结束');
  return milestones;
}

export function eventOrder(a: Milestone, b: Milestone) {
  return a.date.localeCompare(b.date) || (a.time || '25:00').localeCompare(b.time || '25:00') || a.kind.localeCompare(b.kind);
}

export function emptyRecord(): LedgerRecord {
  return {
    id: `event-${crypto.randomUUID()}`, revision: 0, archived: false, title: '', category: categories[0], priority: priorities[1],
    status: statuses[3], deadline: '', start: '', end: '', action: '', deliverable: '', department: '大数据学院', recognition: '',
    season: '', basis: '待核实', source: '', schoolBasis: '', previous: '', checked: todayInChina(), tag: '', registration: '',
    schedule: '', scheduleSource: '', catalog: null, officialUrl: '', majors: ['软件工程', '数据科学'], teamMode: 'team',
    teamSizeNote: '', teamRoleAdvice: '', registrationMode: 'pending', registrationSteps: '', beginnerFriendly: false, skillTags: [], milestones: [],
  };
}
