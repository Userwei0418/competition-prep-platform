import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const iotPortal = source('全国大学生物联网设计竞赛官网', 'https://iot.sjtu.edu.cn/');
const iot26Charter = source(
  '2026 年第 13 届竞赛章程及通知 PDF',
  'https://iot.sjtu.edu.cn/ueditor/net/upload/file/20260326/6391013243710844328303068.pdf',
);
const ceracuSite = source('全国高等学校计算机教育研究会', 'https://www.ceracu.org.cn/');

export const research: CompetitionResearch = {
  organizer: '教育部高等学校计算机类专业教学指导委员会指导 · 全国高等学校计算机教育研究会主办',
  usualMonths: '3–6月报名及平台申请 / 7月交件 / 8月分赛区及国赛',
  summary:
    '全国普通高校大学生竞赛目录第 65 项，同时列入普通高校大学生计算机竞赛指数。赛事要求团队构建「终端感知—无线通信—边缘计算或云平台—应用交互」全链路物联网原型系统，参赛队可选报华为、乐鑫、德州仪器（TI）、广和通等合作企业技术命题并申领官方开发板套件，也可申报自主命题。江西高校常规归入华东分赛区参加网评与分赛区决赛，优胜队伍于 8 月下旬晋级全国总决赛现场实物演示。',
  annualCycle: [
    {
      period: '3 月 – 5 月',
      stage: '章程发布与开发套件申领',
      detail:
        '组委会在 iot.sjtu.edu.cn 发布当年章程与企业命题指南，参赛队注册报名后可向对应企业通道提交创意方案简表，申请免费借用或获赠硬件开发板套件。',
    },
    {
      period: '6 月中旬',
      stage: '官网组队报名截止',
      detail: '完成队员与指导教师实名绑定并锁定赛题方向（第 13 届全国报名截至 2026-06-15）。',
    },
    {
      period: '7 月下旬',
      stage: '作品设计方案与视频交件',
      detail:
        '在线提交完整系统技术设计方案、软硬件架构说明及真实运行演示视频（第 13 届作品提交截至 2026-07-27）。',
    },
    {
      period: '8 月上中旬 – 8 月下旬',
      stage: '华东分赛区评审与全国总决赛',
      detail:
        '8 月上旬完成分赛区专家网评初筛，中旬举行分赛区决赛答辩，8 月下旬举办全国总决赛现场样机运行演示与问辩。',
    },
  ],
  pastReferences: [
    {
      tag: '企业命题 · 乐鑫与边缘 AIoT',
      title: 'ESP32-S3 开发套件与端云多模态结合',
      detail:
        '乐鑫赛道常提供 ESP32-S3 系列芯片或 M5Stack 开发套件，依托 ESP-IDF 开源框架支持端侧语音唤醒、轻量视觉采集与云端大模型接口联动，适合智能家居、无障碍交互及环境感知选题。',
    },
    {
      tag: '企业命题 · 华为与鸿蒙云协同',
      title: 'OpenHarmony 终端与华为云 IoT 平台接入',
      detail:
        '华为赛道侧重端边云协同架构，支持采用海思与鸿蒙开发板采集工业、农业或仓储物流传感数据，经 MQTT/CoAP 协议接入华为云 IoTDA 平台并结合昇腾或云端 AI 服务实现异常检测预警。',
    },
    {
      tag: '企业命题 · TI 与无线通信模组',
      title: '低功耗微控制器与 5G RedCap／Cat.1 广域联网',
      detail:
        '德州仪器（TI）赛道侧重 MCU 精密传感控制与低功耗无线连接，广和通、移远等通信模组赛道侧重蜂窝物联网模组在户外移动监测、冷链追踪与工业数采终端中的工程应用。',
    },
    {
      tag: '评审要点 · 样机完整度',
      title: '核查实物通电运行与端云数据真实流转',
      detail:
        '分赛区网评重点核查演示视频中的传感器实时采集、无线传输及云端平台响应过程；线下决赛要求携带硬件样机现场通电演示，仅停留在概念文档或静态界面的项目难以晋级。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '全国大学生物联网设计竞赛官网',
      description: '查询历届竞赛章程、合作企业命题技术指南、免费开发板申领通道及获奖公示。',
      url: 'https://iot.sjtu.edu.cn/',
    },
    {
      category: '入门指南',
      label: '乐鑫 ESP-IDF 官方编程指南（中文版）',
      description: 'ESP32 与 ESP32-S3 系列物联网芯片官方开发文档，涵盖外设驱动、Wi-Fi/BLE 组网与 MQTT 协议栈。',
      url: 'https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32s3/',
    },
    {
      category: '开源复盘',
      label: '立创开源硬件平台（物联网传感与主控工程）',
      description: '参考高校团队开源的多传感器扩展板、电源管理模块及 ESP32/STM32 节点原理图与 PCB 设计。',
      url: 'https://oshwhub.com/explore',
    },
    {
      category: '开源复盘',
      label: 'GitHub 检索：全国大学生物联网设计竞赛开源仓库',
      description: '查阅往届参赛队伍公开的嵌入式采集固件、云平台数据转发服务与 Web 可视化源码结构。',
      url: 'https://github.com/search?q=%E7%89%A9%E8%81%94%E7%BD%91%E8%AE%BE%E8%AE%A1%E7%AB%9E%E8%B5%9B&type=repositories',
    },
    {
      category: '经验社区',
      label: '知乎检索：全国大学生物联网设计竞赛备赛复盘',
      description: '了解华东分赛区选拔流程、企业开发板申领时间窗口与现场实物答辩准备要点。',
      url: 'https://www.zhihu.com/search?type=content&q=%E5%85%A8%E5%9B%BD%E5%A4%A7%E5%AD%A6%E7%94%9F%E7%89%A9%E8%81%94%E7%BD%91%E8%AE%BE%E8%AE%A1%E7%AB%9E%E8%B5%9B+%E7%BB%8F%E9%AA%8C',
    },
  ],
  sources: [iotPortal, iot26Charter, ceracuSite],
  tracks: {
    'iot-design': {
      title: '全国大学生物联网设计竞赛（企业技术命题／自主命题）',
      basis: '以 2026 年第 13 届官方章程为基准，2027 年第 14 届报名及企业命题细则预计 3 月发布。',
      format:
        '团队软硬件系统作品赛。围绕行业或生活场景构建包含感知终端、通信网络与云端或边缘智能应用的完整物联网原型系统，可自选合作企业推荐技术平台或申报自主命题。',
      eligibility:
        '普通高校全日制在校本科生、研究生及高职生（高职单列赛道），以学校为基本单位组队；每队学生不超过 4 人、指导教师 1–2 人，不可跨校组队。',
      assessment:
        '7 月下旬在线提交系统设计报告、技术规格说明与演示录屏；8 月经华东分赛区网评及分赛区决赛遴选后，入围队伍赴全国总决赛现场进行实物运行演示与专家问辩。',
      majorFit:
        '适合本院跨专业 3–4 人协同：物联网工程 2 人负责传感器选型、MCU/ESP32 底层驱动与无线组网，软件工程 1 人负责云端后端服务与小程序或 Web 看板，数据科学或区块链工程 1 人负责传感时序异常检测模型或设备可信数据存证模块。',
      changes: [
        change(
          '2025 · 第 12 届',
          '延续华为、乐鑫、TI 等企业命题支持，分赛区选拔后于 8 月举行全国总决赛，强化边缘 AI 与大模型在物联网终端侧的融合应用。',
          iotPortal,
        ),
        change(
          '2026 · 第 13 届',
          '3 月下旬发布正式章程，6 月 15 日全国报名截止，7 月 27 日作品提交截止，8 月 22–24 日在贵州大学举办全国总决赛。',
          iot26Charter,
        ),
        change(
          '2027 · 第 14 届参考',
          '预计 2027 年 3 月开放系统报名与免费开发套件申请，适合寒假提前拟定应用场景并打通传感器到云平台的通信原型。',
          iotPortal,
        ),
      ],
      evidence: [iot26Charter, iotPortal],
    },
  },
};
