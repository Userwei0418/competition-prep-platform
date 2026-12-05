import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const socPortal = source('全国大学生嵌入式芯片与系统设计竞赛官网', 'http://www.socchina.net/');
const cieSite = source('中国电子学会赛事与科普公告', 'https://www.cie.org.cn/');

export const research: CompetitionResearch = {
  organizer: '中国电子学会指导 · 中国电子教育学会主办 · 东南大学等承办',
  usualMonths: '3–4月报名及领板 / 7月分赛区复赛 / 8月全国总决赛',
  summary:
    '全国普通高校大学生竞赛目录第 43 项，聚焦国内外主流嵌入式芯片生态与软硬件协同系统研发。大赛下设芯片应用赛道、FPGA 创新设计赛道与芯片设计专项赛道，其中物联网与软件方向本科生主要参加「芯片应用赛道」。参赛队须选用指定合作厂商芯片平台（如海思、意法半导体 ST、沁恒 RISC-V、乐鑫、龙芯及 RT-Thread 操作系统等）完成原型开发，江西高校常规归属中部赛区参加初复赛评审。',
  annualCycle: [
    {
      period: '2 月底 – 4 月下旬',
      stage: '赛题指南发布与开发板申领',
      detail:
        '组委会在 socchina.net 发布芯片应用赛道章程与各厂商选题指南，参赛队完成注册报名后，按所选芯片企业通道申请免费开发板套件。',
    },
    {
      period: '5 月 – 7 月上旬',
      stage: '软硬件系统开发与作品交件',
      detail:
        '基于选定主控芯片完成外围电路搭建、RTOS 或嵌入式 Linux 移植及应用逻辑开发，在截止日前上传工程源码、技术设计文档与实机演示视频。',
    },
    {
      period: '7 月中下旬',
      stage: '中部赛区初评与复赛测评',
      detail:
        '江西高校常规划入中部赛区，经赛区专家线上初审与复赛现场或线上功能核验，评出赛区一、二、三等奖及晋级全国总决赛名单。',
    },
    {
      period: '8 月中旬',
      stage: '全国总决赛现场演示答辩',
      detail:
        '晋级队伍赴总决赛承办地（往届常设南京集成电路培训基地等地）参加现场实物通电演示、性能核查与专家问辩；FPGA 赛道通常在 10–11 月独立完成决赛。',
    },
  ],
  pastReferences: [
    {
      tag: '芯片应用 · 国产 RISC-V 与海思生态',
      title: '沁恒微电子、海思 HiSpark 与龙芯平台命题',
      detail:
        '沁恒赛道围绕青稞 RISC-V 内核 MCU（如 CH32V 系列）、高速 USB 及低功耗蓝牙接口设计应用；海思赛道结合星闪（NearLink）无线连接、OpenHarmony 与视觉芯片支持智能终端研发，厂商技术文档与例程较为齐备。',
    },
    {
      tag: '芯片应用 · 国际主流 MCU 与国产 RTOS',
      title: '意法半导体 STM32 与 RT-Thread 实时操作系统',
      detail:
        'ST 赛道覆盖工业控制、传感器融合及边缘 AI（STM32Cube.AI）部署；RT-Thread 联合多家芯片厂商设立操作系统适配与物联网中间件选题，要求规范使用多线程调度、设备驱动框架并按规程开源代码。',
    },
    {
      tag: '并行赛道 · FPGA 创新设计',
      title: '基于国产与国际可编程逻辑器件的硬件加速',
      detail:
        'FPGA 创新设计赛道独立发通知，支持选用紫光同创、安路科技、高云半导体或 AMD/Xilinx 等器件实现高速信号处理、图像硬件加速与软核 SoC 系统，适合数字逻辑与硬件描述语言基础扎实的队伍。',
    },
    {
      tag: '评审标准 · 芯片资源契合度',
      title: '考察主控外设与算力发挥而非简单透传',
      detail:
        '评委重点评估作品是否深度调用了所选芯片的特色硬件资源（如专用 NPU、硬件加密、星闪通信或高精度定时器），仅把官方评估板作为普通串口转发器的方案在赛区复赛中竞争力较弱。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '全国大学生嵌入式芯片与系统设计竞赛官网',
      description: '获取芯片应用赛道、FPGA 赛道年度通知、各合作企业赛题手册及免费开发板申请办法。',
      url: 'http://www.socchina.net/',
    },
    {
      category: '入门指南',
      label: 'RT-Thread 开源实时操作系统文档中心',
      description: '学习嵌入式实时内核线程同步、I/O 设备驱动模型与物联网软件包配置流程。',
      url: 'https://www.rt-thread.org/document/site/',
    },
    {
      category: '入门指南',
      label: '沁恒微电子 RISC-V 芯片官方技术资料',
      description: '查阅 CH32V 系列 RISC-V 微控制器数据手册、评估板硬件原理图与官方外设固件库。',
      url: 'https://www.wch.cn/products/category/69.html',
    },
    {
      category: '开源复盘',
      label: '立创开源硬件平台（嵌入式传感器与扩展板）',
      description: '检索适配 STM32、海思、沁恒与乐鑫开发板的外围电源、电机驱动及传感器转接板 PCB 工程。',
      url: 'https://oshwhub.com/explore',
    },
    {
      category: '经验社区',
      label: 'Bilibili 检索：嵌入式芯片与系统设计竞赛作品演示',
      description: '观看往届赛区一等奖与国赛入围项目的实物组装形态、功能演示视频录制方式与技术深度。',
      url: 'https://search.bilibili.com/all?keyword=%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%8A%AF%E7%89%87%E4%B8%8E%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1%E7%AB%9E%E8%B5%9B',
    },
  ],
  sources: [socPortal, cieSite],
  tracks: {
    'embedded-chip': {
      title: '芯片应用赛道（国内外主流嵌入式芯片企业命题）',
      basis: '基于第 8 届（2025）与第 9 届（2026）应用赛道官方规程整理，2027 年第 10 届预计 2–3 月发布赛题指南。',
      format:
        '团队实物系统开发赛。参赛队从组委会公布的国内外芯片厂商命题中选定唯一核心平台，自主完成传感器与执行器硬件扩展、嵌入式固件编写及交互端开发，交付可独立运行的原型样机。',
      eligibility:
        '普通高校全日制在校本科生、研究生及高职高专学生（按本科组、研究生组等分别评奖）；每队 1–3 名同校学生，配不超过 2 名指导教师。',
      assessment:
        '7 月上旬在线提交完整设计报告、开源工程代码与演示录屏；7 月中下旬经中部赛区初评与复赛演示选拔；8 月中旬赴全国总决赛现场进行实机功能核验与答辩。',
      majorFit:
        '推荐 3 人互补分工：物联网工程 1 人负责外围硬件电路焊接、PCB 扩展板设计与底层驱动调试，物联网或软件工程 1 人负责 RT-Thread/Linux 系统移植与多任务控制，软件工程或数据科学 1 人负责端侧轻量化 AI 模型部署、上位机小程序及设计文档整理。',
      changes: [
        change(
          '2025 · 第 8 届',
          '芯片应用赛道于 3–4 月组织报名，7 月各分赛区复赛，8 月中旬举办全国总决赛，覆盖海思、ST、沁恒、瑞萨、龙芯等十余家芯片与系统厂商。',
          socPortal,
        ),
        change(
          '2026 · 第 9 届',
          '2–3 月启动芯片应用赛道报名，进一步扩充端侧智能视觉、星闪短距无线通信与国产 RISC-V 生态赛题，8 月完成全国总决赛评审。',
          socPortal,
        ),
        change(
          '2027 · 第 10 届参考',
          '预计春季学期初开放报名与开发套件申领，建议提前在实验室选定 STM32、沁恒 RISC-V 或海思平台熟悉工具链与 RTOS 环境。',
          socPortal,
        ),
      ],
      evidence: [socPortal, cieSite],
    },
  },
};
