import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const ciscnPortal = source('全国大学生信息安全竞赛官网', 'https://www.ciscn.cn/');
const ciscn20Notice = source(
  '第 20 届实践赛暨第 4 届长城杯启动通知',
  'https://www.itsec.gov.cn/zxxw/202611/P020261112573932218482.pdf',
);
const ciscnCenter = source('中国信息安全测评中心公告', 'https://www.itsec.gov.cn/');

export const research: CompetitionResearch = {
  organizer: '教育部高教司指导 · 高等学校网络空间安全专业教学指导委员会',
  usualMonths: '12月（实践攻防赛）/ 次年5–8月（作品赛）',
  summary:
    '全国普通高校大学生竞赛目录第 33 项，不收报名费。名下拆成两场时间与考法完全独立的比赛：每年 11–12 月先打「创新实践能力赛」（线上做 CTF 夺旗解题，分区赛打 AWDP 漏洞修复，本硕博同场）；次年 5–8 月另办「信息安全作品赛」（开发安全软件、区块链存证或硬件防护系统参加答辩，常规自由赛道仅限本专科生，不与研究生同场竞争）。',
  annualCycle: [
    {
      period: '11 月 – 12 月中旬',
      stage: '实践赛报名与校内审核',
      detail: '与长城杯防护赛联办，在 ciscn.cn 注册组队并由本校赛事管理员后台审核（第 20 届截至 2026-12-13 24:00）。',
    },
    {
      period: '12 月下旬',
      stage: '实践赛线上初赛',
      detail: '线上考安全理论与 CTF 夺旗实操（第 20 届拟于 2026-12-27 举行），赛后须在规定窗口期内上传解题报告 WriteUp。',
    },
    {
      period: '次年 3 月 – 4 月',
      stage: '实践赛分赛区半决赛',
      detail: '线下分区进行 AWDP 攻防对抗与综合渗透考核（江西常规归属华东南赛区，联办届次按当届赛区通知执行）。',
    },
    {
      period: '次年 5 月下旬 – 7 月初',
      stage: '作品赛报名与系统交件',
      detail: '作品赛单独发布通知，在线提交安全系统源码、设计报告、测试报告与演示视频（第 19 届为 5 月 29 日至 7 月 5 日）。',
    },
    {
      period: '次年 7 月 – 8 月',
      stage: '作品赛初评与两赛道全国总决赛',
      detail: '7 月中旬公示作品赛入围名单，8 月分别举行作品赛现场运行演示答辩与实践赛全国总决赛。',
    },
  ],
  pastReferences: [
    {
      tag: '实践赛 · 初赛题型',
      title: '安全基础客观题 + 五类 CTF 夺旗实操',
      detail:
        '线上初赛包含网络空间安全法规、密码协议选择题，以及 Web 安全、密码学（Crypto）、流量与内存取证（Misc）、逆向工程（Reverse）、二进制漏洞（Pwn）五类实操题，采用动态积分制。起步团队重点抓 Web、Misc 与基础密码学最易拿稳省赛分。',
    },
    {
      tag: '实践赛 · 半决赛模式',
      title: 'AWDP（漏洞利用与补丁修复）+ 综合渗透',
      detail:
        '线下半决赛分为攻击得分（审计靶机漏洞编写利用脚本）与防御加固（修补己方服务漏洞避免失分）两个环节，同时考察代码审计与 Linux 运维修复能力。',
    },
    {
      tag: '作品赛 · 选题范围',
      title: '五大常规安全方向与区块链/物联网交叉领域',
      detail:
        '官方规程列明系统安全、应用安全、网络安全、数据安全、安全检测五类，并明确接纳联盟链存证审计、智能合约漏洞检测、隐私计算与数据脱敏、物联网终端固件检测、AIGC 伪造识别等方向作品。',
    },
    {
      tag: '作品赛 · 评审侧重',
      title: '系统现场可运行度与测试报告完备性',
      detail:
        '初评重点核查技术设计文档、测试报告与真实演示录屏；线下决赛需现场运行系统并接受评委问辩。章程规定决赛一等奖不超过入围队伍数 20%，二等奖不超过 33.3%。',
    },
  ],
  externalResources: [
    {
      category: '真题题库',
      label: 'NSSCTF 公开真题靶场（检索 CISCN 标签）',
      description: '收录近年 CISCN 初赛与分区赛原题镜像及往届参赛选手公开的详细题解。',
      url: 'https://www.nssctf.cn/',
    },
    {
      category: '真题题库',
      label: 'BUUCTF 在线评测靶场',
      description: '归档 2018 年以来历届国赛 Web、密码学、逆向与二进制原题环境，可在线一键起靶机练习。',
      url: 'https://buuoj.cn/',
    },
    {
      category: '开源复盘',
      label: 'GitHub · CTF-Archives 赛事题库归档',
      description: '开源社区整理的 2024、2025 等届次 CISCN 与长城杯赛题附件及 WriteUp 汇总仓库。',
      url: 'https://github.com/CTF-Archives',
    },
    {
      category: '入门指南',
      label: 'Hello-CTF 开源竞赛入门文档',
      description: '面向高校零基础初学者的开源教程，清晰讲解 CTF 各题型工具配置与解题起步路线。',
      url: 'https://www.hello-ctf.com/',
    },
    {
      category: '经验社区',
      label: '知乎检索：信息安全竞赛作品赛参赛复盘',
      description: '查阅外校本科团队关于安全设计文档结构、演示视频录制与现场问辩的经验整理。',
      url: 'https://www.zhihu.com/search?type=content&q=%E5%85%A8%E5%9B%BD%E5%A4%A7%E5%AD%A6%E7%94%9F%E4%BF%A1%E6%81%AF%E5%AE%89%E5%85%A8%E7%AB%9E%E8%B5%9B+%E4%BD%9C%E5%93%81%E8%B5%9B+%E7%BB%8F%E9%AA%8C',
    },
  ],
  sources: [ciscnPortal, ciscn20Notice],
  tracks: {
    'ciscn-practice': {
      title: '创新实践能力赛（防护／攻防赛）',
      basis: '第 20 届通知已于 2026 年 11 月发布，全国报名截至 2026-12-13 24:00。',
      format:
        '分线上初赛、分赛区线下半决赛、全国总决赛三阶段。初赛考安全理论与 CTF 夺旗解题，半决赛考 AWDP 攻防兼备与综合渗透防护。',
      eligibility:
        '全日制在校高职高专、本科生、研究生同场参赛；同校不超过 4 人组队，配 1 名指导教师，截止后名单不可更换，须本校管理员后台审核。',
      assessment:
        '初赛动态积分在线判分，赛后须按时提交 PDF 解题报告 WriteUp 备查；半决赛成绩分别对应长城杯总决赛与 CISCN 实践赛总决赛晋级名额。',
      majorFit:
        '适合熟悉 Web 漏洞原理、密码学或 Linux 运维的区块链工程、软件工程、物联网工程学生组队。',
      changes: [
        change(
          '2025–2026 · 第 19 届',
          '与第 3 届长城杯防护赛联办：2025-12-28 线上初赛，2026-03-22 六大赛区线下半决赛，2026-08-29 至 30 齐鲁工业大学总决赛。',
          ciscnCenter,
        ),
        change(
          '2026–2027 · 第 20 届',
          '延续与第 4 届长城杯防护赛联办：2026-12-13 24:00 报名截止，拟于 2026-12-27 举办线上初赛，半决赛与总决赛于 2027 年举行。',
          ciscn20Notice,
        ),
      ],
      evidence: [ciscn20Notice, ciscnPortal],
    },
    'ciscn-works': {
      title: '信息安全作品赛（自由作品赛／命题挑战赛）',
      basis: '以第 18、19 届作品赛官方规程对照，第 20 届通知预计 2027 年 5 月发布。',
      format:
        '自主设计开发信息安全技术或应用原型系统，涵盖系统、应用、网络、数据安全及安全检测五类，接纳区块链、隐私计算、物联网与人工智能安全选题。',
      eligibility:
        '常规「自由作品赛」仅面向全日制在校本、专科生（不含研究生），「命题挑战赛」部分赛题允许研究生；同校不超过 4 人组队，配 1 名指导教师。',
      assessment:
        '5 月底至 7 月初在线提交设计文档、测试报告、源码与演示视频；7 月中旬专家网评初筛；8 月中旬赴承办高校参加现场演示答辩。',
      majorFit:
        '四个专业均可结合课程项目申报：区块链方向侧重链上存证与合约审计，数据科学侧重隐私脱敏与风控检测，物联网侧重终端流量识别，软件工程侧重漏洞扫描与安全运维平台。',
      changes: [
        change(
          '2025 · 第 18 届',
          '西安交通大学承办，5 月 20 日至 6 月 25 日报名交件，8 月 14–16 日线下总决赛。',
          ciscnPortal,
        ),
        change(
          '2026 · 第 19 届',
          '哈尔滨工业大学承办，划分为自由作品赛与命题挑战赛两类，5 月 29 日至 7 月 5 日交件，8 月 20–22 日总决赛。',
          ciscnPortal,
        ),
        change(
          '2027 · 第 20 届参考',
          '按往届周期预计 5–6 月开放系统提交，适合寒假与春季学期提前完成系统原型及测试报告。',
          ciscnPortal,
        ),
      ],
      evidence: [ciscnPortal],
    },
  },
};
