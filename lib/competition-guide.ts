import { canonicalCompetitionKey } from './competition-families';
import { competitionResearch } from './competition-research';
import {
  jiftMajors,
  publicUrl,
  type JiftMajor,
  type LedgerRecord,
  type RegistrationMode,
  type TeamMode,
} from './ledger';

export type ResolvedGuide = {
  officialUrl: string;
  officialLabel: string;
  noticeUrl: string;
  majors: JiftMajor[];
  computerIndex: boolean;
  tierBadge: string;
  researchStage: 'deep' | 'collected';
  teamMode: TeamMode;
  teamModeLabel: string;
  teamSizeNote: string;
  teamRoleAdvice: string;
  registrationMode: RegistrationMode;
  registrationModeLabel: string;
  registrationSteps: string[];
  beginnerFriendly: boolean;
  skillTags: string[];
  expectationTone: 'official' | 'school' | 'reference';
  expectationNote: string;
};

export const teamModeLabels: Record<TeamMode, string> = {
  individual: '个人赛',
  team: '团队赛',
  flexible: '个人／组队均可',
};

export const registrationModeLabels: Record<RegistrationMode, string> = {
  direct: '官网个人直报',
  school_audit: '官网报名 + 校内审核',
  school_select: '校内院赛选拔推荐',
  pending: '报名方式待本届通知',
};

// Official 2026 Computer Competition Index (31 undergraduate competitions)
const computerIndexIds = new Set<string>([
  'tipdm-cup',
  'china-software-cup',
  'ccf-ccsp',
  'icpc',
  'aliyun-tianchi',
  'baidu-star',
  'cross-strait',
  'huawei-ict',
  'matihorse',
  'system-capability',
  'digital-literacy',
  'mooctest',
  'sw-innovation',
  'iot-design',
  'ciscn-practice',
  'ciscn-works',
  'isc-ident',
  'domestic-software',
  'computer-challenge',
  'aic',
  'aic-sim',
  'h3c-cup',
  'services-outsourcing',
  '4c',
  'c4-bigdata',
  'c4-embedded',
  'c4-ai',
  'gplt',
  'c4-network',
  'c4-mobile',
  'c4-hci',
  'wutong-bigdata',
  'zte-challenge',
]);

// IDs that already have multi-source / 2026-2027 verified deep research
const deepResearchedIds = new Set<string>([
  'ciscn-practice',
  'ciscn-works',
  'aic-sim',
  'challenge-academic',
  'lanqiao-python',
  'lanqiao-ai-agent',
  'lanqiao-data',
  'ec3',
  'mcm-icm',
  'cp-market',
  '4c',
  'stat-model',
  'cumcm',
  'aic',
  'raicom',
  'career-planning',
  'gplt',
  'engineering',
  'icpc',
  'matihorse',
  'c4-bigdata',
  'c4-mobile',
  'c4-network',
  'c4-ai',
  'huawei-ict',
]);

type GuidePreset = {
  officialUrl?: string;
  majors: JiftMajor[];
  tierBadge?: string;
  teamMode: TeamMode;
  teamSizeNote: string;
  teamRoleAdvice: string;
  registrationMode: RegistrationMode;
  registrationSteps: string;
  beginnerFriendly: boolean;
  skillTags: string[];
};

const ALL_MAJORS: JiftMajor[] = ['软件工程', '数据科学', '物联网', '区块链'];

