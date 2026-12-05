import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const h3cPortal = source('新华三人才研学中心与大赛门户', 'https://www.h3c.com/cn/Training/');
const h3cHome = source('新华三集团官方网站', 'https://www.h3c.com/');
const ceracuIndex = source('全国高等学校计算机教育研究会竞赛指数名录', 'https://www.ceracu.org.cn/');

export const research: CompetitionResearch = {
  organizer: '紫光股份旗下新华三集团 · 中国通信企业协会联合主办',
  usualMonths: '9–10月报名与预赛 / 10–11月省复赛及全国总决赛',
  summary:
    '列入普通高校大学生计算机竞赛指数（本科 31 项）的企业级数字基础设施赛事。近年赛制采取「网络赛道（个人赛，分本科组与职业组）」与「安全赛道（三人团队赛）」并行结构，内容覆盖企业级路由交换、无线物联网组网、云计算虚拟化、SDN 软件定义网络及安全攻防。预赛以理论机考为主，省复赛与全国总决赛核心依托新华三官方模拟器 HCL（H3C Cloud Lab）完成大型拓扑配置与故障排查实操。',
  annualCycle: [
    {
      period: '8 月底 – 9 月',
      stage: '年度通知发布与院校报名',
      detail:
        '新华三人才研学中心发布大赛规程，学生通过合作院校通道登记网络赛道（本科个人组）或安全赛道（3 人组队），持有有效 H3C 技术认证可按当届细则申报加分。',
    },
    {
      period: '9 月下旬 – 10 月上旬',
      stage: '各省线上预赛（理论机考）',
      detail:
        '围绕 H3CNE/H3CSE 核心考点考察网络通信协议、路由交换、WLAN、云计算及安全基础客观题，各省独立按比例排名晋级省复赛。',
    },
    {
      period: '10 月中下旬',
      stage: '全国统一省复赛',
      detail:
        '本科组在江西赛区内排位评定省级一、二、三等奖，达到分数标准的选手可申请赛证融通免试申领对应 H3C 认证，排名前列者入围全国总决赛。',
    },
    {
      period: '10 月底 – 11 月',
      stage: '全国总决赛（HCL 实操 + 现场答辩）',
      detail:
        '第一阶段为 1000 分制 HCL 复杂网络组网或安全加固上机实操；实操成绩位居各组前列的选手进入第二阶段现场技术问辩，最终评出特、一、二、三等奖。',
    },
  ],
  pastReferences: [
    {
      tag: '实操核心工具 · HCL 华三云实验室',
      title: '基于 Comware V7 命令行的复杂网络组网与排错',
      detail:
        '复赛实操环节与全国总决赛第一阶段均依托 HCL（H3C Cloud Lab V5.5 及以上版本）运行虚拟路由器、交换机、无线控制器与防火墙，要求在限时内完成 VLAN/IRF/MSTP、OSPF/IS-IS/BGP 多域路由、IPv6、MPLS VPN 及安全域策略配置。',
    },
    {
      tag: '双轨赛道设计 · 网络单人赛与安全三人赛',
      title: '第 15 届起区分网络个人竞技与安全团队对抗',
      detail:
        '网络赛道严格按本科组与高职组划分且均为单人独立作答，避免本科生与高职专训队伍跨组混评；安全赛道采用 3 人团队制，融合边界防护设备配置、Web 与系统漏洞排查及流量应急分析。',
    },
    {
      tag: '前沿技术延伸 · 云网融合与自动化运维',
      title: '融入 SDN、云计算虚拟化与智能网络管理考点',
      detail:
        '除传统路由交换协议外，近年考题逐步增加 CAS 虚拟化平台、容器网络、SDN 控制器架构、园区网无线物联网接入（AC+FIT AP）以及基于 Python/NETCONF 的网络自动化运维知识。',
    },
    {
      tag: '赛证衔接规则 · 证书加分与免试换证',
      title: 'H3CNE／H3CSE 认证体系与大赛题库直接互通',
      detail:
        '大赛长期保留「持有效 H3C 认证在预复赛按档加分」及「预复赛优胜选手自愿免试获取相应厂商认证」机制，报名前需对照当届细则核实加分证书级别与发证截止日期。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '新华三人才研学中心（大赛通知与培训认证门户）',
      description: '发布历届「新华三杯」大赛正式通知、晋级名单公示及配套数字技术认证课程大纲。',
      url: 'https://www.h3c.com/cn/Training/',
    },
    {
      category: '官方指南',
      label: 'HCL（H3C Cloud Lab）华三云实验室模拟器下载页',
      description: '下载官方免费图形化网络虚拟仿真软件，支持本地搭建多台虚拟交换机、路由器与防火墙实验环境。',
      url: 'https://www.h3c.com/cn/Service/Document_Software/Software_Download/Other_Product/H3C_Cloud_Lab/',
    },
    {
      category: '入门指南',
      label: 'H3C 产品配置指导与命令参考文档中心',
      description: '查阅 Comware V7 平台二层交换、IP 路由、MPLS 及防火墙标准配置手册与典型组网案例。',
      url: 'https://www.h3c.com/cn/Service/Document_Software/Document_Center/',
    },
    {
      category: '经验社区',
      label: 'CSDN 检索：新华三杯 HCL 综合拓扑实验笔记',
      description: '参考往届参赛学生整理的 OSPF/BGP/IRF 实验配置脚本、HCL 排错技巧与预复赛高频考点。',
      url: 'https://so.csdn.net/so/search?q=%E6%96%B0%E5%8D%8E%E4%B8%89%E6%9D%AF+HCL',
    },
    {
      category: '经验社区',
      label: 'Bilibili 检索：新华三杯全国大学生数字技术大赛教程',
      description: '观看 H3CNE/H3CSE 核心协议实操讲解及往届全国总决赛级网络排障录屏解析。',
      url: 'https://search.bilibili.com/all?keyword=%E6%96%B0%E5%8D%8E%E4%B8%89%E6%9D%AF',
    },
  ],
  sources: [h3cPortal, h3cHome, ceracuIndex],
  tracks: {
    'h3c-cup': {
      title: '网络赛道（本科个人组）／安全赛道（三人团队组）',
      basis: '依据第 15 届（2025–2026）官方竞赛规程整理，第 16 届（2026–2027）具体节点按新华三人才研学中心最新公告执行。',
      format:
        '网络赛道为单人参赛，依次进行线上理论预赛、省复赛及全国总决赛（HCL 上机实操 + 现场技术问辩）；安全赛道为 3 人团队赛，考核网络安全防护配置与渗透排查实操。',
      eligibility:
        '全国普通高校全日制在校学生；本院学生对应填报网络赛道「本科组」（个人）或安全赛道（3 名同校学生组队），配指导教师并经院校管理员审核。',
      assessment:
        '预赛与省复赛按机考成绩（叠加当届有效认证加分）在省内排位评定省奖并选拔国赛名额；全国总决赛先考 1000 分制上机实验，头部选手再经现场答辩决出特、一、二等奖。',
      majorFit:
        '网络赛道适合修完计算机网络课程的物联网工程、软件工程及区块链工程同学单人备考，无需凑齐队友即可独立训练 HCL 实验冲奖；安全赛道适合区块链工程与软件工程 3 人组队（防火墙与内网加固 ×1 + Web 渗透审计 ×1 + 流量日志研判 ×1）。',
      changes: [
        change(
          '2025–2026 · 第 15 届',
          '优化为网络赛道（本科组／职业组个人赛）与安全赛道（3 人团队赛）双轨并行，全国总决赛分 HCL 实操与现场问答两阶段，于 2026 年秋季完赛。',
          h3cPortal,
        ),
        change(
          '2026–2027 · 第 16 届参考',
          '保持一年一届办赛周期，预计继续围绕企业路由交换、SDN 云网融合、AI 运维与安全攻防开展预赛、省复赛及全国总决赛，具体日期待官网发布。',
          h3cPortal,
        ),
      ],
      evidence: [h3cPortal, h3cHome, ceracuIndex],
    },
  },
};
