import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const ncccuPortal = source('全国高校计算机能力挑战赛官网', 'https://www.ncccu.org.cn/');
const ceracuPortal = source(
  '全国高等学校计算机教育研究会官网',
  'https://www.ceracu.org.cn/',
);

export const research: CompetitionResearch = {
  organizer: '全国高等学校计算机教育研究会',
  usualMonths: '9–11月报名 / 11月下旬–12月初区域赛 / 12月中下旬国赛',
  summary:
    '入选《普通高校大学生计算机类竞赛指数》（31 项本科赛事），面向低年级本科生友好的秋季计算机综合能力赛事（简称 NCCCU）。分设程序设计（C/C++/Java/Python 个人线上机考）、大数据挑战赛、人工智能挑战赛、数字媒体创新设计赛及 Office 高级应用赛五大赛项，按本研组与高职组分开评奖，经区域赛（省赛）选拔晋级全国决赛。',
  annualCycle: [
    {
      period: '9 月 – 11 月下旬',
      stage: '赛项选择与官网个人中心报名',
      detail: '在 ncccu.org.cn 注册学生账号，按本研组选择个人机考科目或 1–3 人团队赛项完成报名（2026 年第 8 届报名截至 11 月 25 日）。',
    },
    {
      period: '11 月中下旬',
      stage: '客户端安装检测与考前全真模拟',
      detail: '下载官方线上考试系统，配合双机位或摄像头环境完成考前模拟测试，熟悉编译器版本与代码提交界面。',
    },
    {
      period: '11 月底 – 12 月初',
      stage: '区域赛（省赛）线上评测与作品初审',
      detail: '程序设计及 Office 科目按场次参加线上监考机考，大数据、AI 与数媒团队赛在截止前上传初赛方案或作品；区域赛一、二等奖获得者取得国赛资格。',
    },
    {
      period: '12 月中下旬',
      stage: '全国总决赛与电子证书核发',
      detail: '晋级选手参加国赛进阶机考或提交决赛完善版工程报告与演示材料，年末公示全国一、二、三等奖并开放官网证书查验。',
    },
  ],
  pastReferences: [
    {
      tag: '程序设计赛 · 题型梯度合理',
      title: '客观语法基础题 + 中等难度编程实操题',
      detail:
        '个人程序设计赛（可选 C、C++、Java 或 Python）不同于纯算法极限竞赛，试卷前半部分通常包含数据类型、指针/容器复杂度及程序填空客观题，后半部分为字符串处理、模拟枚举、贪心排序与基础动态规划编程题，大一、大二修完程序设计基础课即可拿分。',
    },
    {
      tag: '大数据与 AI 赛 · 应用导向明确',
      title: '给定业务数据集完成清洗建模与可视化报告',
      detail:
        '大数据挑战赛与人工智能挑战赛支持 1–3 人组队，围绕组委会发布的行业数据集或场景命题开展特征处理、模型训练与分析报告撰写，考核完整数据处理流程而非晦涩的数学推导。',
    },
    {
      tag: '考场规范 · 线上双机位防作弊核查',
      title: '严禁切屏、后台通讯软件运行及编译环境未测',
      detail:
        '线上机考全程开启屏幕录制、人脸抓拍与切屏监测，未参加考前模拟导致摄像头黑屏、输入法弹窗切屏超限或 Python 第三方库调用超纲，均会影响有效成绩判定。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '全国高校计算机能力挑战赛官方网站（ncccu.org.cn）',
      description: '官方唯一报名入口、模拟练习题库下载、监考客户端获取及历届获奖证书查询平台。',
      url: 'https://www.ncccu.org.cn/',
    },
    {
      category: '官方指南',
      label: '全国高等学校计算机教育研究会 · 赛事公告',
      description: '主办学会官方网站，发布年度计算机竞赛指数目录与学会主办赛事立项文件。',
      url: 'https://www.ceracu.org.cn/',
    },
    {
      category: '真题题库',
      label: '洛谷（Luogu）入门与普及算法训练题单',
      description: '适合备战 NCCCU 程序设计赛的字符串、模拟、排序查找与基础搜索巩固题集。',
      url: 'https://www.luogu.com.cn/training/list',
    },
    {
      category: '经验社区',
      label: '知乎检索：全国高校计算机能力挑战赛程序设计备考复盘',
      description: '往届参赛本科生整理的 Python/C++ 题型分值分布、区域赛晋级线与国赛答题节奏记录。',
      url: 'https://www.zhihu.com/search?type=content&q=%E5%85%A8%E5%9B%BD%E9%AB%98%E6%A0%A1%E8%AE%A1%E7%AE%97%E6%9C%BA%E8%83%BD%E5%8A%9B%E6%8C%91%E6%88%98%E8%B5%9B+%E7%BB%8F%E9%AA%8C',
    },
  ],
  sources: [ncccuPortal, ceracuPortal],
  tracks: {
    'computer-challenge': {
      title: '本研组（程序设计／大数据／人工智能／数媒／Office）',
      basis: '依据第 7、8 届官方竞赛通知整理，2027 年第 9 届报名与考试批次预计于秋季 9–10 月开放。',
      format:
        '程序设计赛与 Office 赛为个人线上闭卷监考机考；大数据挑战赛、人工智能挑战赛与数字媒体创新设计赛为 1–3 人团队赛，按阶段提交数据处理工程、算法方案或数字创意作品。',
      eligibility:
        '普通高校全日制本科生、研究生归入本研组参赛（与高职组分开评奖）；个人科目限独立报名，团队科目每队 1–3 名同校学生，可配 1 名指导教师。',
      assessment:
        '机考科目按系统测试用例通过率与客观题得分自动判分，区域赛一、二等奖晋级全国总决赛；团队科目综合代码数据结果与方案报告盲审打分。',
      majorFit:
        '大数据学院四个专业大一、大二学生的入门训练赛事：大一上学期刚学 C 语言或 Python 即可独立报「程序设计挑战赛」积累线上 OJ 实战经验；数据科学与软件工程大二学生可 2–3 人组队报「大数据挑战赛」或「人工智能挑战赛」，衔接次年春季蓝桥杯与泰迪杯。',
      changes: [
        change(
          '2025 · 第 7 届',
          '延续五大赛项与本研/高职分组机制，11–12 月分批完成区域赛线上机考与全国总决赛评审。',
          ncccuPortal,
        ),
        change(
          '2026 · 第 8 届',
          '继续入选 2026 版普通高校计算机竞赛指数，拓展 WPS 智能应用与 AIGC 创意设计细分科目，报名截至 2026-11-25，12 月完成区域赛与决赛。',
          ncccuPortal,
        ),
        change(
          '2027 · 第 9 届参考',
          '预计 2027 年 9 月开启新一届报名，参赛前可同步对照学院最新学科竞赛认定细则选择科目。',
          ceracuPortal,
        ),
      ],
      evidence: [ncccuPortal, ceracuPortal],
    },
  },
};
