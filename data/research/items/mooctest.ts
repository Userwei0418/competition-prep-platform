import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const mooctestOrg = source('全国大学生软件测试大赛官方通知网', 'http://www.mooctest.org/');
const mooctestNet = source('慕测 MoocTest 在线实训与竞赛平台', 'https://www.mooctest.net/');

export const research: CompetitionResearch = {
  organizer:
    '全国大学生软件测试大赛组委会 · 中国计算机学会软件工程专委会、系统软件专委会、容错计算专委会等联合主办',
  usualMonths: '9–10月报名与预选赛 / 11月省赛 / 12月全国总决赛',
  summary:
    '列入普通高校大学生计算机竞赛指数（本科 31 项覆盖赛事），长期依托南京大学团队研发的慕测（MoocTest）平台在线机考与自动判分。赛事常设开发者测试、Web 应用测试、嵌入式测试及 AI 评测等分项赛，本科与研究生以个人赛形式参赛，预选赛零名额限制，直接检验软件质量保障与自动化测试实操功底。',
  annualCycle: [
    {
      period: '9 月 – 10 月中下旬',
      stage: '赛项通知发布与慕测平台报名',
      detail: '组委会公布当届常规赛道与企业冠名专项赛规程，学生在 mooctest.net 完成实名认证、选报分项并利用公开练习题熟悉云端 IDE 环境。',
    },
    {
      period: '10 月下旬 – 11 月初',
      stage: '线上预选赛（校赛阶段）',
      detail: '面向全国高校在校生开放线上限时实操考核，不设院校名额上限，按测试覆盖率、缺陷检出率与脚本得分选拔省赛入围选手。',
    },
    {
      period: '11 月中旬',
      stage: '分省赛区决赛／分区网络赛',
      detail: '预选赛晋级选手参加各省赛区现场或指定线上监考省赛（未单独设现场赛省份归入同期分区赛），本阶段成绩清零重算，评出省级奖项与国赛名额。',
    },
    {
      period: '12 月上旬',
      stage: '全国总决赛',
      detail: '各省突围选手赴南京大学等承办赛点参加封闭限时实操总决赛，决出全国特等奖及一、二、三等奖。',
    },
  ],
  pastReferences: [
    {
      tag: '开发者测试 · 核心考点',
      title: 'Java／Python 单元测试用例设计与变异覆盖率',
      detail:
        '给出待测算法类或业务逻辑源码（如数据结构操作、计费规则解析、状态机流转），要求在规定时间内基于 JUnit 等框架编写单元测试集。平台不仅统计行覆盖率与分支覆盖率，还通过注入人工缺陷（变异体）计算变异杀死率（Mutation Score）综合计分。',
    },
    {
      tag: 'Web 应用测试 · 核心考点',
      title: 'Selenium 页面自动化脚本与接口性能压测',
      detail:
        '针对给定的电商、教务或后台管理 Web 靶站，要求使用 Java 或 Python 调用 Selenium WebDriver 编写端到端 UI 自动化测试脚本（涵盖元素定位、表单交互、等待机制与异常路径验证），部分场次结合 JMeter 考察并发接口测试脚本配置。',
    },
    {
      tag: '嵌入式与专项赛 · 题型特征',
      title: '仿真协议测试与智能化软件质量评测',
      detail:
        '嵌入式测试依托在线仿真实训环境考察通信报文封装、边界异常激励脚本编写；近年新增 AI 助手评测、鸿蒙应用测试及车联网安全测试等专项，聚焦提示词鲁棒性检验与移动端兼容性验证。',
    },
  ],
  externalResources: [
    {
      category: '真题题库',
      label: 'MoocTest 慕测在线实训与往届练习库',
      description: '官方指定竞赛平台，内置历届开发者测试、Web 自动化测试真题环境与实时覆盖率反馈系统。',
      url: 'https://www.mooctest.net/',
    },
    {
      category: '官方指南',
      label: '全国大学生软件测试大赛官方网站',
      description: '发布年度各分项赛章程、省赛赛点安排、晋级名单公示与获奖证书查询通知。',
      url: 'http://www.mooctest.org/',
    },
    {
      category: '入门指南',
      label: 'JUnit 5 官方测试框架文档',
      description: '系统掌握参数化测试、异常断言、生命周期注解与边界测试编写方法的核心参考手册。',
      url: 'https://junit.org/junit5/docs/current/user-guide/',
    },
    {
      category: '入门指南',
      label: 'Selenium WebDriver 官方技术文档',
      description: '详解 XPath／CSS 元素定位策略、显式等待机制与页面对象模型（POM）自动化脚本规范。',
      url: 'https://www.selenium.dev/documentation/',
    },
    {
      category: '经验社区',
      label: '知乎检索：慕测全国大学生软件测试大赛备赛经验',
      description: '汇总往届国赛获奖选手关于提升变异杀死率、处理 Web 动态节点定位与时间分配的实战心得。',
      url: 'https://www.zhihu.com/search?type=content&q=%E5%85%A8%E5%9B%BD%E5%A4%A7%E5%AD%A6%E7%94%9F%E8%BD%AF%E4%BB%B6%E6%B5%8B%E8%AF%95%E5%A4%A7%E8%B5%9B+%E6%85%95%E6%B5%8B',
    },
  ],
  sources: [mooctestOrg, mooctestNet],
  tracks: {
    mooctest: {
      title: '开发者测试／Web 应用测试／嵌入式测试（本科个人赛）',
      basis: '对照 2025 年第十届与 2026 年第十一届官方赛程整理，2027 年第十二届预计秋季启动报名。',
      format:
        '分线上预选赛、省赛、全国总决赛三级晋级，每阶段成绩清零独立核算。选手在慕测平台限时空手编写单元测试代码或自动化测试脚本，由评测引擎实时打分。',
      eligibility:
        '全日制在校本科生、研究生报名个人赛（可配 1 名指导教师，高职高专另设团队赛）；预选赛阶段个人官网直报，无学校名额限制。',
      assessment:
        '开发者测试按代码语句/分支覆盖率、变异体杀死率及测试代码规范自动计分；Web 应用测试按测试场景步骤还原度、元素定位准确性与缺陷触发比例判分。',
      majorFit:
        '软件工程专业直接对应软件测试与质量保证相关课程，大二学完 Java 或 Python 面向对象编程即可主攻开发者测试与 Web 测试；物联网工程学生可关注嵌入式测试分项；数据科学学生可结合 Python 基础选报 Web 自动化或 AI 评测专项。',
      changes: [
        change(
          '2025 · 第十届',
          '10 月完成线上预选赛，11 月 15–16 日举行各省省赛，12 月 6–7 日于南京大学等赛场举办全国总决赛。',
          mooctestOrg,
        ),
        change(
          '2026 · 第十一届',
          '常规赛道及小微 AI 助手评测等专项于 10 月底截止报名并开展预选赛，11 月中旬分省举办省赛，12 月上旬完成全国总决赛。',
          mooctestOrg,
        ),
      ],
      evidence: [mooctestOrg, mooctestNet],
    },
  },
};
