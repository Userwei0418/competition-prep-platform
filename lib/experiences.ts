import { z } from 'zod';
import { publicUrl } from './ledger';

export const awardOptions = [
  '全国奖项',
  '省级一等奖',
  '省级二／三等奖',
  '校级／赛区奖',
  '完赛避坑复盘',
] as const;

export type AwardOption = typeof awardOptions[number];
export type ExperienceStatus = 'pending' | 'approved' | 'featured';

export const resourceLinkSchema = z.object({
  label: z.string().trim().min(1, '请填写资料名称').max(50),
  url: z.string().trim().max(1024).refine(value => Boolean(publicUrl(value)), '参考链接需以 https:// 或 http:// 开头'),
});

export type ResourceLink = z.infer<typeof resourceLinkSchema>;

export const experienceInputSchema = z.object({
  competitionId: z.string().trim().min(1, '请选择关联的赛事').max(100),
  trackName: z.string().trim().max(80).default(''),
  edition: z.string().trim().min(2, '请填写参赛年份或届次（如 2026 第17届）').max(40),
  award: z.enum(awardOptions, { errorMap: () => ({ message: '请选择参赛成果或阶段' }) }),
  title: z.string().trim().min(4, '经验标题至少 4 个字').max(80),
  authorName: z.string().trim().min(2, '请填写署名或昵称').max(30),
  authorGrade: z.string().trim().max(40).default(''),
  prepTimeline: z.string().trim().min(15, '备赛准备与路线请至少写 15 个字').max(3000),
  pitfalls: z.string().trim().min(10, '实战过程与避坑请至少写 10 个字').max(3000),
  advice: z.string().trim().max(1500).default(''),
  resourceLinks: z.array(resourceLinkSchema).max(3).default([]),
  publishImmediately: z.boolean().optional(),
});

export type ExperienceInput = z.infer<typeof experienceInputSchema>;

export const experiencePatchSchema = z.object({
  status: z.enum(['pending', 'approved', 'featured']).optional(),
  title: z.string().trim().min(4).max(80).optional(),
  edition: z.string().trim().min(2).max(40).optional(),
  trackName: z.string().trim().max(80).optional(),
  award: z.enum(awardOptions).optional(),
  authorName: z.string().trim().min(2).max(30).optional(),
  authorGrade: z.string().trim().max(40).optional(),
  prepTimeline: z.string().trim().min(15).max(3000).optional(),
  pitfalls: z.string().trim().min(10).max(3000).optional(),
  advice: z.string().trim().max(1500).optional(),
  resourceLinks: z.array(resourceLinkSchema).max(3).optional(),
});

export type ExperiencePost = {
  id: string;
  competitionId: string;
  trackName: string;
  edition: string;
  award: AwardOption;
  title: string;
  authorName: string;
  authorGrade: string;
  prepTimeline: string;
  pitfalls: string;
  advice: string;
  resourceLinks: ResourceLink[];
  status: ExperienceStatus;
  createdAt: string;
  reviewedAt: string | null;
};

// Clearly marked structural example shown ONLY inside the collapsible guide when the repository has 0 posts.
export const templateExample = {
  title: '填写结构参考：以算法机考或数据作品赛为例',
  edition: '填写示范（非真实参赛记录）',
  award: '完赛避坑复盘' as AwardOption,
  trackName: '示例赛道',
  authorName: '投稿说明',
  authorGrade: '大数据学院',
  prepTimeline: '说明提前准备的大致周期、刷过的公开题单或使用过的开发工具（例如 Python Pandas、FastGPT、LaTeX 排版模板等），便于后续参赛同学参考起步路径。',
  pitfalls: '记录报名审核、比赛环境版本、作品打包命名、查重规则或现场答辩中遇到的具体注意事项（如官网实名审核耗时、同日科目时段冲突等）。',
  advice: '简要说明该赛事适合哪个年级起步，或团队分工时的配合要点。',
};
