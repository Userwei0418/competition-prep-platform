import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const atomgitComp = source('开放原子大赛官方竞赛平台（AtomGit）', 'https://competition.atomgit.com/');
const openatomOrg = source('开放原子开源基金会官网', 'https://www.openatom.org/');

export const research: CompetitionResearch = {
  organizer: '工业和信息化部等部门指导 · 开放原子开源基金会主办 · AtomGit 开源协作平台技术支撑',
  usualMonths: '全年按批次滚动发榜 / 8–11月集中赛题攻坚 / 12月–次年1月路演结项',
  summary:
    '由开放原子开源基金会主办的国家级开源生态实战赛事，依托 AtomGit 平台全年滚动发布企业与顶级开源社区共建赛题。赛题矩阵涵盖 OpenHarmony（开源鸿蒙）、openEuler（开源欧拉）、长安链（ChainMaker）及开源大模型与数据库等方向，直接以真实开源代码提交（PR）和基准评测结果论英雄。',
  annualCycle: [
    {
      period: '全年滚动（春秋季密集发榜）',
      stage: '分批次开源赛题上线与选报',
      detail: '各共建企业与开源社区在 competition.atomgit.com 分批发布巅峰挑战赛、实战竞技赛与训练学习赛，选手按自身技术栈随时检索开放中的赛题报名。',
    },
    {
      period: '赛题开放期（通常 2–3 个月）',
      stage: 'AtomGit 仓库拉取、编码开发与社区联调',
      detail: '参赛者加入官方赛题技术答疑群，Fork 指定 AtomGit 开源仓库完成特性开发、跨架构移植或算法优化，提交代码合并请求与单元测试。',
    },
    {
      period: '初赛截点后 2–3 周',
      stage: '自动化流水线核验与社区导师初审',
      detail: '开源社区 Maintainer 与企业专家依据开源合规协议、CI 编译测试通过率、性能指标及技术设计文档筛选决赛入围团队。',
    },
    {
      period: '12 月 – 次年 1 月（或按赛题独立排期）',
      stage: '分赛项决赛路演与开源生态大会颁奖',
      detail: '入围队伍参加线上或线下代码走查与路演答辩，优胜方案合入上游开源主干仓库并获颁基金会证书及赛题专项奖金。',
    },
  ],
  pastReferences: [
    {
      tag: '终端与物联生态 · OpenHarmony 赛题',
      title: '开源鸿蒙跨平台库适配、南向驱动开发与智能终端应用',
      detail:
        '高频开设三方库鸿蒙化移植、RISC-V／主流开发板传感器与外设驱动适配，以及结合端侧 AI 的鸿蒙原生应用创新挑战赛，明确列出待通过的接口兼容测试用例集。',
    },
    {
      tag: '基础软件与链生态 · openEuler 与长安链',
      title: 'Linux 系统工具链优化、云原生运维与自主联盟链攻关',
      detail:
        '围绕 openEuler 操作系统开设内核热补丁、eBPF 可观测性、C／Rust 代码自动转换及智能运维 Agent 赛题；区块链方向依托长安链（ChainMaker）等社区考察隐私智能合约、国密加速与分布式存证行业方案。',
    },
    {
      tag: '分级赛制 · 从训练赛到巅峰挑战赛',
      title: '兼顾新手开源贡献入门与高奖金底层难题悬赏',
      detail:
        '平台将赛题划分为面向高校初学者的「训练学习赛／开源实战赛」与面向硬核开发者的「巅峰挑战赛」，前者配套完整社区直播教程，适合首次接触开源协作的本科生练手拿证。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '开放原子大赛官方竞赛平台（AtomGit）',
      description: '实时检索当前报名中的全部开源赛题、奖金池设置、仓库地址与提交截止倒计时。',
      url: 'https://competition.atomgit.com/',
    },
    {
      category: '官方指南',
      label: '开放原子开源基金会官方网站',
      description: '查阅基金会旗下孵化开源项目全景图、年度大赛总通知与生态大会日程。',
      url: 'https://www.openatom.org/',
    },
    {
      category: '入门指南',
      label: 'OpenHarmony 开源鸿蒙官方开发者文档',
      description: '提供鸿蒙应用开发（ArkTS）与南向设备开发（轻量／小型／标准系统）完整技术指南。',
      url: 'https://docs.openharmony.cn/',
    },
    {
      category: '入门指南',
      label: 'openEuler 开源欧拉社区官方文档',
      description: '涵盖服务器与嵌入式 Linux 系统构建、软件包维护及内核开发参考手册。',
      url: 'https://docs.openeuler.org/',
    },
    {
      category: '入门指南',
      label: '长安链 ChainMaker 开源技术文档',
      description: '国内核心开源联盟链架构说明、智能合约多语言 SDK 与国密算法部署教程。',
      url: 'https://docs.chainmaker.org.cn/',
    },
  ],
  sources: [atomgitComp, openatomOrg],
  tracks: {
    openatom: {
      title: '实战竞技赛／行业解决方案赛／训练学习赛（按赛题独立报名）',
      basis: '依据第二届至第四届开放原子大赛及 AtomGit 平台运行机制整理，各子赛题全年滚动独立截止。',
      format:
        '选手在 AtomGit 平台挑选具体开源社区赛题，按要求提交开源源码仓库、Pull Request 贡献记录、基准测试截图与设计说明文档，分初评与决赛路演验收。',
      eligibility:
        '面向全国高校全日制本专科生、研究生及开源开发者开放（部分高校专场仅限在校生），支持个人独立参赛或 2–5 人自由组队，每个子赛题独立核算人数上限。',
      assessment:
        '以代码可编译运行度、测试用例通过率、性能提升幅度、开源许可证合规性及上游社区可合入价值为核心评分维度。',
      majorFit:
        '本院四个专业均可精准对口：物联网工程盯紧 OpenHarmony 开发板与跨端应用赛题，软件工程重点看 openEuler 工具链与 AI 代码生成赛题，区块链工程关注长安链等分布式账本赛题，数据科学关注开源数据库与大模型行业应用赛题；初学者建议从平台标注的「训练学习赛」切入。',
      changes: [
        change(
          '2024–2025 · 第二至第三届',
          '全面迁移依托 AtomGit 代码托管与评测平台，密集推出第二届 OpenHarmony 创新应用挑战赛、基础软件及人工智能多批实战赛项。',
          openatomOrg,
        ),
        change(
          '2026 · 第四届推进',
          '持续滚动发布开源行业解决方案创新赛、全球 AI Agent 代码生成挑战赛及多条国产操作系统与终端生态垂直赛道。',
          atomgitComp,
        ),
      ],
      evidence: [atomgitComp, openatomOrg],
    },
  },
};
