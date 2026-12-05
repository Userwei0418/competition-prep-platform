import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const ccfBtcPortal = source('CCF 大学生区块链技术与创新应用竞赛官网', 'https://btc.ccf.org.cn/');
const ccfOrg = source('中国计算机学会赛事动态', 'https://www.ccf.org.cn/');

export const research: CompetitionResearch = {
  organizer: '中国计算机学会（CCF）主办 · CCF 区块链专业委员会与当届中国区块链技术大会承办高校组织',
  usualMonths: '5–7月启动报名 / 9–10月提交作品与函评 / 12月全国总决赛会评',
  summary:
    '中国计算机学会（CCF）主办的高校区块链专业学术与工程竞赛，采用开放式自主命题制，不绑定特定底层链底座。赛事围绕区块链底层性能优化、智能合约安全、隐私计算协同及行业可信应用展开，分秋季专家函评与 12 月随 CCF 中国区块链技术大会同期举办的现场会评答辩。',
  annualCycle: [
    {
      period: '5 月下旬 – 7 月',
      stage: '竞赛启动与团队在线注册',
      detail: 'CCF 区块链专委会在 btc.ccf.org.cn 发布年度竞赛通知（第 5 届于 2026 年 5 月 23 日启动），各校团队自主拟定选题并在线报名。',
    },
    {
      period: '9 月 – 10 月底',
      stage: '系统交付与专家函评（初赛）',
      detail: '团队在截止日前（第 5 届报名截至 10 月 20 日、交件截至 10 月 31 日）上传系统设计报告、测试报告、演示视频与可执行源码包接受双盲或专家函评。',
    },
    {
      period: '11 月中下旬',
      stage: '决赛入围名单公示',
      detail: '组委会汇总函评意见，公示入围全国总决赛现场会评的高校队伍名单（通常在 11 月 20 日前后公布）。',
    },
    {
      period: '12 月中下旬',
      stage: '全国总决赛现场会评答辩',
      detail: '入围团队在年度 CCF 中国区块链技术大会期间进行现场原型运行演示与专家质询答辩，决出全国一、二、三等奖。',
    },
  ],
  pastReferences: [
    {
      tag: '技术创新方向 · 底层与安全',
      title: '共识协议优化、跨链互操作、合约漏洞审计与隐私保护',
      detail:
        '技术类选题侧重解决区块链平台的性能瓶颈与安全隐患，包括联盟链高并发共识改进、异构链跨链通信组件、基于静态分析或符号执行的智能合约漏洞检测工具，以及零知识证明、同态加密与链上数据安全共享结合方案。',
    },
    {
      tag: '应用创新方向 · 产业可信协同',
      title: '基于国产联盟链的数据要素存证、供应链溯源与数字金融',
      detail:
        '应用类选题不限底层技术栈（常见采用 FISCO BCOS、长安链 ChainMaker 或 Hyperledger Fabric），强调「为什么必须用区块链」的多方协作痛点验证，如供应链多级防伪溯源、知识产权司法存证、医疗或政务数据可信流通平台。',
    },
    {
      tag: '函评与会评 · 审核要点',
      title: '测试报告真实度与链端交互可验证性',
      detail:
        '函评阶段要求同步提交完整系统设计报告、性能／功能测试报告及可部署源码；若仅制作传统中心化 Web 增删改查而缺少实质性链上智能合约逻辑、区块浏览器存证核验或密码学安全设计，很难通过专委会专家初筛。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: 'CCF 大学生区块链技术与创新应用竞赛官网',
      description: '赛事唯一官方报名、设计报告模板下载、函评材料上传与入围公示平台。',
      url: 'https://btc.ccf.org.cn/',
    },
    {
      category: '入门指南',
      label: 'FISCO BCOS 开源联盟链官方技术文档',
      description: '详解国产主流联盟链节点部署、Solidity 合约开发、WeBASE 中间件及多群组架构。',
      url: 'https://fisco-bcos-doc.readthedocs.io/zh-cn/latest/',
    },
    {
      category: '入门指南',
      label: '长安链 ChainMaker 官方开发者文档',
      description: '提供支持 Go／Rust／Solidity 多语言智能合约与国密算法的自主可控联盟链开发指南。',
      url: 'https://docs.chainmaker.org.cn/',
    },
    {
      category: '开源复盘',
      label: 'GitHub · awesome-FISCO-BCOS 社区应用案例汇总',
      description: '收录供应链金融、公益溯源、可信存证与隐私计算等领域的开源联盟链工程结构参考。',
      url: 'https://github.com/FISCO-BCOS/awesome-FISCO-BCOS',
    },
  ],
  sources: [ccfBtcPortal, ccfOrg],
  tracks: {
    'ccf-blockchain': {
      title: '开放自主命题赛（区块链技术创新／行业创新应用）',
      basis: '以第 4 届（2025）与第 5 届（2026）CCF 官方通知为准整理，第 6 届预计 2027 年 5–7 月启动。',
      format:
        '开放命题且不限区块链底层底座，分线上材料函评（提交设计报告、测试报告、可执行源码与录屏）与线下学术年会同期现场会评答辩两阶段。',
      eligibility:
        '全国高校及科研院所全日制在校专科生、本科生、硕博研究生均可参加；每队不超过 4 名学生、配 1 名指导教师，不接受跨校组队。',
      assessment:
        '围绕技术与架构创新性、链上系统完整度与可运行性、安全性与隐私保护机制、测试报告完备度及落地应用前景综合评审。',
      majorFit:
        '区块链工程专业核心对口学术赛事，建议与软件工程专业联合组建 4 人团队：2 人负责联盟链多节点部署、智能合约编写与密码学隐私设计，1 人负责前后端业务系统与区块可视化看板，1 人负责吞吐量压测报告与应用场景论证（如纺织服装柔性供应链多方协同溯源）。',
      changes: [
        change(
          '2025 · 第四届',
          '2025 年 7 月 5 日启动，全国 59 所高校 180 支队伍报名，101 份作品进入评审，12 月 19 日随第八届 CCF 中国区块链技术大会完成决赛答辩。',
          ccfBtcPortal,
        ),
        change(
          '2026 · 第五届',
          '2026 年 5 月 23 日至 10 月 20 日开放报名，9 月 1 日至 10 月 31 日提交函评作品，12 月中旬举行现场总决赛会评。',
          ccfBtcPortal,
        ),
      ],
      evidence: [ccfBtcPortal, ccfOrg],
    },
  },
};
