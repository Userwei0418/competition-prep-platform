import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const baiduStarPortal = source('百度之星程序设计大赛官网', 'https://star.baidu.com/');
const matijiPortal = source('码蹄集百度之星题库与赛事平台', 'https://www.matiji.net/');

export const research: CompetitionResearch = {
  organizer: '百度公司主办 · 全国高等学校计算机教学与产业实践资源建设专家委员会（TIPCC）与码蹄集协办',
  usualMonths: '6–9月线上初赛（省赛）/ 10–12月线下全国总决赛',
  summary:
    '全国普通高校大学生竞赛目录第 58 项，同时列入普通高校大学生计算机竞赛指数。采用个人独立线上机考转线下总决赛的模式，近年依托码蹄集平台组织多场线上初赛（同时评定省级金、银、铜奖），无需组队且无校内名额限制，适合具备一定算法刷题基础的学生独立报名冲击。',
  annualCycle: [
    {
      period: '4 月 – 6 月',
      stage: '高校热身赛与年度报名开启',
      detail: '部分高校春季组织校内选拔或热身练习；官网 star.baidu.com 发布当届章程，开放大学组实名认证与场次选择。',
    },
    {
      period: '6 月下旬 – 9 月中下旬',
      stage: '分场次线上初赛（省赛阶段）',
      detail: '分设两至三场线上初赛（如第 22 届于 8 月 23 日、9 月 19 日分两场举行），每场限时 3 小时解 8 道算法题，评出省赛奖项并按场次排名产生总决赛入围名单。',
    },
    {
      period: '10 月 – 12 月',
      stage: '线下全国总决赛',
      detail: '两场初赛合计选拔约 800 名选手赴北京等地参加 5 小时 12 题封闭上机总决赛，决出大学组全国金、银、铜奖。',
    },
  ],
  pastReferences: [
    {
      tag: '初赛规程 · 个人省赛评定',
      title: '3 小时 8 道算法题，兼顾基础题与进阶区分度',
      detail:
        '线上初赛支持 C、C++、Java、Python 等主流语言（推荐 C++ 以规避大规模输入输出超时风险）。8 道赛题一般包含 1–2 道模拟、贪心或前缀和基础题，中段考察二分查找、树形与状压动态规划、最短路与并查集，后段考察高阶数据结构与组合数学。',
    },
    {
      tag: '决赛规程 · 高强度长时对抗',
      title: '5 小时 12 题全封闭上机评测',
      detail:
        '全国总决赛时长与题量对标国际程序设计赛事标准，单人独立在 5 小时内面对 12 道算法题，全面检验代码实现速度、边界构造能力与抗压心态。',
    },
    {
      tag: '备赛资料 · 码蹄集真题归档',
      title: '2005 年以来历届原题开放日常提交评测',
      detail:
        '协办平台码蹄集（matiji.net）公开整理了历届百度之星初赛、复赛与决赛原题题库，选手可在报名前直接用真实测试数据演练模拟计分。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '百度之星程序设计大赛官方网站',
      description: '查看年度组别划分、线上初赛场次时间、省赛评奖细则与总决赛晋级名单公告。',
      url: 'https://star.baidu.com/',
    },
    {
      category: '真题题库',
      label: '码蹄集（Matiji）百度之星历年真题库',
      description: '官方合作在线评测系统，收录历年百度之星初赛与决赛原题，支持全真环境在线交码。',
      url: 'https://www.matiji.net/',
    },
    {
      category: '入门指南',
      label: 'OI Wiki 算法与数据结构学习手册',
      description: '覆盖百度之星高频考察的动态规划、图论、数论与数据结构标准解法与复杂度分析。',
      url: 'https://oi-wiki.org/',
    },
    {
      category: '经验社区',
      label: '知乎检索：百度之星程序设计大赛参赛复盘与题解',
      description: '查阅往届大学组获奖选手分享的初赛过题保奖线参考与各场次详细题解分析。',
      url: 'https://www.zhihu.com/search?type=content&q=%E7%99%BE%E5%BA%A6%E4%B9%8B%E6%98%9F+%E7%A8%8B%E5%BA%8F%E8%AE%BE%E8%AE%A1%E5%A4%A7%E8%B5%9B+%E9%A2%98%E8%A7%A3',
    },
  ],
  sources: [baiduStarPortal, matijiPortal],
  tracks: {
    'baidu-star': {
      title: '大学组个人算法程序设计赛',
      basis: '对照第 21 届（2025）与第 22 届（2026）公开赛程整理，第 23 届预计 2027 年夏秋季开赛。',
      format:
        '个人独立参赛，分线上多场次初赛（3 小时 8 题，同时作为省级评奖依据）与线下全国总决赛（5 小时 12 题）两级赛制，由在线判题系统按过题数与罚时排名。',
      eligibility:
        '具有正式全日制学籍的普通高校本专科生、研究生均可归入大学组个人实名直报（另设高中组、小星星组及社会打星通道）。',
      assessment:
        '采用 ACM 风格自动评测，仅完全通过全部测试点计分，按过题数量及累计耗时加罚时排定省赛金银铜奖与约 800 个总决赛晋级名额。',
      majorFit:
        '适合软件工程、数据科学与大数据技术及区块链工程、物联网工程中喜爱算法刷题的同学单人报名，无需协调队友时间，建议与春季蓝桥杯、码蹄杯组成连贯的个人算法备考线。',
      changes: [
        change(
          '2025 · 第 21 届',
          '暑期分两场举行线上初赛，每场选拔约 400 人（合计约 800 人）入围年底全国总决赛并评定各省省赛奖项。',
          baiduStarPortal,
        ),
        change(
          '2026 · 第 22 届',
          '分别于 2026 年 8 月 23 日和 9 月 19 日举办两场线上初赛（省赛），秋冬季组织全国总决赛。',
          baiduStarPortal,
        ),
      ],
      evidence: [baiduStarPortal, matijiPortal],
    },
  },
};
