import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const isclabCategory = source(
  '北京理工大学信息系统及安全对抗实验中心 ISCC 专栏',
  'https://www.isclab.org.cn/category/iscc/',
);
const isccPlatform = source('ISCC 线上挑战赛竞赛平台', 'https://iscc.isclab.org.cn/');
const jiftOutcomes = source('江服大数据学院师生赛事成果栏', 'https://dsjxy.jift.edu.cn/xkjs/sscg.htm');

export const research: CompetitionResearch = {
  organizer: '中国兵工学会、北京理工大学、教育部高等学校兵器类专业教学指导委员会联合主办',
  usualMonths: '4月底–5月（线上挑战赛／数据安全赛）/ 10–11月（线下对抗与分项决赛）',
  summary:
    '全国普通高校大学生竞赛目录第 66 项，同时列入普通高校大学生计算机竞赛指数。赛事分春季线上挑战赛（含破阵夺旗赛、无限擂台赛与数据安全赛，支持个人直接报名，赛程长达半个月）与秋季智能安全、博弈对抗等分项赛；江服大数据学院往届在「数据安全赛」已有获奖积累。',
  annualCycle: [
    {
      period: '4 月中下旬 – 5 月初',
      stage: '春季线上挑战赛开放注册',
      detail: '官网发布年度线上挑战赛规程，高校学生在指定平台完成个人实名注册，一次报名即可同步参与夺旗赛与数据安全赛模块。',
    },
    {
      period: '5 月上旬 – 5 月中下旬',
      stage: '线上破阵夺旗赛与数据安全赛',
      detail: '约两至三周开放窗口内在线解 CTF 赛题或提交安全数据集预测结果打榜，赛后在规定时限内上传解题报告 WriteUp 或可复现模型代码包。',
    },
    {
      period: '7 月前后',
      stage: '代码复现核验与春季赛成绩公示',
      detail: '组委会核验前排选手 WriteUp 与数据建模源码复现结果，公示个人挑战赛及数据安全赛全国一、二、三等奖名单。',
    },
    {
      period: '9 月 – 11 月',
      stage: '智能安全与线下攻防对抗分项赛',
      detail: '下半年按分项通知推进智能安全赛、创新作品赛及线下攻防对抗决赛，决出团队对抗奖项。',
    },
  ],
  pastReferences: [
    {
      tag: '数据安全赛 · 建模打榜',
      title: '恶意流量分类、攻击识别与 A/B 榜代码复现',
      detail:
        '高度契合数据科学专业：赛题提供脱敏网络流量日志、恶意软件特征或钓鱼域名等安全数据集，选手使用机器学习与深度学习模型做特征工程与分类预测。采用实时反馈的 A 榜与终评隐藏的 B 榜双榜机制，赛后须提交完整训练源码与说明文档供组委会复现。',
    },
    {
      tag: '破阵夺旗赛 · 个人 CTF',
      title: '长周期开放式 Web、密码、逆向、杂项与二进制解题',
      detail:
        '区别于只有几小时的速战速决机考，ISCC 线上个人赛窗口期约半个月，分批次放题，涵盖 Web 渗透、现代与古典密码学、流量与隐写杂项（Misc）、程序逆向与 Pwn，给予初学者充足的检索学习与调试时间。',
    },
    {
      tag: '无限擂台与对抗赛 · 实战演练',
      title: '靶机渗透夺权与多轮攻防博弈',
      detail:
        '无限擂台赛考察对综合漏洞靶机的渗透测试与权限维持能力；秋季线下对抗赛则转向团队协作的实时漏洞修复与流量监测对抗。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '北理工信息系统及安全对抗实验中心 ISCC 专区',
      description: '发布历年 ISCC 各赛项正式通知、数据安全赛评分细则、复现模板与获奖公示名单。',
      url: 'https://www.isclab.org.cn/category/iscc/',
    },
    {
      category: '真题题库',
      label: 'ISCC 线上竞赛官方入口',
      description: '每年 5 月线上个人挑战赛、无限擂台赛与数据安全赛的赛题下载及 Flag／结果提交平台。',
      url: 'https://iscc.isclab.org.cn/',
    },
    {
      category: '真题题库',
      label: 'NSSCTF 在线靶场（检索 ISCC 历年真题）',
      description: '归档往届 ISCC 线上挑战赛 Web、Crypto、Reverse、Misc 等方向原题环境与社区题解。',
      url: 'https://www.nssctf.cn/',
    },
    {
      category: '经验社区',
      label: '知乎检索：ISCC 个人挑战赛与数据安全赛复盘',
      description: '查阅往届参赛学生整理的 CTF 分方向 WriteUp 及数据安全赛特征提取、模型融合经验。',
      url: 'https://www.zhihu.com/search?type=content&q=ISCC+%E4%BF%A1%E6%81%AF%E5%AE%89%E5%85%A8%E4%B8%8E%E5%AF%B9%E6%8A%97+%E6%95%B0%E6%8D%AE%E5%AE%89%E5%85%A8%E8%B5%9B',
    },
  ],
  sources: [isclabCategory, isccPlatform, jiftOutcomes],
  tracks: {
    'isc-ident': {
      title: '线上个人挑战赛／数据安全赛／线下攻防分项赛',
      basis: '对照第 22 届（2025）、第 23 届（2026）赛历及江服获奖记录整理，第 24 届预计 2027 年 4 月底启动春季赛。',
      format:
        '春季赛全程线上进行，分 CTF 夺旗解题（破阵夺旗／无限擂台）与安全数据集建模预测（数据安全赛）两类独立评奖模块；秋季另办团队攻防与智能安全分项赛。',
      eligibility:
        '全国普通高校全日制本专科生、研究生均可报名；5 月线上挑战赛与数据安全赛面向高校学生个人实名直报（零门槛、无校内名额限制），秋季对抗赛按分项规程组队。',
      assessment:
        '夺旗赛按动态分值与提交先后计分，赛后强制核查原创 WriteUp；数据安全赛综合 B 榜准确率／F1 指标与提交时间排名，前排须通过源码与模型复现审核。',
      majorFit:
        '数据科学与大数据技术专业学生优先参加 5 月「数据安全赛」，用熟悉的 Python／LightGBM／PyTorch 即可切入网络安全赛道（本院已有成熟获奖经验）；区块链工程与软件工程学生可同步冲击破阵夺旗赛中的密码学与 Web 安全模块。',
      changes: [
        change(
          '2025 · 第 22 届',
          '4 月 30 日至 5 月 7 日开放线上挑战赛报名，5 月上中旬同步开展破阵夺旗赛、无限擂台赛与数据安全赛。',
          isclabCategory,
        ),
        change(
          '2026 · 第 23 届',
          '延续春季 5 月线上挑战赛与数据安全赛机制，7 月公示成绩（江服大数据学院学子在该届数据安全赛获全国奖项），下半年推进智能安全等分项决赛。',
          jiftOutcomes,
        ),
      ],
      evidence: [isclabCategory, jiftOutcomes],
    },
  },
};
