import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const cscPortal = source('全国大学生计算机系统能力大赛门户官网', 'https://www.csc-he.cn/');
const osEducg = source('操作系统设计赛官方平台（希冀）', 'https://os.educg.net/');
const compilerEducg = source('编译系统设计赛官方平台（希冀）', 'https://compiler.educg.net/');

export const research: CompetitionResearch = {
  organizer: '系统能力培养研究专家组发起 · 全国高等学校计算机教育研究会与机械工业出版社等联合主办',
  usualMonths: '3–5月各赛道独立报名 / 6–7月线上自动化评测初赛 / 8月中下旬全国总决赛',
  summary:
    '全国普通高校大学生竞赛目录第 63 项，同时列入普通高校大学生计算机竞赛指数。围绕处理器芯片与关键基础软件底层设立 CPU 设计赛（龙芯杯）、操作系统设计赛、编译系统设计赛（华为毕昇杯）、数据库管理系统设计赛及智能系统创新赛等独立赛道，全程通过 Git 仓库与自动化基准测试集检验真实系统工程实现能力。',
  annualCycle: [
    {
      period: '3 月 – 5 月',
      stage: '各垂直赛道章程发布与组队注册',
      detail: 'CPU、操作系统、编译系统、数据库等分赛项陆续在 educg.net 或专属官网发布技术指南，学生组队报名并初始化官方 Git 代码仓库。',
    },
    {
      period: '5 月 – 7 月中下旬',
      stage: '线上阶段性迭代与初赛评测',
      detail: '团队持续推送底层源码至评测平台，接受功能正确性测试用例与性能基准集（Benchmark）自动打榜，7 月底至 8 月初锁定初赛晋级名单。',
    },
    {
      period: '8 月中下旬',
      stage: '线下封闭性能测试与全国总决赛答辩',
      detail: '入围队伍赴承办高校（如 2026 年分设南开大学、西北工业大学等赛点）参加现场隐藏测例跑分、开发板上板核验与专家组代码问辩。',
    },
  ],
  pastReferences: [
    {
      tag: '编译系统赛 · 华为毕昇杯',
      title: '从零实现面向 ARM／RISC-V 后端的优化编译器',
      detail:
        '要求团队用 C++、Rust 或 Java 编写编译器，将精简 C 语言子集（SysY）编译为目标架构汇编代码。初赛先考核词法、语法、语义分析与正确生成可执行代码，进阶与决赛重点比拼 SSA 中间表示转换、循环展开、内联及图着色寄存器分配后的实际运行耗时。',
    },
    {
      tag: '操作系统赛 · 内核与功能赛道',
      title: '基于 RISC-V／LoongArch 的宏内核实现与系统模块攻关',
      detail:
        '拆分为「内核实现赛」与「功能挑战赛」：内核实现赛要求基于开源指令集自主实现进程调度、虚拟内存、FAT32／Ext4 文件系统与 POSIX 系统调用以跑通 Linux 标准测例；功能挑战赛则围绕开源操作系统社区发布的驱动、eBPF 监控、虚拟化或安全隔离专题攻关。',
    },
    {
      tag: '数据库与 CPU 赛道 · 底层硬实力',
      title: 'MiniOB 数据库引擎研发与软核处理器 FPGA 上板验证',
      detail:
        '数据库管理系统设计赛常基于开源教学底座考察 SQL 查询优化器、B+ 树索引、MVCC 并发事务与崩溃恢复机制；CPU 设计赛要求设计多级流水线与乱序执行软核，通过系统启动及软硬件协同性能测试。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '全国大学生计算机系统能力大赛导航官网',
      description: '汇总 CPU、操作系统、编译、数据库与智能计算各分赛项入口、章程公告与获奖名单。',
      url: 'https://www.csc-he.cn/',
    },
    {
      category: '真题题库',
      label: '操作系统设计赛官方竞赛与评测平台',
      description: '提供历届操作系统内核实现赛与功能挑战赛技术手册、测例说明及在线提交入口。',
      url: 'https://os.educg.net/',
    },
    {
      category: '真题题库',
      label: '编译系统设计赛官方竞赛与评测平台',
      description: '公开 SysY 语言定义规范、ARM／RISC-V 运行时库及往届编译性能测试集说明。',
      url: 'https://compiler.educg.net/',
    },
    {
      category: '入门指南',
      label: 'rCore-Tutorial-Book 开源操作系统实验文档',
      description: '国内高校广泛采用的从零编写 RISC-V 操作系统内核分步教程，直接对接操作系统赛道基础要求。',
      url: 'https://rcore-os.cn/rCore-Tutorial-Book-v3/',
    },
    {
      category: '开源复盘',
      label: 'GitHub · oscomp 历届系统能力大赛开源仓库归档',
      description: '收录往届全国总决赛获奖队伍开源的操作系统内核源码、技术设计文档与答辩幻灯片。',
      url: 'https://github.com/oscomp',
    },
  ],
  sources: [cscPortal, osEducg, compilerEducg],
  tracks: {
    'system-capability': {
      title: '编译系统／操作系统／数据库管理系统／CPU 设计赛道',
      basis: '依据 2025、2026 赛季各分赛项公开规程整理，2027 赛季各赛道通知预计春季起陆续发布。',
      format:
        '各子赛道独立报名与评审，采用「Git 源码托管 + CI 自动化功能与性能跑分 + 线下总决赛现场代码审查答辩」模式，严查代码原创性与提交演进记录。',
      eligibility:
        '核心设计赛道（CPU、编译、OS 内核、数据库）主要面向全日制在校本科生（通常每队 1–4 人，配 1–2 名指导教师）；部分开源功能挑战子题允许研究生按规程参与。',
      assessment:
        '初赛完全依据自动化评测平台的功能测试通过数与性能基准得分确定入围线；决赛结合隐藏性能测试集得分、系统设计报告质量与现场技术问辩评定奖项。',
      majorFit:
        '属于高门槛计算机底层工程赛事，适合学有余力、C/C++ 或 Rust 基础扎实的同学长线投入：软件工程专业可重点研究编译系统赛或操作系统功能挑战赛，数据科学专业可对标数据库引擎赛道，物联网工程专业可关注 RISC-V 嵌入式系统与芯片设计方向。',
      changes: [
        change(
          '2025 赛季',
          '春季启动各赛道报名，7 月至 8 月初完成线上初赛评测，8 月下旬于东北林业大学等承办院校举行线下全国总决赛。',
          cscPortal,
        ),
        change(
          '2026 赛季',
          '涵盖 CPU、操作系统、编译系统、数据库与智能计算创新等赛道，6–7 月完成初赛打榜，8 月中下旬于南开大学、西北工业大学等赛点完成全国总决赛。',
          cscPortal,
        ),
      ],
      evidence: [cscPortal, osEducg, compilerEducg],
    },
  },
};
