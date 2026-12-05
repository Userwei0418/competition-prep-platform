import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const lanqiaoPortal = source('蓝桥杯全国软件和信息技术专业人才大赛官网', 'https://dasai.lanqiao.cn/');
const blue18 = source('第 18 届组委会省赛批次安排文件', 'https://tuanwei.hbu.edu.cn/upload/files/2026/10/d12642afdc02570d.pdf');
const blue18Notice = source('第 18 届公开报名与科目说明通知', 'https://jwc.shmtu.edu.cn/2026/1127/c8546a334252/page.htm');
const blue17 = source('第 17 届通知及赛规附件汇总', 'https://ie.cufe.edu.cn/info/1069/7376.htm');
const data17 = source(
  '第 17 届数据分析与可视化赛规',
  'https://ie.cufe.edu.cn/system/_content/download.jsp?owner=1536933196&urltype=news.DownloadAttachUrl&wbfileid=39C8034469DB42201C737D93853576EC',
);
const agent17 = source(
  '第 17 届智能体开发赛规',
  'https://ie.cufe.edu.cn/system/_content/download.jsp?owner=1536933196&urltype=news.DownloadAttachUrl&wbfileid=87E2E20157BAE0C4B871436E9AC5BD4C',
);
const blue16 = source('蓝桥杯第 16 届赛事回顾', 'https://www.lanqiao.cn/cup-sixteen/');
const blue16Final = source(
  '第 16 届组委会国赛安排文件',
  'https://x-static.lanqiao.cn/upload/202506/courseimg/62882c8d-bb64-4323-bbc8-044f8179bfd2.pdf',
);