const presets: Record<string, GuidePreset> = {
  // === 蓝桥杯系列 ===
  'lanqiao-python': {
    officialUrl: 'https://dasai.lanqiao.cn/',
    majors: ['软件工程', '数据科学', '物联网', '区块链'],
    teamMode: 'individual',
    teamSizeNote: '个人独立机考 · 1 名指导教师',
    teamRoleAdvice: '个人参赛无需组队，适合本院四个专业的大一、大二同学独立积累算法与编程竞赛经历。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 前往蓝桥杯大赛官网注册账号并完成高校学生实名认证\n2. 选择「Python 程序设计」（核对本校对应的大学组别）填写指导教师信息\n3. 留意学院关于院校集体审核或个人缴费的通知，在截止时刻前完成缴费确认',
    beginnerFriendly: true,
    skillTags: ['Python', '基础算法', '数据结构'],
  },
  'lanqiao-ai-agent': {
    officialUrl: 'https://dasai.lanqiao.cn/',
    majors: ['软件工程', '数据科学'],
    teamMode: 'individual',
    teamSizeNote: '个人独立实操 · 1 名指导教师',
    teamRoleAdvice: '个人限时上机搭建智能体，无需组队。注意与同日「数据分析与可视化」时段冲突，二选一报考。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 登录蓝桥杯官网完成学生认证，进入人工智能赛科目列表\n2. 选择「智能体开发」（确认未同时报 4 月 24 日上午其他冲突科目）\n3. 关注往届赛规提及的 Agent 工作流与知识库工具链，完成缴费及院校审核',
    beginnerFriendly: true,
    skillTags: ['智能体 Agent', '提示词工程', '工作流编排'],
  },
  'lanqiao-data': {
    officialUrl: 'https://dasai.lanqiao.cn/',
    majors: ['数据科学'],
    teamMode: 'individual',
    teamSizeNote: '个人独立上机（4 小时）· 1 名指导教师',
    teamRoleAdvice: '个人赛无需找队友，重点练习数据清洗、统计分析、图表可视化与基础预测模型。注意与同日「智能体开发」二选一。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 登录蓝桥杯官网完成学生身份认证\n2. 在人工智能赛下选择「数据分析与可视化」科目（避开同日冲突科目）\n3. 按系统指引或学院通知完成报名审核与缴费',
    beginnerFriendly: true,
    skillTags: ['Python 数据分析', '数据清洗', '可视化', '数据挖掘'],
  },
  'lanqiao-iot': {
    officialUrl: 'https://dasai.lanqiao.cn/',
    majors: ['物联网'],
    teamMode: 'individual',
    teamSizeNote: '个人限时硬件实操 · 1 名指导教师',
    teamRoleAdvice: '物联网工程专业对口个人电子类科目，独立操作指定物联网竞赛开发板，无需组队。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 登录蓝桥杯官网电子赛科目选择「物联网设计与开发」\n2. 核对当届指定竞赛硬件平台型号与开发环境\n3. 联系物联网专业指导老师借用开发板实训并完成院校报名审核',
    beginnerFriendly: true,
    skillTags: ['STM32/嵌入式', '传感器驱动', 'LoRa/无线通信'],
  },

  // === 区块链工程核心赛事 ===
  'ccf-blockchain': {
    officialUrl: 'https://btc.ccf.org.cn/',
    majors: ['区块链', '软件工程'],
    tierBadge: 'CCF 权威赛',
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 1–4 名学生 + 指导教师）',
    teamRoleAdvice: '建议区块链专业与软件工程同学联合组队：1–2 人负责智能合约与联盟链节点架构 + 1 人负责前后端交互界面 + 1 人负责应用场景文档与答辩。',
    registrationMode: 'direct',
    registrationSteps: '1. 访问 CCF 大学生区块链技术与创新应用竞赛官网注册团队\n2. 选定技术攻关或行业应用创新方向（可采用 FISCO BCOS、长安链等主流底座）\n3. 提交系统设计方案、智能合约及应用源码演示参加初评与全国决赛答辩',
    beginnerFriendly: true,
    skillTags: ['区块链架构', '智能合约', 'FISCO BCOS', 'DApp开发'],
  },
  'dabc-chain': {
    officialUrl: 'https://www.dabc.org.cn/',
    majors: ['区块链', '数据科学', '软件工程'],
    tierBadge: '行业权威赛',
    teamMode: 'team',
    teamSizeNote: '团队参赛（支持跨专业组队）',
    teamRoleAdvice: '若选「行业方案赛道」偏产品与商业设计（大一即可冲）；选「技术应用赛道」建议搭配智能合约开发 + Web全栈实现。',
    registrationMode: 'direct',
    registrationSteps: '1. 打开全国大学生数智链应用大赛官网查看区块链大类子赛道规程\n2. 组队在线报名（如结合江服特色的服装供应链溯源、数字版权存证选题。）\n3. 在初赛截点前提交方案报告、演示录屏与可验证原型',
    beginnerFriendly: true,
    skillTags: ['区块链+溯源', '数字版权存证', '智能合约', '数智应用'],
  },
  'fintechathon-bcos': {
    officialUrl: 'https://www.fisco.com.cn/',
    majors: ['区块链', '软件工程'],
    tierBadge: '名企开源标杆',
    teamMode: 'team',
    teamSizeNote: '通常 1–4 人组队',
    teamRoleAdvice: '直接考核国产联盟链龙头 FISCO BCOS 生态，与区块链工程专业联盟链课程技术栈一致。建议 2 人链端合约/WeBASE + 1–2 人后端与前端产品。',
    registrationMode: 'direct',
    registrationSteps: '1. 关注 FISCO BCOS 开源社区及深圳国际金融科技大赛大学生挑战赛年度公告\n2. 基于 FISCO BCOS 平台与微众开源组件搭建联盟链应用\n3. 提交开源代码仓库、技术白皮书与演示视频参与评审',
    beginnerFriendly: false,
    skillTags: ['FISCO BCOS', 'Solidity', 'WeBASE', '金融科技'],
  },
  'icbc-fintech': {
    officialUrl: 'https://www.gonghangbei.com/',
    majors: ['区块链', '数据科学', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 1–3 名学生）',
    teamRoleAdvice: '全国 84 项目录赛事，适合「区块链可信存证/数字人民币场景 + 大数据风控模型 + 软件交互原型」组队参赛。',
    registrationMode: 'direct',
    registrationSteps: '1. 登录「工行杯」全国大学生金融科技创新大赛官网注册报名\n2. 围绕数字金融、隐私计算、区块链或 AI 大模型金融应用打磨方案与原型\n3. 提交作品申报书与演示视频，逐级冲击省赛与全国总决赛',
    beginnerFriendly: true,
    skillTags: ['金融科技', '区块链应用', '大数据风控', '产品原型'],
  },
  openatom: {
    officialUrl: 'https://openatom.org/',
    majors: ALL_MAJORS,
    tierBadge: '工信部开源赛',
    teamMode: 'flexible',
    teamSizeNote: '个人或团队按具体开源赛题报名',
    teamRoleAdvice: '四大专业都能找到高奖金对口赛题：软件工程看 openEuler/开源工具链，物联网看 OpenHarmony 鸿蒙终端，区块链看长安链/FISCO，数科看开源大模型与数据库。',
    registrationMode: 'direct',
    registrationSteps: '1. 浏览开放原子开源基金会大赛平台当前开放的巅峰挑战赛或实战赛题\n2. 挑选匹配专业技术栈的赛题在线报名并加入官方赛题技术交流群\n3. 在 AtomGit 等指定代码托管平台提交开源代码 PR 与技术文档参与评审',
    beginnerFriendly: false,
    skillTags: ['开源贡献', 'OpenHarmony', '长安链/区块链', 'openEuler'],
  },

  // === 软件工程核心新增与既有赛事 ===
  'c4-wechat': {
    officialUrl: 'https://developers.weixin.qq.com/community/competition/intro',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '每队 1–4 名学生 + 1 名指导教师',
    teamRoleAdvice: '物联网可做硬件蓝牙/云控小程序，区块链可做链上存证查验小程序，数据科学可做AI数据助手小程序。建议前端小程序 + 后端/云开发 + UI设计组队。',
    registrationMode: 'direct',
    registrationSteps: '1. 访问微信开放社区小程序应用开发赛专区组队报名并注册参赛专用小程序 AppID\n2. 结合微信云开发、AI 混元大模型等能力开发完整可用的小程序作品\n3. 按赛区截止日期提交体验版二维码、源码说明与演示视频',
    beginnerFriendly: true,
    skillTags: ['微信小程序', '前端开发', '云开发/后端', '产品设计'],
  },
  'c4-hci': {
    officialUrl: 'https://www.c4best.cn/',
    majors: ['软件工程', '物联网'],
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 2–4 人）',
    teamRoleAdvice: '适合软件工程前后端开发同学与物联网传感/多模态交互同学，或跨院联合服装设计/艺术设计同学协作完成交互原型。',
    registrationMode: 'direct',
    registrationSteps: '1. 查阅 C4 智能交互创新赛当届企业联合命题与开放命题通知\n2. 组队完成交互原型设计、软件实现与用户测试\n3. 提交设计报告、演示视频及可运行工程参加初复赛',
    beginnerFriendly: true,
    skillTags: ['人机交互 HCI', '多模态交互', '智能终端应用'],
  },
  'c4-aigc': {
    officialUrl: 'https://aigc.vivo.com.cn/',
    majors: ['软件工程', '数据科学'],
    teamMode: 'flexible',
    teamSizeNote: '个人或团队按赛道规程报名',
    teamRoleAdvice: '聚焦生成式 AI 在移动端与真实生活办公场景落地，建议软件工程移动端/全栈同学与数据科学大模型应用同学搭档。',
    registrationMode: 'direct',
    registrationSteps: '1. 访问 C4 AIGC 创新赛官网确认应用赛道与创作赛道要求\n2. 开发可在指定终端流畅运行的 AI 助手或生成式应用作品\n3. 提交安装包、技术文档与演示视频参与评选',
    beginnerFriendly: true,
    skillTags: ['AIGC 应用', '端侧大模型', '移动开发'],
  },
  mooctest: {
    officialUrl: 'http://www.mooctest.org/',
    majors: ['软件工程'],
    teamMode: 'flexible',
    teamSizeNote: '个人赛与团队赛兼有（分开发者测试／Web测试／嵌入式测试）',
    teamRoleAdvice: '与软件工程专业测试课程直接对应，主要考察 Java/Python 单元测试（JUnit）与 Selenium 接口及 UI 自动化测试。',
    registrationMode: 'direct',
    registrationSteps: '1. 登录慕测（Mooctest）大赛官网注册学生账号并练习往届真题\n2. 选择开发者测试、Web 应用测试或移动应用测试赛道报名\n3. 参加秋季线上预选赛、省赛机考冲击全国总决赛',
    beginnerFriendly: true,
    skillTags: ['软件测试', 'JUnit单元测试', 'Selenium自动化', 'Python/Java'],
  },
  'sw-innovation': {
    officialUrl: 'https://www.swcontest.com.cn/',
    majors: ['软件工程', '数据科学'],
    teamMode: 'team',
    teamSizeNote: '每队通常 3–5 名学生 + 1 名指导教师',
    teamRoleAdvice: '示范性软件学院联盟主办，高度看重完整软件工程规范（需求、架构、编码、测试闭环），适合 3–4 人前后端 + AI算法全栈小队。',
    registrationMode: 'direct',
    registrationSteps: '1. 访问全国大学生软件创新大赛官网查看当届主题与技术要求\n2. 初赛阶段提交项目创意书、系统架构设计与原型说明\n3. 复赛与决赛提交完整可运行软件系统及演示视频参加答辩',
    beginnerFriendly: false,
    skillTags: ['软件工程架构', '全栈开发', '创新系统设计'],
  },
  'ccf-ccsp': {
    officialUrl: 'https://ccsp.ccf.org.cn/',
    majors: ['软件工程', '数据科学'],
    tierBadge: 'CCF 权威赛',
    teamMode: 'individual',
    teamSizeNote: '个人高强度上机（算法 + 系统工程题）',
    teamRoleAdvice: '个人硬核竞赛，建议先考取 CCF CSP 软件能力认证高分，再代表学校冲刺分赛区与全国 CCSP 竞赛。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 日常报名参加 CCF CSP 计算机软件能力认证积累排名\n2. 关注秋季 CCF CCSP 分赛区与全国赛高校选拔报名通知\n3. 现场封闭长时上机完成算法与底层系统编程综合赛题',
    beginnerFriendly: false,
    skillTags: ['C/C++', '系统级编程', '高阶算法'],
  },
  'computer-challenge': {
    officialUrl: 'https://www.ceracu.org.cn/',
    majors: ALL_MAJORS,
    teamMode: 'individual',
    teamSizeNote: '个人线上机考／数字作品赛',
    teamRoleAdvice: '普通高校计算机竞赛指数收录赛事，大一刚学完 C 语言、Python 或大数据导论就能独立报名练手拿证。',
    registrationMode: 'direct',
    registrationSteps: '1. 关注每年秋季全国高校计算机能力挑战赛官网通知\n2. 按所学课程选择程序设计（C/Python/Java）、大数据或人工智能科目个人报名\n3. 按时参加线上区域赛机考，晋级后参加全国决赛',
    beginnerFriendly: true,
    skillTags: ['Python/C++/Java', '大数据基础', '大一练手'],
  },
  'domestic-software': {
    officialUrl: 'https://www.ceracu.org.cn/',
    majors: ['软件工程', '数据科学'],
    teamMode: 'flexible',
    teamSizeNote: '按分赛道个人或 1–3 人组队',
    teamRoleAdvice: '依托国产软件生态工具链开展应用创新设计，适合关注信创生态与行业软件应用的同学。',
    registrationMode: 'direct',
    registrationSteps: '1. 查阅年度全国高校国产软件应用与设计创新大赛各分赛道章程\n2. 下载指定国产软件开发环境完成赛题作品\n3. 在截止日期前上传工程文件与设计说明文档',
    beginnerFriendly: true,
    skillTags: ['信创国产软件', '应用创新设计'],
  },
  'digital-literacy': {
    officialUrl: 'https://www.ceracu.org.cn/',
    majors: ALL_MAJORS,
    teamMode: 'individual',
    teamSizeNote: '个人实操机考为主',
    teamRoleAdvice: '计算机竞赛指数收录的基础应用赛事，大一新生零门槛即可参与检验计算机与数据处理基本功。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 留意春季学校或学院发布的比赛组织通知\n2. 选择程序设计、数据分析或数字应用科目报名\n3. 参加院校选拔赛冲击省赛与全国总决赛',
    beginnerFriendly: true,
    skillTags: ['数字素养', '数据处理实操', '新手入门'],
  },

  // === 数据科学与大数据技术核心新增赛事 ===
  'tipdm-cup': {
    officialUrl: 'https://www.tipdmcup.cn/',
    majors: ['数据科学'],
    teamMode: 'team',
    teamSizeNote: '每队 1–3 名学生 + 1 名指导教师',
    teamRoleAdvice: '数据科学专业常见春季建模赛事。常见 3 人分工：数据清洗与特征工程 ×1 + 机器学习/深度学习建模 ×1 + 挖掘报告撰写与图表排版 ×1。',
    registrationMode: 'direct',
    registrationSteps: '1. 每年春季登录「泰迪杯」数据挖掘挑战赛官网组队报名\n2. 从 A/B/C 企业真实数据挖掘赛题中任选一题下载大规模数据集\n3. 历时约一个月完成探索分析、模型构建，按规范提交完整研究报告与可运行源码',
    beginnerFriendly: true,
    skillTags: ['数据挖掘', 'Python/Sklearn', '特征工程', '建模论文'],
  },
  'wutong-bigdata': {
    officialUrl: 'https://bigdata.10086.cn/honghu/hhweb/#/home',
    majors: ['数据科学', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 1–5 人，可含数据开发与商业分析）',
    teamRoleAdvice: '计算机竞赛指数收录赛事。建议数据科学建模分析同学 + 软件工程后端/可视化大屏同学联合组队，在移动真实脱敏数据平台上实操。',
    registrationMode: 'direct',
    registrationSteps: '1. 登录中国移动梧桐·鸿鹄平台进入「梧桐杯」大赛专区组队报名\n2. 选择数据开发、人工智能、数据安全或数智应用赛道\n3. 在云端实训环境完成数据建模与方案研发，参加省赛/赛道初复赛遴选',
    beginnerFriendly: true,
    skillTags: ['电信级大数据', '数据治理与开发', 'AI商业分析'],
  },
  'aliyun-tianchi': {
    officialUrl: 'https://tianchi.aliyun.com/',
    majors: ['数据科学', '软件工程'],
    teamMode: 'flexible',
    teamSizeNote: '1–3 人实名组队在线打榜',
    teamRoleAdvice: '可单人练手，也推荐 2–3 人分工特征挖掘、模型融合与算力调优，适合积累真实数据建模经验。',
    registrationMode: 'direct',
    registrationSteps: '1. 进入阿里云天池官网「大学生竞赛专区」完成高校学生身份认证\n2. 选择年度天池大学生竞赛或专题算法赛组队下载数据\n3. 每日提交预测结果冲击线上排行榜（Leaderboard），入围后提交 Docker/源码复现',
    beginnerFriendly: false,
    skillTags: ['算法打榜', '大模型微调', '数据挖掘', 'PyTorch/LightGBM'],
  },
  'mathorcup-bigdata': {
    officialUrl: 'https://www.mathorcup.org/',
    majors: ['数据科学'],
    tierBadge: '一级学会赛事',
    teamMode: 'team',
    teamSizeNote: '最多 3 名学生 + 1 名指导教师',
    teamRoleAdvice: '赛题侧重业务数据处理与机器学习建模，推荐大二同学组好建模+Python代码+论文三人小队，作为冲击国赛数模和泰迪杯的前期练手参考。',
    registrationMode: 'direct',
    registrationSteps: '1. 在 MathorCup 官网关注春季数学建模挑战赛或秋冬季大数据竞赛通知\n2. 三人组队在线直接报名并下载赛题大规模业务数据集\n3. 在规定时间内提交预测结果文件与完整分析建模论文',
    beginnerFriendly: true,
    skillTags: ['大数据预测', '运筹优化', '机器学习建模', '论文写作'],
  },
  'zte-challenge': {
    officialUrl: 'https://challenge.zte.com.cn/',
    majors: ['软件工程', '数据科学', '物联网'],
    teamMode: 'flexible',
    teamSizeNote: '按赛道个人或组队参赛',
    teamRoleAdvice: '计算机竞赛指数收录名企赛（含神算师算法建模、AI大模型与系统开发方向），高年级同学拿奖可直接对接中兴通讯校招绿通。',
    registrationMode: 'direct',
    registrationSteps: '1. 春季访问「中兴捧月」官方网站注册简历与参赛账号\n2. 选择契合专业方向的算法或软件工程赛道提交代码方案\n3. 通过线上评测晋级区域决赛与全球总决赛答辩',
    beginnerFriendly: false,
    skillTags: ['工业级算法', '系统性能优化', '名企校招直通'],
  },

  // === 物联网工程核心新增赛事 ===
  'embedded-chip': {
    officialUrl: 'http://www.socchina.net/',
    majors: ['物联网', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '每队不超过 3 名学生 + 1–2 名指导教师',
    teamRoleAdvice: '全国 84 项目录嵌入式方向赛事。建议 2–3 人分工：硬件电路与传感器底层驱动 ×1 + 嵌入式RTOS/边缘AI算法移植 ×1 + 上位机/云端交互与文档演示 ×1。',
    registrationMode: 'direct',
    registrationSteps: '1. 春季登录全国大学生嵌入式芯片与系统设计竞赛官网组队报名\n2. 选择芯片应用赛道（如海思、STM32、沁恒RISC-V、龙芯等企业平台）申请免费开发板套件\n3. 完成软硬件系统开发，暑期参加分赛区现场演示测评冲击国赛',
    beginnerFriendly: false,
    skillTags: ['嵌入式芯片', 'RTOS/Linux', 'RISC-V/STM32', '软硬协同'],
  },
  'c4-embedded': {
    officialUrl: 'https://www.cie-eec.cn/',
    majors: ['物联网', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 2–3 人 + 指导教师）',
    teamRoleAdvice: 'C4 旗下嵌入式与物联网方向赛道，重在把操作系统内核、边缘视觉或智能控制嵌入真实硬件终端。',
    registrationMode: 'direct',
    registrationSteps: '1. 访问 C4 嵌入式设计赛官方网站核对开放命题与指定平台组别\n2. 组队提交项目设计方案并完成软硬件原型集成\n3. 通过分赛区评选后晋级全国总决赛现场作品展示',
    beginnerFriendly: false,
    skillTags: ['嵌入式系统', '物联网终端', '边缘智能'],
  },
  'datang-cup': {
    officialUrl: 'https://dtcup.dtxiaotangren.com/',
    majors: ['物联网'],
    teamMode: 'team',
    teamSizeNote: '工程实践赛通常 2 人组队 + 指导教师',
    teamRoleAdvice: '全国 84 项目录通信与物联网方向赛事。双人搭档备考 5G 通信网络原理、仿真配置与车联网/工业互联网应用，题型标准化程度高，非常适合系统复习拿奖。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 在「大唐杯」官网注册并关联本校参赛组织通道\n2. 双人组队在仿真平台练习新一代移动通信与物联网工程实操题\n3. 春季参加江西省赛选拔冲击暑期全国总决赛',
    beginnerFriendly: true,
    skillTags: ['5G/新一代通信', '车联网/工业互联', '网络仿真实践'],
  },
  nuedc: {
    officialUrl: 'http://www.nuedcchina.com/',
    majors: ['物联网'],
    teamMode: 'team',
    teamSizeNote: '3 名学生固定组队（四天三夜实战）',
    teamRoleAdvice: '全国 84 项目录电子设计传统赛事。常见 3 人分工：硬件电路焊接与电源传感 ×1 + 单片机/嵌入式控制代码 ×1 + 机器视觉/信号算法与测试报告 ×1。',
    registrationMode: 'school_select',
    registrationSteps: '1. 提前加入学院物联网综合应用实验室跟随指导老师开展硬件与电赛集训\n2. 经学院选拔组队由学校统一在电赛系统报名\n3. 8 月开赛后四天三夜完成实物制作、封箱送检与省赛区现场测试',
    beginnerFriendly: false,
    skillTags: ['电子系统设计', '传感器与控制', '单片机/嵌入式', '机器视觉'],
  },
  'smart-car': {
    officialUrl: 'https://smartcar.cdstm.cn/',
    majors: ['物联网', '数据科学'],
    teamMode: 'team',
    teamSizeNote: '每队 3–5 名学生（依竞速组或创意AI组规定）',
    teamRoleAdvice: '全国 84 项目录工程实践赛事。物联网同学负责电机驱动、传感器滤波与嵌入式控制，数据科学同学可重点发力「百度智慧交通 / 讯飞智能视觉」等深度学习模型部署组别。',
    registrationMode: 'school_select',
    registrationSteps: '1. 依托学院实验室组建车队并确定竞速组或智能视觉创意组别\n2. 完成车模机械调校、嵌入式控制与边缘 AI 模型推理优化\n3. 暑期代表学校赴华东/对应分赛区现场跑车竞技',
    beginnerFriendly: false,
    skillTags: ['智能车控制', '边缘视觉部署', '传感器融合', '嵌入式C'],
  },
  'h3c-cup': {
    officialUrl: 'https://www.h3c.com/',
    majors: ['物联网', '软件工程', '区块链'],
    teamMode: 'individual',
    teamSizeNote: '初赛个人机考 · 决赛实操竞技',
    teamRoleAdvice: '计算机竞赛指数收录赛事，主考网络路由交换、云计算虚拟化、无线物联网与安全基础设施，扎实学好《计算机网络》与模拟器实验即可个人冲奖。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 关注秋季新华三人才研学中心发布的「新华三杯」全国大赛通知\n2. 完成学生报名并在 H3C Cloud Lab 模拟器演练网络与云网配置\n3. 参加线上省赛机考选拔晋级全国总决赛',
    beginnerFriendly: true,
    skillTags: ['网络工程', '云计算与SDN', '物联网组网'],
  },
  'cic-3s-iot': {
    officialUrl: 'http://www.china-cic.cn/',
    majors: ['物联网', '数据科学'],
    tierBadge: '一级学会赛事',
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 2–4 人）',
    teamRoleAdvice: '中国通信学会主办，非常适合结合江西服装学院特色做「RFID 智慧服装仓储物联网 + 云端库存数据分析看板」软硬结合项目。',
    registrationMode: 'direct',
    registrationSteps: '1. 关注中国通信学会发布的年度「3S杯」物联网三创大赛通知\n2. 组队围绕智慧服务系统完成物联网感知终端与云应用原型\n3. 提交项目设计说明书与演示视频参加评审',
    beginnerFriendly: true,
    skillTags: ['智慧物联网 3S', 'RFID/传感应用', '端云数据平台'],
  },

  // === 数字媒体交叉 & 江西省官方省赛 ===
  'ncda-media': {
    officialUrl: 'http://mitai.caai.cn/',
    majors: ['软件工程', '数据科学', '物联网'],
    teamMode: 'team',
    teamSizeNote: '每队 1–5 名学生 + 1–2 名指导教师',
    teamRoleAdvice: '全国 84 项目录赛事，适合跨专业组队：大数据学院同学负责数据可视化交互系统、小程序开发或3D智能传感交互 + 服装/艺术学院同学负责视觉审美与数字内容。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 关注大赛官网年度命题与自主命题大类（信息可视化、智能交互、移动应用、AIGC等）\n2. 跨专业组队完成可交互程序包、设计报告与高清演示视频\n3. 经校内审核提交参加秋季省赛与全国现场总决赛答辩',
    beginnerFriendly: true,
    skillTags: ['数据可视化叙事', '交互程序开发', 'AIGC与跨界设计'],
  },
  'jx-sci-tech': {
    officialUrl: 'http://jyt.jiangxi.gov.cn/',
    majors: ALL_MAJORS,
    tierBadge: '江西省官方赛',
    teamMode: 'flexible',
    teamSizeNote: '按省教育厅当年各赛项规程（个人或 2–3 人校队）',
    teamRoleAdvice: '江西省教育厅主办的本省高校直属官方赛，涵盖程序设计、区块链技术应用（FISCO BCOS）、软件测试、物联网、电子专题等，省内院校同台竞争。',
    registrationMode: 'school_select',
    registrationSteps: '1. 密切留意大数据学院转发的江西省教育厅年度大学生科技创新竞赛各赛项红头文件\n2. 对照本专业赛项（软件测试、区块链应用运维、物联网、程序设计等）报名参加院内集训选拔\n3. 由学院指派指导老师统一带队报名参加江西省现场赛或线上赛',
    beginnerFriendly: true,
    skillTags: ['江西省厅级赛', '区块链运维', '软件测试', '物联网与编程'],
  },

  // === 原有赛事补充准确专业映射 ===
  matihorse: {
    officialUrl: 'https://www.matiji.net/exam/contest/topic2027?id=126',
    majors: ALL_MAJORS,
    teamMode: 'individual',
    teamSizeNote: '个人在线机考 · 可选报多场初赛',
    teamRoleAdvice: '个人参赛无需组队，四个专业同学均可用来检验算法编程功底，初赛有三场时间窗口可灵活选择。',
    registrationMode: 'direct',
    registrationSteps: '1. 打开码蹄集赛事专题页注册并完成本科院校学生认证\n2. 选择「本科院校赛道」对应场次，在比赛当日 13:00 前完成报名缴费\n3. 按所报场次在当日 14:00–17:00 准时参加线上机考',
    beginnerFriendly: true,
    skillTags: ['C/C++ 或 Python', '算法解题', '在线判题 OJ'],
  },
  'baidu-star': {
    officialUrl: 'https://star.baidu.com/',
    majors: ['软件工程', '数据科学'],
    teamMode: 'individual',
    teamSizeNote: '个人算法机考',
    teamRoleAdvice: '个人独立参赛，偏重算法与数据结构硬实力，适合有一定刷题基础的同学。',
    registrationMode: 'direct',
    registrationSteps: '1. 关注百度之星官网年度开赛公告并注册参赛账号\n2. 选择高校学生组别完成实名登记报名\n3. 按选拔赛场次在线提交代码完成评测',
    beginnerFriendly: false,
    skillTags: ['算法设计', '数据结构', 'C++/Python'],
  },
  'career-planning': {
    officialUrl: 'https://zgs.chsi.com.cn/',
    majors: ALL_MAJORS,
    teamMode: 'individual',
    teamSizeNote: '个人参赛（成长赛道／就业赛道）',
    teamRoleAdvice: '四个专业学生均可申报：低年级主看「成长赛道」（结合专业竞赛与实训做生涯发展报告），高年级主看「就业赛道」（突出「3+1」企业项目与求职实战）。',
    registrationMode: 'school_select',
    registrationSteps: '1. 登录全国大学生职业规划大赛官网（学信网账号直通）选择对应赛道报名\n2. 按要求上传生涯发展报告或求职简历等支撑材料\n3. 配合学校就业处及学院院赛排期参加校内选拔评审',
    beginnerFriendly: true,
    skillTags: ['职业规划', '项目复盘', '演讲答辩'],
  },
  'challenge-academic': {
    officialUrl: 'https://www.tiaozhanbei.net/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '团队申报 · 院赛限额择优推荐',
    teamRoleAdvice: '四个专业均可组队申报「科技发明制作类」（AI系统、智能物联网终端、区块链可信溯源平台等）或「自然科学论文类」，尽早联系学院指导老师立项。',
    registrationMode: 'school_select',
    registrationSteps: '1. 先看江服校团委正式发文要求，确定走「科技发明制作」还是「自然科学论文／哲学社科调查」类别\n2. 联系大数据学院指导教师打磨完整作品稿与申报书\n3. 在学院截点前按要求汇总报送院赛，经院赛、校赛选拔后推荐省赛',
    beginnerFriendly: false,
    skillTags: ['科研论文', '科技发明原型', '社会调研', '路演答辩'],
  },
  'challenge-business': {
    officialUrl: 'https://www.tiaozhanbei.net/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '团队参赛（跨专业互补更佳）',
    teamRoleAdvice: '四个专业均可输出核心技术原型（软件系统/大数据平台/物联网硬件/区块链存证），跨院联合商科与服装设计同学负责商业模式、视觉与路演答辩。',
    registrationMode: 'school_select',
    registrationSteps: '1. 提前打磨项目原型与商业计划书（BP），积累实际应用场景或试用反馈\n2. 关注校团委「小挑」校内选拔通知，按学院汇总渠道提交材料\n3. 通过院级与校级路演遴选后晋级省赛',
    beginnerFriendly: true,
    skillTags: ['商业计划书', '产品原型', '跨学科协作', '路演答辩'],
  },
  'internet-innovation': {
    officialUrl: 'https://cy.ncss.cn/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '团队参赛（常见 3–8 人跨专业组队）',
    teamRoleAdvice: '全国 84 项目录综合双创赛事，四个专业均可将软件系统、大数据、智能物联网或区块链溯源融合纺织服装产业升级申报高教主赛道或青年红色筑梦之旅赛道。',
    registrationMode: 'school_select',
    registrationSteps: '1. 在全国大学生创业服务网（大赛官网）完成项目团队注册登记\n2. 关注江服创新创业学院与本院的项目培育、院赛提交节点\n3. 提交商业计划书、演示视频与支撑附件，参加校赛排位选拔',
    beginnerFriendly: true,
    skillTags: ['创新创业', '数智服装产业', '原型演示', '路演答辩'],
  },
  '4c': {
    officialUrl: 'https://jsjds.blcu.edu.cn/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '团队作品赛（通常每队 1–3 名学生，1–2 名指导教师）',
    teamRoleAdvice: '四个专业均有对应小类：软件工程看「软件应用与开发」，数科看「大数据应用／信息可视化／AI应用」，物联网看「物联网应用」，区块链看「区块链应用与开发」子方向。',
    registrationMode: 'school_select',
    registrationSteps: '1. 查阅大赛官网当年 11 大类指南，锁定与本专业对口的小类与主题\n2. 提前完成可运行的完整作品、部署说明与演示录屏\n3. 按江服校内选拔及江西赛区通知由学校审核推荐上报',
    beginnerFriendly: true,
    skillTags: ['软件应用', '大数据可视化', '物联网应用', '区块链DApp'],
  },
  'ciscn-practice': {
    officialUrl: 'http://www.ciscn.cn/',
    majors: ['区块链', '软件工程', '物联网'],
    teamMode: 'team',
    teamSizeNote: '不超过 4 名同校学生 + 1 名指导教师（公益免报名费）',
    teamRoleAdvice: '侧重夺旗解题与漏洞修复，建议 3–4 人按 CTF 技能互补：Web 渗透与代码审计 ×1–2 + 密码学（契合区块链专业）/逆向分析 ×1 + Linux 运维加固与 WriteUp 撰写 ×1。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 12 月 13 日 24:00 前全体队员及指导老师在 ciscn.cn 完成注册并组队（组队截止后人员与排序不可更改）\n2. 联系本校赛事管理员在系统后台审核通过战队资格\n3. 关注赛前环境测试通知，12 月 27 日参加线上初赛并在赛后规定窗口内准时上传解题报告（WriteUp）',
    beginnerFriendly: false,
    skillTags: ['CTF夺旗', 'AWDP攻防加固', '密码与Web安全'],
  },
  'ciscn-works': {
    officialUrl: 'http://www.ciscn.cn/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '本专科生不超过 4 人 + 1 名指导教师（自由赛不含研究生，免报名费）',
    teamRoleAdvice: '四个专业均可组队申报系统作品，建议分工：核心安全机制研发（如区块链联盟链存证/合约检测、数据隐私脱敏、物联网异常检测）1–2 人 + 前后端可视化系统 1 人 + 测试报告与答辩 PPT 1 人。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 寒假至春季选定切入方向（区块链可监管溯源、数据防泄漏、物联网终端安全或 AI 安全）完成系统原型研发\n2. 每年 5 月下旬至 6 月底在 ciscn.cn 注册报名（选自由作品赛或命题挑战赛）并经校管理员审核\n3. 上传完整设计报告、系统源码与演示录屏，冲击 7 月初评与 8 月全国总决赛现场答辩',
    beginnerFriendly: true,
    skillTags: ['区块链存证与合约安全', '数据隐私保护', '物联网安全', '安全系统开发'],
  },
  'aic-sim': {
    officialUrl: 'https://www.aicomp.cn/notice/6177.html',
    majors: ['数据科学', '物联网', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '同校同组别 1–3 人 · 最多 2 名指导教师',
    teamRoleAdvice: '可单人或 2–3 人组队：建议感知决策算法调试 1–2 人 + 仿真平台联调与技术说明文档 1 人。',
    registrationMode: 'direct',
    registrationSteps: '1. 打开 AIC 官网专项通知页查阅赛题环境与报名入口\n2. 按同校同组别组建 1–3 人队伍并完成选手实名信息提交\n3. 接入统一仿真评测平台调试代码，按初赛窗口提交可复现材料',
    beginnerFriendly: false,
    skillTags: ['自动驾驶仿真', '感知与决策算法', 'Python'],
  },
  aic: {
    officialUrl: 'https://www.aicomp.cn/',
    majors: ['数据科学', '软件工程', '物联网'],
    teamMode: 'flexible',
    teamSizeNote: '个人或同校组队（人数上限按各赛题规定）',
    teamRoleAdvice: '算法打榜题适合数据科学同学 1–2 人调优模型；创新与专项应用题适合软件工程与物联网同学 2–3 人协作落地。',
    registrationMode: 'direct',
    registrationSteps: '1. 关注 AIC 官网新届各赛道及分赛题独立通知\n2. 选定具体赛题在对应报名通道组队登记\n3. 按该赛题规定的截止时间提交模型结果、代码或作品方案',
    beginnerFriendly: true,
    skillTags: ['机器学习', '深度学习', '模型调优'],
  },
  ec3: {
    officialUrl: 'https://www.3chuang.net/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 3–5 名学生，可跨学院组队）',
    teamRoleAdvice: '适合用大数据选品分析、区块链跨境电商防伪溯源或软件平台赋能传统电商，与商学院/服装学院同学可跨院组队。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 在三创赛官网由队长注册团队并绑定本校（注意须在官网团队注册截止前完成）\n2. 关注江服归口学院（商学院）发布的校内备案与校赛选拔通知\n3. 提交策划书或实战数据系统报告参加校赛答辩',
    beginnerFriendly: true,
    skillTags: ['电商数据分析', '区块链防伪溯源', '跨专业组队'],
  },
  'mcm-icm': {
    officialUrl: 'https://www.comap.com/contests/mcm-icm',
    majors: ['数据科学', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '同校最多 3 名本科生 + 1 名指导教师',
    teamRoleAdvice: '常见 3 人分工：建模手（数学模型设计与推导） + 编程手（Python/MATLAB 数据处理与作图） + 写作手（LaTeX 英文论文撰写与润色）。',
    registrationMode: 'direct',
    registrationSteps: '1. 提前组好三人队伍并确认指导教师，核实学校当届是否有集中报名说明\n2. 在 COMAP 官网北京时间截止前完成队伍注册与报名费缴纳\n3. 开赛后四天内完成选题（数据科学推荐优先看 C 题）、建模求解并提交英文 PDF 论文',
    beginnerFriendly: false,
    skillTags: ['数学建模', 'Python/MATLAB', '英文论文写作', 'LaTeX'],
  },
  cumcm: {
    officialUrl: 'https://www.mcm.edu.cn/',
    majors: ['数据科学', '软件工程', '物联网'],
    teamMode: 'team',
    teamSizeNote: '3 名同校学生组队 + 指导教师',
    teamRoleAdvice: '标准三人分工：建模分析 ×1 + 编程求解与可视化 ×1 + 中文科技论文写作排版 ×1，建议暑假前组好队一起做 2–3 套模拟真题。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 关注每年秋季开学前后的国赛官网与大数据学院组队集训/报名通知\n2. 三人组队通过全国大学生数学建模竞赛管理系统完成校内报名确认\n3. 9 月正赛三天三夜封闭协作完成建模求解与论文提交',
    beginnerFriendly: true,
    skillTags: ['数学建模', '数据分析', '算法求解', '论文排版'],
  },
  'cp-market': {
    officialUrl: 'https://www.china-sic.net/',
    majors: ['数据科学'],
    teamMode: 'team',
    teamSizeNote: '先个人网考知识赛，通过后 3–5 人组队实践赛',
    teamRoleAdvice: '江服大数据学院往届有国奖基础。过网考后建议 4–5 人组队：抽样与统计建模 1–2 人 + 问卷/实地访谈调研 1–2 人 + 报告可视化与答辩 PPT 1 人。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 每年秋季先核对江服院校参赛代码，在官网报名个人理论知识网考\n2. 知识赛合格后，与同校合格同学组建 3–5 人团队进入实践赛\n3. 完成实地/问卷调研与统计建模报告，参加江服校赛选拔冲击省赛与国赛',
    beginnerFriendly: true,
    skillTags: ['问卷调研', '统计分析', '数据可视化', '调研报告'],
  },
  'stat-model': {
    officialUrl: 'https://tjjmds.ai-learning.net/',
    majors: ['数据科学'],
    teamMode: 'team',
    teamSizeNote: '每队 3 名学生（不可跨校）',
    teamRoleAdvice: '建议 3 人搭配：统计/计量模型构建 1 人 + 数据清洗与图表制作 1 人 + 实证论文撰写与汇报展示 1 人。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 围绕当届年度主题确定选题并搜集真实公开统计数据\n2. 在全国大学生统计建模大赛平台注册三人队伍并等待院校审核\n3. 在提交截止前上传完整统计建模论文、查重材料与可复现数据代码',
    beginnerFriendly: true,
    skillTags: ['统计建模', '实证分析', 'Python/R', '论文写作'],
  },
  gplt: {
    officialUrl: 'https://gplt.patest.cn/',
    majors: ['软件工程', '数据科学', '物联网', '区块链'],
    teamMode: 'team',
    teamSizeNote: '10 人校队集体参赛（队员独立机考积分）',
    teamRoleAdvice: '虽然按 10 人校队计总分，但考场上每人独立刷题；四个专业编程基础好的同学均可关注学院校队选拔赛通知争取入队。',
    registrationMode: 'school_select',
    registrationSteps: '1. 日常在团体程序设计天梯赛练习集或 PTA 平台刷基础题与进阶题\n2. 关注春季学期初大数据学院发布的江服校队选拔或统一组队通知\n3. 入选校队后由学校教练统一在官网注册参赛',
    beginnerFriendly: true,
    skillTags: ['C++/Python/Java', '数据结构', '算法机考'],
  },
  'c4-bigdata': {
    officialUrl: 'https://www.c4best.cn/',
    majors: ['数据科学', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '团队打榜赛（通常 1–3 人实名组队）',
    teamRoleAdvice: '建议 2–3 人组队：特征工程与数据探索 ×1 + 机器学习/深度学习模型训练与融合 ×1 + 代码规范整理与复现文档 ×1。',
    registrationMode: 'direct',
    registrationSteps: '1. 关注 C4 官网及当年承办评测平台发布的赛题公告\n2. 队员全部完成平台学生实名认证并组建队伍下载数据集\n3. 线上多阶段提交预测结果打榜，入围后提交完整可复现源码参加代码审核',
    beginnerFriendly: false,
    skillTags: ['特征工程', '数据挖掘打榜', '机器学习', '代码复现'],
  },
  'c4-mobile': {
    officialUrl: 'https://www.appcontest.net/home/',
    majors: ['软件工程', '物联网'],
    teamMode: 'team',
    teamSizeNote: '启明赛道最多 2 人 · 启迪／启航赛道最多 3 人',
    teamRoleAdvice: '无苹果开发经验可先冲「启明赛道」（1 人交互原型设计 + 1 人创意方案）；有开发能力选「启迪赛道」（Swift 开发 + UI 设计 + 视频演示）。',
    registrationMode: 'direct',
    registrationSteps: '1. 访问移动应用创新赛官网确认当届启明/启迪/启航赛道细则\n2. 组队在线注册并在初赛截止前提交应用创意说明或原型设计文档\n3. 晋级后补充完整演示视频、可运行工程源码参加复赛与决赛评审',
    beginnerFriendly: true,
    skillTags: ['移动应用设计', 'iOS/Swift 或原型', '交互体验'],
  },
  'c4-network': {
    officialUrl: 'https://net.c4best.cn/',
    majors: ['物联网', '区块链', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '作品队通常 2–6 名学生 + 1–2 名指导教师',
    teamRoleAdvice: '网络与分布式系统强相关赛道，物联网（工业物联网络）、区块链（去中心化/可信算力网络）与软件工程同学均可联合组队。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 查阅 C4 网络技术挑战赛官网公布的创新系列或专项攻关赛项\n2. 在网技赛平台完成队伍注册与指导老师确认\n3. 通过资格考核或初审后提交系统作品与技术方案',
    beginnerFriendly: false,
    skillTags: ['计算机网络', '物联网/分布式网', '系统实现'],
  },
  'c4-ai': {
    officialUrl: 'https://developer.huawei.com/home/C4-AI',
    majors: ['数据科学', '软件工程', '物联网'],
    teamMode: 'flexible',
    teamSizeNote: '个人或 2–3 人组队 + 1 名指导教师',
    teamRoleAdvice: '2026 年设鸿蒙端侧智能（契合物联网/软工）与昇腾模型/Agent（契合数科/软工）方向，注意每年核对新届指定技术底座。',
    registrationMode: 'direct',
    registrationSteps: '1. 查看 C4 人工智能创意赛当届指定赛道（如鸿蒙端侧智能、昇腾模型/Agent等）\n2. 在赛事指定开发者平台注册组队并绑定指导教师\n3. 按赛题要求提交技术方案、可运行源码与演示视频',
    beginnerFriendly: false,
    skillTags: ['AI 创意应用', '鸿蒙端侧/Agent', '模型优化'],
  },
  'huawei-ict': {
    officialUrl: 'https://e.huawei.com/cn/talent/ict-academy/',
    majors: ['物联网', '软件工程', '数据科学'],
    teamMode: 'team',
    teamSizeNote: '中国赛多数赛道为 3 名同校学生 + 1 名指导教师',
    teamRoleAdvice: '实践赛（网络/云/基础软件）适合物联网与软工同学；编程赛（仓颉语言）适合软工同学；创新赛与昇腾 AI 算子开发适合数科与软工同学。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 登录华为人才在线 ICT 大赛专区查看中国赛各赛道赛程\n2. 核对江西赛区报名窗口及本校指导老师组织情况，完成 3 人组队登记\n3. 参加省资格赛/省赛选拔冲击中国总决赛',
    beginnerFriendly: false,
    skillTags: ['云计算/网络', '昇腾 AI', '仓颉编程', '物联网云协同'],
  },
  icpc: {
    officialUrl: 'https://icpc.global/regionals',
    majors: ['软件工程', '数据科学'],
    teamMode: 'team',
    teamSizeNote: '3 名同校队员共用 1 台电脑限时解题',
    teamRoleAdvice: '三人需高度默契配合（数论/图论、动态规划/数据结构、思维构造分工），需长期算法训练并经校队选拔参赛。',
    registrationMode: 'school_select',
    registrationSteps: '1. 长期坚持算法刷题训练，参加学院/学校组织的程序设计选拔赛\n2. 由学校教练在 ICPC 官网及亚洲区域赛各站点统一注册报名\n3. 代表学校参加网络预选赛与区域赛现场赛',
    beginnerFriendly: false,
    skillTags: ['高阶算法', 'C++', '三人同机协作'],
  },
  'china-software-cup': {
    officialUrl: 'https://www.cnsoftbei.com/',
    majors: ['软件工程', '数据科学', '区块链'],
    teamMode: 'team',
    teamSizeNote: '每队 1–3 名学生 + 1 名指导教师',
    teamRoleAdvice: '以企业命题为主，涵盖工业软件、数据治理、AI 系统与区块链应用等方向。建议 3 人工程队：后端/算法 ×1 + 前端交互 ×1 + 测试与文档演示 ×1。',
    registrationMode: 'direct',
    registrationSteps: '1. 在中国软件杯官网浏览当届 A/B 组企业赛题，挑选契合专业方向的题目\n2. 在线注册团队并下载赛题详细技术指标与测试数据集\n3. 在初赛截点前提交可运行软件系统、技术文档与演示录屏',
    beginnerFriendly: false,
    skillTags: ['企业命题软件开发', '全栈工程', 'AI/数据平台'],
  },
  'services-outsourcing': {
    officialUrl: 'https://www.fwwb.org.cn/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '通常 3–5 名学生组队 + 1–2 名指导教师',
    teamRoleAdvice: '企业命题涵盖软件研发、数据分析、物联网系统与区块链应用等方向，推荐「2–3人工程研发 + 1–2人商业与需求文档」组合。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 关注服创大赛官网发布的企业命题类或创业实践类赛题\n2. 组队在官网注册报名，并留意江服归口部门审核要求\n3. 按区域赛截点提交完整工程包、设计文档与演示视频',
    beginnerFriendly: true,
    skillTags: ['企业应用开发', '软件/数据/物联/链上方案', '商业文档'],
  },
  raicom: {
    officialUrl: 'https://www.raicom.com.cn/',
    majors: ['物联网', '数据科学', '软件工程'],
    teamMode: 'flexible',
    teamSizeNote: '按子赛项个人或团队参赛（江服已有获奖经验）',
    teamRoleAdvice: '物联网同学可关注智能机器人与传感器控制赛道；数据科学与软工同学优先看「智海人工智能算法调优」或编程技能等纯软赛道。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 查阅睿抗官网当届编程技能、智能硬件或人工智能开发者分赛道规程\n2. 结合大数据学院往届参赛经验，联系学院指导老师确认江西赛区统一报名安排\n3. 在指定算力平台或赛场完成任务评测',
    beginnerFriendly: true,
    skillTags: ['AI 算法调优', '智能硬件/机器人', '计算机视觉'],
  },
  'chinese-robot-ai': {
    officialUrl: 'https://www.caairobot.com/',
    majors: ['物联网', '数据科学', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '通常 1–3 名学生 + 1–2 名指导教师',
    teamRoleAdvice: '物联网同学适合智能硬件与机器人竞技赛道；数科与软工同学适合人工智能创新、智能视觉与仿真决策赛道。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 关注中国机器人及人工智能大赛官网及江西省赛通知\n2. 选择匹配实验室条件或纯软仿真的本科赛道\n3. 按校选或省赛要求完成系统报名与作品评审',
    beginnerFriendly: false,
    skillTags: ['人工智能应用', '机器人/物联网控制', '视觉与仿真'],
  },
  ican: {
    officialUrl: 'https://www.g-ican.com/',
    majors: ['物联网', '软件工程', '数据科学'],
    teamMode: 'team',
    teamSizeNote: '团队参赛（常见 2–5 名学生）',
    teamRoleAdvice: '全国 84 项目录创新赛事，适合物联网工程同学做智能穿戴/智能硬件原型，搭配软工与数科同学开发 App 及云端智能分析。',
    registrationMode: 'direct',
    registrationSteps: '1. 在 iCAN 大赛官网查看创新赛道或 AI 挑战赛分赛区日程\n2. 组队在线报名并准备可演示的智能硬件或软件创新作品\n3. 参加江西赛区选拔路演冲击全国总决赛',
    beginnerFriendly: true,
    skillTags: ['智能硬件/可穿戴', 'AI+物联网产品', '路演展示'],
  },
  'business-agent': {
    officialUrl: 'https://www.ccpitcsc.org/',
    majors: ['数据科学', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '团队参赛（通常 3–5 人）',
    teamRoleAdvice: '适合数据科学与软件工程同学联合商学院同学：1–2 人搭建数据智能体与分析流程 + 2 人撰写企业业务诊断方案。',
    registrationMode: 'school_select',
    registrationSteps: '1. 关注全国高校商业精英挑战赛数据智能体赛道及江服商学院校赛通知\n2. 通过知识赛后组队围绕真实企业业务问题构建智能体应用方案\n3. 经校内审核推荐参加全国预选赛与总决赛',
    beginnerFriendly: true,
    skillTags: ['数据智能体', '业务数据分析', '跨院协作'],
  },
  engineering: {
    officialUrl: 'https://www.gcxl.edu.cn/',
    majors: ['物联网', '数据科学', '软件工程'],
    teamMode: 'team',
    teamSizeNote: '多为 3–4 人跨工科团队',
    teamRoleAdvice: '物联网同学重点关注智能传感、物流机器人控制模块；数据科学与软工同学关注企业运营数字仿真与「智能+」赛道。',
    registrationMode: 'school_select',
    registrationSteps: '1. 核对教育部工训赛每届赛项设置（重点看智能工程与数字仿真方向）\n2. 关注校内跨专业组队与院系选拔安排\n3. 经校赛、江西省赛逐级晋级',
    beginnerFriendly: false,
    skillTags: ['智能+工程', '物联网电控', '数字仿真'],
  },
  'system-capability': {
    officialUrl: 'https://www.csc-he.cn/',
    majors: ['软件工程', '数据科学', '物联网'],
    teamMode: 'flexible',
    teamSizeNote: '按分赛项 1–4 人（数据库／OS／编译／CPU设计）',
    teamRoleAdvice: '计算机底层硬核大赛：软工看操作系统与编译系统设计，数据科学看数据库管理系统设计，物联网看嵌入式操作系统移植赛道。',
    registrationMode: 'direct',
    registrationSteps: '1. 访问计算机系统能力大赛官网查看各独立赛道章程\n2. 核对本科院校参赛分组资格并在对应分赛平台报名\n3. 按阶段提交系统源码通过自动化功能与性能评测',
    beginnerFriendly: false,
    skillTags: ['操作系统/编译', '数据库内核', 'C/C++/Rust'],
  },
  'iot-design': {
    officialUrl: 'https://iot.sjtu.edu.cn/',
    majors: ['物联网', '软件工程', '数据科学'],
    teamMode: 'team',
    teamSizeNote: '每队不超过 4 名学生 + 1–2 名指导教师',
    teamRoleAdvice: '物联网工程专业最具标志性的全国 84 项目录顶赛！建议物联网硬件传感/通信 2 人 + 软工/数科云端平台、边缘AI与可视化 1–2 人组队。',
    registrationMode: 'direct',
    registrationSteps: '1. 在全国大学生物联网设计竞赛官网注册团队并选定企业技术命题（如华为、阿里、百度、TI等）或自由命题\n2. 在初赛截点前在线提交系统设计方案、演示视频与原型说明\n3. 入围华东/对应分赛区决赛后进行现场实物系统演示答辩',
    beginnerFriendly: false,
    skillTags: ['物联网端云协同', '传感器与嵌入式', '边缘 AI'],
  },
  'isc-ident': {
    officialUrl: 'https://www.isclab.org.cn/category/iscc/',
    majors: ['区块链', '软件工程', '数据科学'],
    teamMode: 'flexible',
    teamSizeNote: '个人挑战赛／团队对抗赛分设',
    teamRoleAdvice: '区块链工程（密码安全、智能合约审计）与数据科学（数据安全脱敏）同学绝佳线上赛项，支持个人报名参赛。',
    registrationMode: 'direct',
    registrationSteps: '1. 关注 ISCC 官网每年春季发布的竞赛赛历与赛道说明\n2. 选择个人挑战赛或数据安全/智能安全子赛项在线注册报名\n3. 在线上赛开放窗口内解题提交 Flag 获取积分排名',
    beginnerFriendly: true,
    skillTags: ['密码与合约安全', '数据安全', 'CTF 线上解题'],
  },
  'brics-ai': {
    officialUrl: 'https://www.bricsfuture.org.cn/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '团队作品／实操赛（含区块链、物联网、大数据、AI子赛项）',
    teamRoleAdvice: '金砖大赛下设极其丰富的数字技能子赛项（往届含区块链应用开发与运维、工业物联网、人工智能融合应用、大数据等），关注校内归口通知选报对应子赛项。',
    registrationMode: 'school_audit',
    registrationSteps: '1. 留意金砖大赛官网年度赛项总表及校内归口学院通知\n2. 挑选人工智能、区块链、物联网或软件开发对口子赛项由指导教师组织报名\n3. 参加区域选拔赛与国内总决赛答辩',
    beginnerFriendly: true,
    skillTags: ['AI融合应用', '区块链/物联网技能', '原型答辩'],
  },
  'cross-strait': {
    officialUrl: 'https://fzs.newoe.cn/',
    majors: ALL_MAJORS,
    teamMode: 'team',
    teamSizeNote: '团队作品赛（通常 1–4 名学生）',
    teamRoleAdvice: '普通高校计算机竞赛指数收录赛事，重实用性与现场可演示度，四个专业均可把成熟的软件、物联网硬件、大数据平台或区块链溯源系统打磨参赛。',
    registrationMode: 'school_select',
    registrationSteps: '1. 关注江西省计算机学会或省赛区承办高校发布的年度参赛通知\n2. 准备完整软硬件作品说明、创新点总结与演示视频\n3. 经江西赛区评选优胜后晋级总决赛现场展示答辩',
    beginnerFriendly: false,
    skillTags: ['实用创新作品', '软硬一体/系统开发', '现场答辩'],
  },
};

function inferMajorsFromCategory(category: string): JiftMajor[] {
  if (category === '数据分析与统计') return ['数据科学'];
  if (category === '物联网与工程') return ['物联网'];
  if (category === '区块链与数字信任') return ['区块链', '软件工程'];
  if (category === '网络与数据安全') return ['区块链', '软件工程'];
  if (category === 'AI与机器学习') return ['数据科学', '软件工程'];
  if (category === '软件与系统' || category === '算法与程序设计') return ['软件工程', '数据科学'];
  return [...jiftMajors];
}

function inferFallbackPreset(record: LedgerRecord): GuidePreset {
  const isIndividual = /个人机考|个人算法|个人实操|各自答题/.test(record.deliverable);
  const teamMode: TeamMode = isIndividual ? 'individual' : 'team';
  const registrationMode: RegistrationMode =
    record.basis === '江服校内正式通知'
      ? 'school_select'
      : record.basis === '本届公开赛程'
        ? 'school_audit'
        : 'pending';
  return {
    majors: inferMajorsFromCategory(record.category),
    teamMode,
    teamSizeNote: isIndividual ? '个人独立参赛' : '团队组队参赛（人数按当届规程）',
    teamRoleAdvice: isIndividual
      ? '个人独立备赛即可，重点吃透往届真题与评分要求。'
      : '建议 2–4 人按「核心算法/合约/硬件 + 系统开发 + 文档与答辩展示」互补分工。',
    registrationMode,
    registrationSteps: '1. 查阅大赛官方通知或学院转发文件确认参赛资格\n2. 按要求准备个人或团队报名材料及指导教师信息\n3. 在截止节点前完成系统提交并留意校内审核说明',
    beginnerFriendly: false,
    skillTags: [record.category],
  };
}

export function expectationFor(
  basis: string,
  researchStage: 'deep' | 'collected',
): { tone: ResolvedGuide['expectationTone']; note: string } {
  if (basis === '江服校内正式通知') {
    return {
      tone: 'school',
      note: '已核对江服校内正式通知：通常涉及院赛限额或学院汇总报送，请严格按院系截点提交材料。',
    };
  }
  if (basis === '本届公开赛程') {
    return {
      tone: 'official',
      note: '已核对本届全国组委会公开赛程：可由下方入口直达官方渠道；校内群通知不会自动同步到本平台，若需院校审核请同步留意学院通知。',
    };
  }
  if (researchStage === 'collected') {
    return {
      tone: 'reference',
      note: '首轮广度收录赛项（待逐项深化考证）：已核实官方主办入口与专业契合度，最新届次具体报名窗口与江服校内细则将在下一轮深度调研中补齐。',
    };
  }
  return {
    tone: 'reference',
    note: '本届官方细则暂未发布：当前时间窗口与组队要求基于往届公开规程整理，供提前备赛规划，正式报名请以新届通知为准。',
  };
}

export function resolveGuide(record: LedgerRecord): ResolvedGuide {
  const preset = presets[record.id] ?? inferFallbackPreset(record);
  const teamMode = record.teamMode ?? preset.teamMode;
  const registrationMode = record.registrationMode ?? preset.registrationMode;
  const majors = record.majors?.length ? record.majors : preset.majors;
  const computerIndex = computerIndexIds.has(record.id);
  const researchStage: 'deep' | 'collected' =
    Boolean(competitionResearch[canonicalCompetitionKey(record)]) ||
    deepResearchedIds.has(record.id) ||
    record.revision > 0
      ? 'deep'
      : 'collected';

  const tierBadge = preset.tierBadge || (computerIndex ? '计算机竞赛指数' : '');
  const rawOfficial =
    publicUrl(record.officialUrl ?? '') ||
    publicUrl(preset.officialUrl ?? '') ||
    publicUrl(record.source) ||
    publicUrl(record.scheduleSource);
  const noticeUrl = publicUrl(record.scheduleSource) || publicUrl(record.source);
  const stepsText = (record.registrationSteps?.trim() || preset.registrationSteps).trim();
  const registrationSteps = stepsText
    .split(/\r?\n/)
    .map(line => line.trim().replace(/^\d+[.、)\s]+/, ''))
    .filter(Boolean);
  const expectation = expectationFor(record.basis, researchStage);

  return {
    officialUrl: rawOfficial,
    officialLabel: record.officialUrl || preset.officialUrl ? '前往大赛官网／报名入口' : '查看官方赛事通知入口',
    noticeUrl: noticeUrl && noticeUrl !== rawOfficial ? noticeUrl : '',
    majors,
    computerIndex,
    tierBadge,
    researchStage,
    teamMode,
    teamModeLabel: teamModeLabels[teamMode],
    teamSizeNote: record.teamSizeNote?.trim() || preset.teamSizeNote,
    teamRoleAdvice: record.teamRoleAdvice?.trim() || preset.teamRoleAdvice,
    registrationMode,
    registrationModeLabel: registrationModeLabels[registrationMode],
    registrationSteps,
    beginnerFriendly: record.beginnerFriendly ?? preset.beginnerFriendly,
    skillTags: record.skillTags?.length ? record.skillTags : preset.skillTags,
    expectationTone: expectation.tone,
    expectationNote: expectation.note,
  };
}
