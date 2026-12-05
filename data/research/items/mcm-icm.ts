import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const comapHome = source('COMAP 美赛官方主页', 'https://www.comap.com/contests/mcm-icm');
const comapInstructions = source(
  'MCM/ICM 官方参赛说明与时间规则',
  'https://contest.comap.com/undergraduate/contests/mcm/instructions.html',
);

export const research: CompetitionResearch = {
  organizer: '美国数学及其应用联合会（COMAP）',
  usualMonths: '1月下旬注册截止 / 1月底至2月初连续4天线上正赛 / 4–5月公布结果',
  summary:
    '国际通行的大学生数学建模与交叉学科建模竞赛，每年寒假期间面向全球本科生同步放题，四天内以最多 3 人团队完成数学建模、算法求解与全英文论文提交。该赛不在教育部 84 项国内竞赛目录及江服现行目录同名清单内（官方注册费为 100 美元/队，报名前须先向学院确认校内认定口径）。赛题同场发布 MCM（A 连续、B 离散、C 数据洞察）与 ICM（D 运筹网络、E 环境可持续、F 公共政策）共六题供自由选择。',
  annualCycle: [
    {
      period: '11 月 – 次年 1 月中旬',
      stage: '三人组队、分工磨合与 LaTeX 模板演练',
      detail: '按「数学建模 + Python/MATLAB 编程作图 + 英文科技写作」组建同校三人本科团队，联系指导教师并使用历年真题模拟四天协作节奏。',
    },
    {
      period: '1 月 29 日 04:00 前（北京时间）',
      stage: 'COMAP 官网队伍注册与缴费确认',
      detail: '2027 赛季须在北京时间 2027-01-29 04:00 前于官网完成队伍注册与 100 美元报名费缴纳，获取本队专属参赛控制号（Control Number）。',
    },
    {
      period: '1 月 29 日 06:00 – 2 月 2 日 09:00',
      stage: '四天四夜开放题建模与英文论文撰写',
      detail: '北京时间 1 月 29 日 06:00 官网公布 A–F 六道赛题，队伍选定一题独立完成数据清洗、模型构建、灵敏度分析与英文论文排版。',
    },
    {
      period: '2 月 2 日 10:00 前（北京时间）',
      stage: '在线上传最终英文解决方案 PDF',
      detail: '比赛于 2 月 2 日 09:00 停止解题，须在当日 10:00 前通过官方系统上传不含任何学校、师生真实姓名信息的匿名英文 PDF 文件。',
    },
    {
      period: '4 月下旬 – 5 月',
      stage: '全球评审结果发布与电子证书下载',
      detail: 'COMAP 公布 Outstanding Winner（O 奖）、Finalist（F 奖）、Meritorious Winner（M 奖）、Honorable Mention（H 奖）及 Successful Participant 等级。',
    },
  ],
  pastReferences: [
    {
      tag: '选题定位 · 六题差异',
      title: 'MCM 偏机理与数据洞察，ICM 偏网络优化与跨学科评估',
      detail:
        'A 题侧重微分方程与物理连续过程仿真；B 题侧重离散结构与组合调度；C 题（Data Insights）直接提供官方结构化数据集，考察探索性数据分析、机器学习预测与统计解释，最契合计算机与大数据背景学生；D 题聚焦图论、运筹学与复杂网络科学；E、F 题侧重指标体系构建与政策模拟。',
    },
    {
      tag: '格式红线 · 25 页硬上限',
      title: '摘要页（Summary Sheet）定初筛成败，全文严格限 25 页内',
      detail:
        '评委首轮快速阅读高度依赖第 1 页的 Summary Sheet，须清晰呈现建模思路、核心方法、定量结论与灵敏度表现。官方规定包含摘要页、目录、正文图表、参考文献及代码附录在内的主体内容总计不得超过 25 页，超页稿件存在违规风险。',
    },
    {
      tag: '合规要求 · AI 使用声明',
      title: '允许使用大模型辅助编程与润色，但须附交独立披露报告',
      detail:
        'COMAP 官方政策允许参赛队使用生成式 AI 进行文献检索、代码编写辅助或英文语法润色，但要求在正文及参考文献中明确标注，且必须在 25 页正文末尾额外附上一节「Report on Use of AI」逐条说明所用模型工具、提示词用途及人工验证过程（该 AI 报告不计入 25 页上限）。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: 'COMAP MCM/ICM 官方网站与历年真题库',
      description: '查阅官方竞赛章程、AI 工具合规披露指南、历年 A–F 原题及 O 奖范文存档。',
      url: 'https://www.comap.com/contests/mcm-icm',
    },
    {
      category: '官方指南',
      label: 'MCM/ICM 本科生参赛操作细则（Instructions）',
      description: '核对美东时间与北京时间换算节点、匿名化审查规范及 PDF 提交命名标准。',
      url: 'https://contest.comap.com/undergraduate/contests/mcm/instructions.html',
    },
    {
      category: '开源复盘',
      label: 'GitHub · MCM-ICM 历届特等奖论文与 LaTeX 模板归档',
      description: '开源社区维护的近年美赛各题型优秀英文论文集及标准 mcmthesis 排版模板参考。',
      url: 'https://github.com/dick20/MCM-ICM',
    },
    {
      category: '经验社区',
      label: '知乎检索：美赛 C 题数据分析与英文摘要写作经验',
      description: '针对数据洞察题的特征建模流程、科研级科研配色绘图及 LaTeX 协作分工的实战总结。',
      url: 'https://www.zhihu.com/search?type=content&q=%E7%BE%8E%E8%B5%9B+C%E9%A2%98+%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90+%E7%BB%8F%E9%AA%8C',
    },
  ],
  sources: [comapInstructions, comapHome],
  tracks: {
    'mcm-icm': {
      title: 'MCM 数学建模竞赛（A/B/C 题）与 ICM 交叉学科建模竞赛（D/E/F 题）',
      basis: '2027 赛季 COMAP 官方日程与收费标准已正式公布；江服校内是否统一组织及学分奖励认定需向学院核实。',
      format:
        '同校最多 3 名本科生组队，在 99 小时窗口期内从 A–F 六道开放赛题中任选一题，完成数学或数据建模、计算机仿真验证及全英文论文撰写。',
      eligibility:
        '全日制在校本科生（每队 1–3 人，须来自同一所高校，配 1 名指导教师），比赛开始后仅允许队内成员独立讨论，严禁与导师或队外人员交流案情。',
      assessment:
        '北京时间 2027-02-02 10:00 前在线提交不超过 25 页的匿名英文 PDF 论文（若使用生成式 AI 须在文末附加不占页数的 AI 使用报告），由国际评委多轮盲审评定全球奖项等级。',
      majorFit:
        '数据科学与大数据技术专业学生优先推荐主攻官方自带数据集的 C 题（数据清洗、机器学习预测、可解释性分析）或 D 题网络科学；软件工程专业学生适合承担启发式搜索、仿真可视化代码实现与 LaTeX 自动化排版；物联网工程（传感器拓扑与调度建模）与区块链工程（博弈论与共识网络分析）具备数理或编程特长的学生亦可互补组队参赛。',
      changes: [
        change(
          '2025–2026 赛季',
          '全面执行正文总计 25 页硬性上限，并引入强制性的生成式人工智能使用披露报告（Report on Use of AI）制度。',
          comapHome,
        ),
        change(
          '2027 赛季',
          '统一折算北京时间：2027-01-29 04:00 截止注册（100 美元/队），01-29 06:00 放题开赛，02-02 09:00 结束解题并于 10:00 前截止上传报告。',
          comapInstructions,
        ),
      ],
      evidence: [comapInstructions, comapHome],
    },
  },
};
