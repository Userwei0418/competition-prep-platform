import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const ccspPortal = source('CCF 大学生计算机系统与程序设计竞赛官网', 'https://ccsp.ccf.org.cn/');
const csproPortal = source('CCF CSP 计算机软件能力认证官网', 'https://www.cspro.org/');

export const research: CompetitionResearch = {
  organizer: '中国计算机学会（CCF）主办',
  usualMonths: '全年4次CSP认证攒分 / 8–9月分赛区赛与报名 / 10月下旬全国总决赛（随CNCC举办）',
  summary:
    '列入普通高校大学生计算机竞赛指数，是中国计算机学会（CCF）面向高校个人的高强度算法与底层系统综合编程竞赛。赛事以日常 CCF CSP 软件能力认证成绩作为准入门槛，全国总决赛采用连续 12 小时个人封闭上机赛制，同时考察复杂算法设计与贴近真实硬件、操作系统及存储系统的工程性能优化。',
  annualCycle: [
    {
      period: '每年 3 月／6 月／9 月／12 月',
      stage: '参加 CCF CSP 认证积累准入分数',
      detail: '学生在 cspro.org 报名参加日常 CSP 软件能力认证（4 小时 5 题），刷出高分以满足秋季 CCSP 分赛区及全国赛的资格门槛（如 2026 年全国赛要求近 7 次最佳成绩不低于 200 分）。',
    },
    {
      period: '8 月 – 9 月',
      stage: 'CCSP 分赛区竞赛与全国总决赛报名',
      detail: '华东、华北、华中、华南等七大分赛区举办区域选拔赛，符合 CSP 分数要求的选手同步通过本校或个人通道在 ccsp.ccf.org.cn 报名全国总决赛。',
    },
    {
      period: '10 月下旬（首日 09:00–21:00）',
      stage: '全国总决赛 12 小时封闭上机',
      detail: '在年度中国计算机大会（CNCC）举办城市承办高校进行全天 12 小时不间断个人机考，现场实时提交代码评测滚榜。',
    },
    {
      period: '10 月下旬（次日）',
      stage: 'CNCC 大会现场颁奖典礼',
      detail: '总决赛次日结合 CNCC 大会议程颁发个人全国金、银、铜奖及高校团体排名奖。',
    },
  ],
  pastReferences: [
    {
      tag: '前置门槛 · CCF CSP 认证题型',
      title: '4 小时 5 道梯度分明的工程模拟与算法题（满分 500 分）',
      detail:
        'CSP 认证第 1–2 题为基础语法、数组统计与简单模拟（稳拿 200 分即可达标 CCSP 常见准入线）；第 3 题为大模拟（如协议解析、文本排版、JSON／文件系统模拟，极其考验代码结构与耐心）；第 4–5 题为高阶图论、动态规划与数据结构题。',
    },
    {
      tag: 'CCSP 正赛 · 12 小时马拉松赛制',
      title: '算法题与大型计算机系统优化题同卷竞技',
      detail:
        '全国总决赛通常设 3–5 道大题，每题细分为多个子任务（Subtask）按梯度给分：前部题目偏向高阶算法设计，后部核心系统题要求现场阅读长篇幅技术手册与给定框架代码，在数小时内实现并反复调优系统模块。',
    },
    {
      tag: '系统题风格 · 贴近真实底层架构',
      title: '缓存替换、文件存储引擎、任务调度器与编译流水线调优',
      detail:
        '往届系统题常围绕键值存储读写吞吐优化、SSD 闪存垃圾回收策略、CPU 指令调度模拟、数据库连接池或网络报文转发引擎设计，不仅要求逻辑正确，更按实际吞吐量、命中率或延迟指标线性折算分数。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: 'CCF CCSP 竞赛官方网站',
      description: '查阅年度分赛区与全国总决赛通知、CSP 分数准入标准、奖项比例及往届榜单。',
      url: 'https://ccsp.ccf.org.cn/',
    },
    {
      category: '真题题库',
      label: 'CCF CSP 软件能力认证官网与历年真题库',
      description: '官方认证报名入口，注册后可在模拟考试系统中免费练习历次 CSP 认证全套真题。',
      url: 'https://www.cspro.org/',
    },
    {
      category: '真题题库',
      label: 'QOJ 算法与系统竞赛题库（收录部分 CCSP 真题）',
      description: '提供高水平程序设计赛事与部分往届 CCSP 算法及系统赛题的在线评测归档。',
      url: 'https://qoj.ac/',
    },
    {
      category: '真题题库',
      label: '洛谷在线题库（含历次 CSP 认证真题及题解）',
      description: '配备完善的社区 C++／Python 题解与测试点讨论，适合日常针对性攻克 CSP 前三题拿稳 250+ 分。',
      url: 'https://www.luogu.com.cn/',
    },
    {
      category: '经验社区',
      label: '知乎检索：CCF CSP 备考与 CCSP 12 小时参赛复盘',
      description: '汇集历届参赛选手关于 CSP 第 3 题大模拟调错技巧及 CCSP 现场系统题时间分配策略的记录。',
      url: 'https://www.zhihu.com/search?type=content&q=CCF+CCSP+%E7%BB%8F%E9%AA%8C',
    },
  ],
  sources: [ccspPortal, csproPortal],
  tracks: {
    'ccf-ccsp': {
      title: '个人计算机系统与程序设计竞赛（分赛区赛／全国总决赛）',
      basis: '依据 CCSP 2025（第十届）与 CCSP 2026 官方赛程整理，2027 赛季继续挂钩日常 CSP 认证成绩。',
      format:
        '个人独立封闭长时上机（全国总决赛连续 12 小时），现场完成高阶算法题与大型底层系统编码优化题，按子任务通过度与性能指标实时计分。',
      eligibility:
        '全国高校在校生，须持有有效期内符合最低分数要求的 CCF CSP 认证成绩（如 2026 年要求近 7 次最佳成绩满 200 分），按成绩排序及学校名额规则审核入围。',
      assessment:
        '评测系统实时返回各子任务正确性与系统性能得分，个人按总分排名评定金、银、铜奖；同时取各校前若干名选手总成绩计算高校团体排名。',
      majorFit:
        '属于高强度个人硬核赛事，适合软件工程与数据科学专业 C/C++ 功底深厚的同学分两步规划：大一、大二先考取 CCF CSP 认证 200–300 分（本身即可作为优质能力证明），再择机报名秋季 CCSP 区域赛或全国赛。',
      changes: [
        change(
          '2025 · 第十届',
          '2025 年 10 月 22–23 日在哈尔滨工程大学举行全国总决赛（22 日全天 12 小时封闭机考），与哈尔滨 CNCC 2025 大会同期联动。',
          ccspPortal,
        ),
        change(
          '2026 · 第十一届',
          '以近 7 次 CSP 认证最高分达 200 分为报名基准，2026 年 10 月 21 日（09:00–21:00）在成都西华大学机考，22 日于成都 CNCC 2026 现场颁奖。',
          ccspPortal,
        ),
      ],
      evidence: [ccspPortal, csproPortal],
    },
  },
};
