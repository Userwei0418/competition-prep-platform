import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const fiscoPortal = source('FISCO BCOS 开源社区官方网站', 'https://www.fisco.com.cn/');
const webankPortal = source('微众银行金融科技高校赛事动态', 'https://www.webank.com/');

export const research: CompetitionResearch = {
  organizer:
    '深圳市地方金融管理局指导 · 深圳大学、微众银行、深圳市金融区块链发展促进会（金链盟）等联合举办',
  usualMonths: '8月底–10月报名与初赛交件 / 11月复赛评审 / 12月深圳总决赛',
  summary:
    '前身为微众银行 FinTechathon 金融科技高校技术大赛，现整合为深圳国际金融科技大赛旗下的西丽湖金融科技大学生挑战赛。赛事长期以国产开源联盟链 FISCO BCOS 为区块链应用与数字证书底座，近年进一步向「AI 智能体 + 链上钱包与可信账本」融合架构演进，工程实战要求鲜明。',
  annualCycle: [
    {
      period: '8 月下旬 – 9 月',
      stage: '年度赛道发布与海内外高校报名',
      detail: '组委会发布当届细分赛道命题与指定开源技术栈说明（如第 8 届于 2026 年 8 月底启动），海内外高校团队在线注册组队。',
    },
    {
      period: '9 月 – 10 月下旬',
      stage: '联盟链／金融智能系统研发与初赛提交',
      detail: '团队基于 FISCO BCOS 及微众开源中间件或当届指定框架完成原型开发，提交开源代码仓库、技术白皮书与功能演示视频。',
    },
    {
      period: '11 月',
      stage: '代码审查、技术复评与入围公示',
      detail: '来自高校与微众银行等机构的技术评委核查代码原创性、架构完整性与场景实用度，遴选入围总决赛的优胜团队。',
    },
    {
      period: '12 月前后',
      stage: '深圳现场总决赛答辩与链上颁证',
      detail: '入围队伍赴深圳参加总决赛路演答辩，争夺高额赛事奖金及名企校招实习通道，官方获奖证书依托 FISCO BCOS 链上签发存证。',
    },
  ],
  pastReferences: [
    {
      tag: '经典区块链赛道 · FISCO BCOS 全栈',
      title: '基于 WeBASE／WeCross／WeIdentity 的可信金融与双碳系统',
      detail:
        '历届区块链赛道明确要求以 FISCO BCOS 为底层链，结合 WeBASE 可视化中间件、分布式数字身份或隐私计算组件，针对跨境贸易融资、ESG 绿色双碳核证、供应链票据流转及政务公共服务开发高可用联盟链系统。',
    },
    {
      tag: '近年命题演进 · AI 与链上账本融合',
      title: '银行 AI 智能体与 Agent Wallet 链上自主交易探索',
      detail:
        '2025–2026 年赛事顺应金融大模型趋势升级赛道结构：如 2026 年第八届在「银行 AI 智能体」国内赛道之外首设「AI 金融参与者」国际赛道，专门考察智能体自主持有链上钱包（Agent Wallet）、权限分级控制与真实链上支付结算能力。',
    },
    {
      tag: '工程评审标准 · 开源社区规范',
      title: 'GitHub／Gitee 仓库文档完备度与密码学安全深度',
      detail:
        '作为开源社区深度支撑的企业赛事，评委高度看重可一键复现的部署脚本、规范的架构白皮书、合约单元测试以及对零知识证明、同态加密或多方安全计算等隐私保护机制的工程落地。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: 'FISCO BCOS 开源社区官网与高校赛事动态',
      description: '发布 FISCO BCOS 生态活动、西丽湖金融科技大学生挑战赛通知及历届优秀案例报道。',
      url: 'https://www.fisco.com.cn/',
    },
    {
      category: '入门指南',
      label: 'FISCO BCOS 官方技术文档（2.x／3.x）',
      description: '涵盖单机与多机构建链脚本、Solidity 智能合约开发、Java／Python SDK 调用及国密配置全套文档。',
      url: 'https://fisco-bcos-doc.readthedocs.io/zh-cn/latest/',
    },
    {
      category: '入门指南',
      label: 'WeBASE 区块链应用中间件官方文档',
      description: '提供链端节点管理、在线合约 IDE 编译部署与可视化区块浏览器的快速集成指南。',
      url: 'https://webasedoc.readthedocs.io/zh-cn/latest/',
    },
    {
      category: '开源复盘',
      label: 'GitHub · awesome-FISCO-BCOS 历届大赛优秀开源项目库',
      description: '汇总往届 FinTechathon 与西丽湖挑战赛获奖团队开源的供应链金融、隐私计算与溯源完整源码。',
      url: 'https://github.com/FISCO-BCOS/awesome-FISCO-BCOS',
    },
  ],
  sources: [fiscoPortal, webankPortal],
  tracks: {
    'fintechathon-bcos': {
      title: '西丽湖金融科技大学生挑战赛（FISCO BCOS 区块链／AI+链上金融）',
      basis: '综合历届 FISCO BCOS 区块链赛道规程及 2026 年第八届赛事动态整理，新届命题每年秋季发布。',
      format:
        '团队围绕当届发布的区块链可信金融或「AI 智能体 + 链上钱包」赛题完成系统工程研发，分线上源码与白皮书初复评、深圳线下总决赛答辩两阶段。',
      eligibility:
        '面向海内外普通高校全日制在校本专科生、硕博研究生开放，通常每队 1–4 名学生组队，官网直接报名。',
      assessment:
        '重点考核底层开源组件运用深度、代码规范度与系统可运行性、金融或产业场景真实痛点解决能力以及现场技术问辩表现。',
      majorFit:
        'FISCO BCOS 与本院区块链工程专业联盟链实训及江西省赛技术栈同源，强烈建议区块链工程（合约、链端与链上钱包协议）联合软件工程（前后端服务）与数据科学（大模型 Agent 编排）组队，开赛前务必核对当届是独立区块链赛道还是 AI+链上金融融合赛道。',
      changes: [
        change(
          '2022–2024 · 区块链常态赛道',
          '持续设置基于 FISCO BCOS 及微众区块链开源技术栈的区块链专项赛道，覆盖数字金融、ESG 双碳与大湾区公共服务场景。',
          fiscoPortal,
        ),
        change(
          '2025–2026 · 第七至第八届演进',
          '赛道向人工智能与链上金融深度融合升级；2026 年 8 月底启动的第八届分设国内「银行 AI 智能体」赛道与国际「AI 金融参与者（含 Agent Wallet 链上支付）」赛道。',
          webankPortal,
        ),
      ],
      evidence: [fiscoPortal, webankPortal],
    },
  },
};