export const research: CompetitionResearch = {
  organizer: '工业和信息化部人才交流中心',
  usualMonths: '10–12月报名 / 次年4月分两批省赛 / 6月全国总决赛',
  summary:
    '全国普通高校大学生竞赛目录第 27 项，实行全封闭单人上机实操，无需寻找队友即可独立参赛。第 18 届（2026–2027）省赛分为两个周六错峰举办：2027 年 4 月 10 日上午进行软件赛（Python、C/C++、Java 等）与电子赛（物联网设计与开发等）；4 月 24 日上午同时进行人工智能赛（「智能体开发」「数据分析与可视化」「AI 模型应用开发」）——同一时段科目只能择一报考，但两个周六可各选一科互不冲突。',
  annualCycle: [
    {
      period: '10 月上旬 – 12 月中旬',
      stage: '官网实名认证与院校报名缴费',
      detail: '第 18 届全国报名系统于 2026-10-08 10:00 开放，2026-12-18 14:00 截止，学生完成学籍认证、选报科目并配合院校审核缴费。',
    },
    {
      period: '次年 1 月 – 3 月',
      stage: '考纲核对、真题刷题与开发板调试',
      detail: '软件赛与数据分析选手按往届题库训练算法或数据处理脚本；物联网科目选手借用指定 STM32WL 实训板调试外设驱动与 LoRa 射频通信。',
    },
    {
      period: '次年 4 月 10 日 / 4 月 24 日',
      stage: '两批次省级选拔赛集中机考',
      detail: '4 月 10 日上午举行软件赛（4 小时）与电子物联网赛（5 小时）；4 月 24 日 09:00–13:00 举行人工智能赛各科目选拔。',
    },
    {
      period: '次年 6 月中旬',
      stage: '各赛道全国总决赛',
      detail: '省赛一等奖（或人工智能选拔优胜）选手晋级国赛；第 18 届软件类全国总决赛暂定 2027-06-12 举行，其余赛道国赛日期按专项通知执行。',
    },
  ],
  pastReferences: [
    {
      tag: '软件赛 · OI 评分机制',
      title: '结果填空 + 编程大题，按测试点得分且赛中无反馈',
      detail:
        'Python 程序设计等软件赛通常由 2 道结果填空题与 6–8 道编程大题构成，时长 4 小时，采用赛后统一黑盒评测的 OI 赛制。即使想不出最优复杂度算法，通过暴力枚举或特殊性质骗取前 30%–50% 小数据测试点也能累计有效省赛分数。',
    },
    {
      tag: '数据分析 · 模块化机评',
      title: '四小时封闭处理真实数据集，四模块分值清晰',
      detail:
        '参考第 17 届正式赛规，数据分析与可视化科目给定业务数据集与任务书，由系统自动评分，四大模块参考分值为：数据清洗预处理 15 分、统计分析 30 分、图表可视化输出 30 分、数据挖掘与预测建模 25 分。',
    },
    {
      tag: '智能体开发 · 平台实操',
      title: '基于指定 Agent 平台编排工作流、知识库与外部插件',
      detail:
        '智能体开发科目时长 4 小时，要求在官方提供的在线竞赛环境（往届规程提及 FastGPT 等工具链）中按任务需求完成系统提示词设计、RAG 文档切片检索、条件分支工作流与 API 接口调用，提交可运行应用接受自动评测。',
    },
    {
      tag: '物联网赛 · 硬件与工具链',
      title: '客观题 + STM32WLE5 实训板驱动及 LoRa 组网调试',
      detail:
        '电子赛物联网设计与开发时长 5 小时，包含模拟/数字电子与微控制器客观题，以及基于四梯物联网实训平台（核心 MCU 为集成 Sub-GHz 射频的 STM32WLE5CCU6）的 C/HAL 库编程题，覆盖 OLED 显示、ADC 采集、矩阵按键与 470MHz LoRa 无线收发，赛场通常需配合万用表与数字示波器排障。',
    },
  ],
  externalResources: [
    {
      category: '真题题库',
      label: '蓝桥云课 · 官方历届真题在线评测题库',
      description: '免费开放历届 Python、C/C++、Java、嵌入式与物联网省赛及国赛原题在线提交练习。',
      url: 'https://www.lanqiao.cn/problems/',
    },
    {
      category: '官方指南',
      label: '蓝桥杯大赛官方网站报名与考纲中心',
      description: '提供各科目官方竞赛规则、编译版本说明、电子赛硬件平台手册与样题下载。',
      url: 'https://dasai.lanqiao.cn/',
    },
    {
      category: '开源复盘',
      label: 'GitHub · 蓝桥杯 Python 与电子赛历届题解仓库检索',
      description: '社区维护的历年蓝桥杯软件赛 AC 代码及电子物联网驱动模板工程汇总。',
      url: 'https://github.com/search?q=%E8%93%9D%E6%A1%A5%E6%9D%AF+%E7%9C%9F%E9%A2%98+Python&type=repositories',
    },
    {
      category: '经验社区',
      label: 'Bilibili · 蓝桥杯物联网设计与开发 STM32WL 实训教程',
      description: '针对官方指定 STM32WLE5CCU6 竞赛板的外设 HAL 库配置、OLED 与 LoRa 通信视频讲解。',
      url: 'https://search.bilibili.com/all?keyword=%E8%93%9D%E6%A1%A5%E6%9D%AF+%E7%89%A9%E8%81%94%E7%BD%91+STM32WL',
    },
    {
      category: '经验社区',
      label: '知乎检索：蓝桥杯智能体开发与数据分析机考复盘',
      description: '第 17 届参赛学生关于人工智能赛新科目的考试系统界面、评分细节与时间分配总结。',
      url: 'https://www.zhihu.com/search?type=content&q=%E8%93%9D%E6%A1%A5%E6%9D%AF+%E6%99%BA%E8%83%BD%E4%BD%93+%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90+%E7%9C%81%E8%B5%9B',
    },
  ],
  sources: [lanqiaoPortal, blue18, blue18Notice],
  tracks: {
    'lanqiao-python': {
      title: 'Python 程序设计（软件赛）',
      basis: '第 18 届全国报名截止（2026-12-18 14:00）与省赛时段已确认，具体编译版本按本届软件赛规程核对。',
      format:
        '个人 4 小时封闭限时机考（2027-04-10 09:00–13:00），以 Python 3 标准库独立求解结果填空与算法编程题。',
      eligibility:
        '分设研究生组与大学 A、B、C 组（普通本科高校全日制本科生对应大学 B 组，实际组别按系统学籍核定），配 1 名指导教师。',
      assessment:
        '在指定竞赛客户端提交答案或源代码，赛后按测试点通过比例统一评测；各省按比例评定一、二、三等奖，省赛一等奖获得全国总决赛资格。',
      majorFit:
        '软件工程、数据科学与大数据技术、物联网工程、区块链工程四个专业的各年级学生均可单人报考，适合检验基础语法、搜索、贪心与动态规划基本功。',
      changes: [
        change(
          '2025 · 第 16 届',
          '延续 Python 研究生组与大学 A、B、C 组分级机制，软件类全国总决赛于 2025-06-15 举行。',
          blue16Final,
        ),
        change(
          '2026 · 第 17 届',
          '省赛于 2026-04-12 举办，国赛于 2026-06-06 举办，保持 4 小时个人封闭上机模式。',
          blue17,
        ),
        change(
          '2027 · 第 18 届',
          '全国报名截至 2026-12-18 14:00，省赛定于 2027-04-10 09:00–13:00，国赛暂定 2027-06-12；与 4 月 24 日人工智能赛错开，可跨批次兼报。',
          blue18,
        ),
      ],
      evidence: [blue18Notice, blue18, blue17],
    },
    'lanqiao-ai-agent': {
      title: '智能体开发（人工智能赛）',
      basis: '第 18 届考试时段已确认；具体竞赛平台与机评标准以下列第 17 届正式赛规为基准参考。',
      format:
        '个人 4 小时封闭实操（2027-04-24 09:00–13:00），在指定在线 Agent 开发环境完成提示词工程、知识库构建、多节点工作流编排与插件接口调用。',
      eligibility:
        '参考第 17 届规程统一设大学组，全日制在校研究生、本科生及高职高专学生均可个人报名，每名选手配 1 名指导教师。',
      assessment:
        '在线登录指定比赛系统按任务书搭建可运行智能体并提交工程配置，由评测系统自动验证对话响应、知识检索与工具调用准确率（往届赛规提及 FastGPT 环境）。',
      majorFit:
        '契合软件工程与数据科学与大数据技术专业的大模型应用实践方向，物联网工程与区块链工程对智能体编排感兴趣的同学亦可零组队负担单人报考（须注意与同日数据分析科目二选一）。',
      changes: [
        change(
          '2025 · 第 16 届',
          '首次在赛事体系中增设智能体开发方向，当时归入项目实战赛范畴。',
          blue16,
        ),
        change(
          '2026 · 第 17 届',
          '调整为人工智能赛独立个人科目（2026-04-25 选拔），发布独立赛规并采用 4 小时上机与系统自动评分。',
          agent17,
        ),
        change(
          '2027 · 第 18 届',
          '全国报名截至 2026-12-18 14:00，选拔赛定于 2027-04-24 09:00–13:00，与数据分析与可视化、AI 模型应用开发同场冲突。',
          blue18,
        ),
      ],
      evidence: [agent17, blue18, blue18Notice],
    },
    'lanqiao-data': {
      title: '数据分析与可视化（人工智能赛）',
      basis: '第 18 届考试日期已确认；机考环境与四模块分值结构参考第 17 届正式赛规。',
      format:
        '个人 4 小时线下集中封闭上机（2027-04-24 09:00–13:00），围绕给定真实业务数据集完成数据清洗、统计探索、图表绘制与特征挖掘建模。',
      eligibility:
        '参考第 17 届规程设大学组，具有正式全日制学籍的研究生、本科生及高职高专学生均可单人参加，每人配 1 名指导教师。',
      assessment:
        '按题面规范输出指定格式的结果数据与图表文件，由系统自动判分；第 17 届模块分值占比为预处理 15 分、数据分析 30 分、数据可视化 30 分、数据挖掘预测 25 分。',
      majorFit:
        '数据科学与大数据技术专业的对口个人机考科目，考察 Pandas、NumPy、可视化库与 Scikit-learn 综合熟练度；修读过 Python 数据分析课程的软件工程等专业学生也可报考（与同日智能体开发科目二选一）。',
      changes: [
        change(
          '2026 · 第 17 届',
          '发布独立科目赛规并于 2026-04-25 举行 4 小时封闭实操选拔，明确四大计分模块与自动评测规则。',
          data17,
        ),
        change(
          '2027 · 第 18 届',
          '继续列入人工智能赛，全国报名截至 2026-12-18 14:00，选拔赛定于 2027-04-24 09:00–13:00。',
          blue18,
        ),
      ],
      evidence: [data17, blue18, blue18Notice],
    },
    'lanqiao-iot': {
      title: '物联网设计与开发（电子赛）',
      basis: '第 18 届电子赛报名及省赛日期与软件赛同步确认；硬件开发板型号及仪表要求参考第 16、第 17 届电子赛规程。',
      format:
        '个人 5 小时封闭限时实操（2027-04-10 09:00–14:00），结合客观题作答与指定物联网竞赛开发板的底层驱动、传感器采集及 LoRa 无线通信程序编写调试。',
      eligibility:
        '设大学组，面向全日制在校研究生、本科生及高职高专学生个人参赛，配 1 名指导教师；注意同在 4 月 10 日上午开考，与 Python 等软件赛科目时间冲突。',
      assessment:
        '客观题考察电路基础、微控制器与无线通信原理；程序设计题基于官方指定四梯物联网实训平台（MCU 为 STM32WLE5CCU6，配 Keil MDK-ARM 与 STM32CubeMX 环境）提交工程文件，赛后按功能测试点自动与人工结合判分。',
      majorFit:
        '物联网工程专业的对口个人嵌入式实操赛项，建议提前向学院物联网实验室借用标准 STM32WL 竞赛套件，针对 OLED、ADC、定时器及 Sub-GHz LoRa 收发协议开展实板训练；熟悉 STM32 与 C 语言开发的软件工程学生亦可参赛。',
      changes: [
        change(
          '2025–2026 · 第 16 至第 17 届',
          '电子赛物联网科目统一采用基于 STM32WLE5CCU6 的四梯物联网竞赛实训平台，省赛与国赛均为 5 小时封闭编程调试，明确万用表与示波器携带规范。',
          blue17,
        ),
        change(
          '2027 · 第 18 届',
          '与软件赛同批次于 2026-12-18 14:00 截止全国报名，2027-04-10 上午举行省赛，电子类全国总决赛预计在 2027 年 6 月中旬举办。',
          blue18,
        ),
      ],
      evidence: [lanqiaoPortal, blue18, blue17],
    },
  },
  references: [
    {
      title: 'AI 模型应用开发（人工智能赛新增科目）',
      basis: '第 18 届公开报名通知已增列该科目与考试时段，独立技术规程待组委会发布。',
      format: '聚焦人工智能模型调用与场景应用开发，具体题型、预置模型与开发环境按第 18 届专项赛规执行。',
      eligibility: '列入人工智能赛个人科目，分组标准与本校审核流程与同批次人工智能科目一致。',
      assessment: '全国选拔赛安排在 2027-04-24 09:00–13:00，与智能体开发、数据分析与可视化同场冲突，评分细则待查本届科目文件。',
      changes: [
        change(
          '2027 · 第 18 届',
          '首次出现在第 18 届报名通知的人工智能赛科目列表中，定于 2027-04-24 上午同步开考。',
          blue18Notice,
        ),
      ],
      evidence: [blue18, blue18Notice],
    },
  ],
};
