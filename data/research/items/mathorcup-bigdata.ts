import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const mathorcupPortal = source('MathorCup 数学应用挑战赛官网', 'https://www.mathorcup.org/');
const scopeSociety = source(
  '中国优选法统筹法与经济数学研究会官网',
  'http://www.scope.org.cn/',
);

export const research: CompetitionResearch = {
  organizer: '中国优选法统筹法与经济数学研究会（国家一级学会）',
  usualMonths: '春季4月（数学建模主赛）/ 秋冬季10–12月（大数据竞赛）',
  summary:
    '国家一级学会中国优选法统筹法与经济数学研究会主办的全国性建模与算法应用赛事。名下包含每年 4 月举行的 96 小时数学应用挑战赛与每年 10–12 月独立举办的「大数据竞赛」：后者直接采用头部互联网与制造企业脱敏业务数据集，分初赛、复赛两轮为期各一周的线上建模，全面考察海量数据处理、机器学习预测与运筹决策论文撰写能力。',
  annualCycle: [
    {
      period: '8 月下旬 – 10 月下旬',
      stage: '大数据竞赛报名与组队确认',
      detail: '在 mathorcup.org 注册 1–3 人队伍并选定本科组别（第 7 届大数据竞赛报名截至 2026-10-23 12:00）。',
    },
    {
      period: '10 月下旬（为期 7 天）',
      stage: '初赛数据集发布与首轮提交',
      detail: '公布 A、B 两道企业大规模数据赛题（如第 7 届初赛为 2026-10-23 18:00 至 10-30 20:00），团队完成探索分析、预测建模并提交测试集结果文件与初赛论文。',
    },
    {
      period: '11 月 – 12 月初',
      stage: '初赛评阅与复赛入围公示',
      detail: '专家结合客观预测误差与论文质量评审，评出初赛一、二、三等奖，排名前 10% 的优秀队伍获得复赛晋级资格。',
    },
    {
      period: '12 月上旬（为期 7 天）',
      stage: '复赛进阶问题攻关与代码核验',
      detail: '晋级队伍围绕升级版业务约束开展第二轮深度建模与优化求解（第 7 届复赛为 2026-12-04 18:00 至 12-11 20:00），同步提交完整源码。',
    },
    {
      period: '次年 1 月 – 4 月',
      stage: '大数据赛最终授奖与春季主赛衔接',
      detail: '1 月公布大数据竞赛全国特等及各级最终奖项；同年 1–4 月无缝衔接春季 MathorCup 数学应用挑战赛（96 小时封闭建模）。',
    },
  ],
  pastReferences: [
    {
      tag: '赛题特征 · 真实业务大数据 + 运筹决策',
      title: '兼顾前期机器学习预测与后期规划调度',
      detail:
        '大数据竞赛通常设置两道大型赛题（A 题偏重电商推荐、金融风控、内容平台流量预测或图像语音识别，B 题偏重物流仓储排程、电网负荷预测与动态定价运筹优化）；同一赛题前两问考高精度预测，后两问常要求将预测值代入整数规划或启发式算法输出最优业务方案。',
    },
    {
      tag: '赛制优势 · 七天充裕周期与双重评价',
      title: '时间窗口宽于国赛数模，利于深度特征迭代',
      detail:
        '相比 9 月高教社杯数模的 3 天极限作战，MathorCup 大数据竞赛初复赛各给足约 7 天时间，允许参赛队从容开展超参数搜索、多模型融合（LightGBM/CatBoost/神经网络）及规范论文排版，非常适合低年级团队打磨完整数据科学工作流。',
    },
    {
      tag: '避坑要点 · 结果文件格式与校内目录核对',
      title: '严格对齐提交结果表头编码并提前核实学校认定',
      detail:
        '初赛客观预测结果由机器脚本自动批改，表头字段名、行列顺序、UTF-8 编码或缺失值格式一旦出错会导致客观分归零；此外该赛虽属国家一级学会权威赛，但在校内学分或评优认定中的具体等级需提前对照江服当年度竞赛目录核实。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: 'MathorCup 官方网站（含春季建模赛与秋冬大数据赛）',
      description: '发布竞赛章程、报名通道、复赛入围名单公示以及历年赛题与优秀论文归档。',
      url: 'https://www.mathorcup.org/',
    },
    {
      category: '真题题库',
      label: '和鲸社区（Heywhale）· MathorCup 历年数据与开源项目',
      description: '收录往届 MathorCup 大数据竞赛公开数据集及参赛选手分享的 Jupyter Notebook 探索分析代码。',
      url: 'https://www.heywhale.com/home/competition',
    },
    {
      category: '开源复盘',
      label: 'GitHub · MathorCup 大数据竞赛历届代码与论文模板检索',
      description: '开源社区整理的时序预测特征工程脚本、运筹求解代码及官方 LaTeX/Word 排版模板。',
      url: 'https://github.com/search?q=MathorCup&type=repositories',
    },
    {
      category: '经验社区',
      label: '知乎检索：MathorCup 大数据竞赛初赛与复赛备赛经验',
      description: '汇总往届晋级前 10% 复赛团队在特征构造、预测与规划衔接、图表配色上的实战体会。',
      url: 'https://www.zhihu.com/search?type=content&q=MathorCup+%E5%A4%A7%E6%95%B0%E6%8D%AE%E7%AB%9E%E8%B5%9B+%E7%BB%8F%E9%AA%8C',
    },
  ],
  sources: [mathorcupPortal, scopeSociety],
  tracks: {
    'mathorcup-bigdata': {
      title: '大数据竞赛赛道（本科组初赛 + 复赛）',
      basis: '依据第 6、7 届大数据竞赛官方通知整理，2027 年第 8 届大数据竞赛预计于秋季 8–10 月启动报名。',
      format:
        '分初赛、复赛两阶段（各持续约 7 天）：参赛队从两道企业真实场景大数据赛题中任选一题，完成数据清洗、模型训练、测试集预测及完整分析建模论文提交。',
      eligibility:
        '高校全日制在校研究生、本科生、专科生均可报名，按队内最高学历划分组别独立评奖；每队 1–3 名学生，配最多 1 名指导教师。',
      assessment:
        '综合考量测试集预测结果客观精度、特征工程与算法设计合理性、运筹优化推导严密性以及论文规范度；初赛前 10% 队伍晋级复赛角逐全国最高奖。',
      majorFit:
        '高度贴合数据科学与大数据技术专业的机器学习、数据挖掘与运筹学课程体系；建议大二、大三学生组建「特征工程与机器学习 1 人 + 运筹规划与算法实现 1 人 + 数据可视化与论文撰写 1 人」的三人队，与春季泰迪杯、秋季高教社杯数模形成全年梯队训练。',
      changes: [
        change(
          '2025 · 第 6 届大数据竞赛',
          '10 月 24 日至 31 日举行初赛，前 10% 队伍晋级，12 月 5 日至 12 日举行复赛；同年春季 4 月举办第 15 届数学应用挑战赛。',
          mathorcupPortal,
        ),
        change(
          '2026 · 第 7 届大数据竞赛',
          '报名截至 2026-10-23 12:00，初赛于 10 月 23 日至 30 日举行，复赛于 12 月 4 日至 11 日举行，最终获奖名单于 2027 年 1 月公布。',
          mathorcupPortal,
        ),
        change(
          '2027 赛季参考',
          '春季 4 月可先关注第 17 届数学应用挑战赛，8–10 月跟进第 8 届大数据竞赛正式报名公告。',
          mathorcupPortal,
        ),
      ],
      evidence: [mathorcupPortal, scopeSociety],
    },
  },
};
