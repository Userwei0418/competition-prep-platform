import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const icpcGlobal = source('ICPC 国际大学生程序设计竞赛区域赛官网', 'https://icpc.global/regionals');
const icpcPku = source('ICPC 北京总部（亚洲东大陆赛区）官网', 'https://icpc.pku.edu.cn/');
const icpcHku = source('第 51 届 ICPC 亚洲区域赛香港站官网', 'https://i.cs.hku.hk/~icpc/');

export const research: CompetitionResearch = {
  organizer: 'ICPC 国际大学生程序设计竞赛基金会主办 · ICPC 亚洲东大陆区域赛委员会（北京总部）及各站高校承办',
  usualMonths: '5–6月省赛与全国邀请赛 / 9月网络预选赛 / 10月–次年1月亚洲区域赛与EC-Final',
  summary:
    '全国普通高校大学生竞赛目录第 4 项，同时列入普通高校大学生计算机竞赛指数。采用经典的「3 人 1 机 5 小时」团队限时算法解题赛制，考题难度高、竞争激烈；本科团队可采取先打春季江西省大学生程序设计竞赛与全国邀请赛积累实战、再经 9 月网络预选赛争取亚洲区域赛现场名额的阶梯路线。',
  annualCycle: [
    {
      period: '3 月 – 6 月',
      stage: '校队春季集训、省赛与全国邀请赛',
      detail: '校内完成三人固定组队，参加江西省大学生程序设计竞赛及各承办高校举办的 ICPC 全国邀请赛，检验团队同机配合。',
    },
    {
      period: '8 月下旬 – 9 月中下旬',
      stage: '亚洲东大陆网络预选赛（两场）',
      detail: '由学校教练在官方系统统一注册队伍，参加 9 月两场线上网络预选赛（常依托 Pintia 平台评测），按学校排名与规则分配各现场站正赛名额。',
    },
    {
      period: '10 月中旬 – 12 月下旬',
      stage: '亚洲区域赛各分站现场赛',
      detail: '获准入围的校队赴西安、成都、武汉、南京、沈阳、上海、南昌等分站参加周末两天的热身赛与 5 小时封闭正赛（部分站点延续至次年 1 月初，如香港站）。',
    },
    {
      period: '次年 1 月中下旬',
      stage: '亚洲东大陆总决赛（EC-Final）',
      detail: '各区域分站前列队伍汇聚 EC-Final 角逐亚洲东大陆年度奖项及全球总决赛（World Finals）晋级资格。',
    },
  ],
  pastReferences: [
    {
      tag: '正赛规程 · 三人同机策略',
      title: '5 小时共享单台终端解 10–13 道英文算法题',
      detail:
        '现场赛全程断网，3 名队员仅能使用赛场提供的 1 台 Linux 工作站编写 C/C++、Java 或 Python 代码，可携带规定页数以内的纸质算法模板（TRD）。合理切分读题、推演数学性质与上机编码时间，避免单题长时间卡机，是决定过题数的关键。',
    },
    {
      tag: '判分机制 · 过题数与罚时',
      title: 'ACM 赛制实时反馈、错误提交罚时 20 分钟与末小时封榜',
      detail:
        '题目仅在通过全部隐藏测试点（Accepted）后计入过题数；总排名先按过题数量降序，同题数按各题首次通过累计分钟数加上该题此前每次非编译错误提交 20 分钟罚时升序排列。比赛结束前 60 分钟冻结公共排行榜。',
    },
    {
      tag: '核心考点 · 算法知识分布',
      title: '签到构造题、中等图论／DP 与高阶数据结构分层设题',
      detail:
        '一套标准区域赛或省赛卷通常包含 2–3 道思维构造与模拟签到题、4–5 道中等难度的动态规划、图论最短路／网络流、数论组合及线段树／树状数组题，以及数道面向冲金队伍的字符串自动机、计算几何与多项式难题。',
    },
  ],
  externalResources: [
    {
      category: '真题题库',
      label: 'QOJ（Qingyu Online Judge）区域赛与省赛真题库',
      description: '完整收录近年 ICPC 亚洲区域赛、网络预选赛及各省省赛原题与真实终榜，支持三人组队模拟重现（VP）。',
      url: 'https://qoj.ac/',
    },
    {
      category: '真题题库',
      label: 'Codeforces Gym 国际与国内赛站训练场',
      description: '全球主流算法竞赛平台，可在 Gym 板块检索历届 ICPC 邀请赛、省赛与区域赛套题进行限时合练。',
      url: 'https://codeforces.com/gyms',
    },
    {
      category: '真题题库',
      label: 'Pintia 拼题 A 在线评测平台',
      description: '国内 ICPC 网络预选赛及多省大学生程序设计竞赛常用评测系统，提供基础与进阶题目集。',
      url: 'https://pintia.cn/',
    },
    {
      category: '入门指南',
      label: 'OI Wiki 开源算法竞赛知识库',
      description: '系统梳理基础算法、搜索、动态规划、图论、数学与数据结构的原理讲解及标准 C++ 模板。',
      url: 'https://oi-wiki.org/',
    },
    {
      category: '官方指南',
      label: 'ICPC 北京总部（亚洲东大陆赛区）官方网站',
      description: '发布每赛季亚洲区域赛站点排期、网络预选赛晋级名额分配方案及教练注册指南。',
      url: 'https://icpc.pku.edu.cn/',
    },
  ],
  sources: [icpcGlobal, icpcPku, icpcHku],
  tracks: {
    icpc: {
      title: '亚洲区域赛／网络预选赛／江西省赛及全国邀请赛',
      basis: '基于第 51 届（2026–2027 赛季）亚洲区域赛公开排期整理，新赛季网络赛与省赛按年度公告推进。',
      format:
        '3 名同校队员共用 1 台计算机在 5 小时内协作编写代码解决算法问题，采用 ACM 实时判题与错误罚时排名机制。',
      eligibility:
        '符合 ICPC 年龄与入学年限规定的全日制在校生，由本校教练统一在官方平台完成实名认证与战队编组，不接受个人跨过学校自行报名区域赛。',
      assessment:
        '系统全自动评测代码运行结果与时空复杂度；现场赛一般按有效参赛队数比例评定金奖（约 10%）、银奖（约 20%）与铜奖（约 30%）。',
      majorFit:
        '适合软件工程与数据科学与大数据技术专业从大一开始坚持 C++ 算法刷题的同学，建议按「图论与数据结构、动态规划与字符串、数论与构造推导」三人互补建队，春季优先立足江西省赛与邀请赛突破拿奖。',
      changes: [
        change(
          '2026 秋 · 第 51 届网络赛与内地分站',
          '2026 年 9 月完成两场网络预选赛，10 月至 12 月相继举办西安、成都、武汉、南京、沈阳、上海、南昌等现场分站赛。',
          icpcPku,
        ),
        change(
          '2027.01 · 第 51 届香港站与 EC-Final',
          '香港站定于 2027 年 1 月 9–10 日在香港大学举行（内地院校首轮注册于 2026-10-30 截止），东亚总决赛 EC-Final 拟于 1 月下旬举办。',
          icpcHku,
        ),
      ],
      evidence: [icpcGlobal, icpcPku, icpcHku],
    },
  },
};
