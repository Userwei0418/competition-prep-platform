import type { CompetitionResearch, TrackResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const raicomPortal = source('睿抗机器人开发者大赛官网', 'https://www.raicom.com.cn/');
const jiftRaicom = source(
  '江服大数据学院江西省赛获奖通报',
  'https://dsjxy.jift.edu.cn/info/1251/18925.htm',
);
const miitTalent = source('工业和信息化部人才交流中心', 'https://www.miitec.cn/');

const raicomSubTrack = (
  title: string,
  format: string,
  eligibility: string,
  assessment: string,
  majorFit: string,
): TrackResearch => ({
  title,
  basis: '依据 2025、2026 赛季官方赛道规程整理，2027 赛季各子赛项细则按官网最新公告核定。',
  format,
  eligibility,
  assessment,
  majorFit,
  changes: [
    change(
      '2025–2026 赛季',
      '保持省赛选拔与 8–10 月分站点全国总决赛两级晋级体系，各子赛项独立发布技术规则手册。',
      raicomPortal,
    ),
  ],
  evidence: [raicomPortal, jiftRaicom],
});

export const research: CompetitionResearch = {
  organizer: '工业和信息化部人才交流中心主办',
  usualMonths: '3–5月报名 / 5–7月省赛 / 8–10月全国总决赛',
  summary:
    '全国普通高校大学生竞赛目录第 40 项（原 RoboCom 机器人开发者大赛），构建了 CAIA 数字文化创意、CAIP 信息技术创新、CAIR 工程竞技与 CAIM 工程创客四大核心赛道。赛事并非仅面向重硬件机器人车队：CAIP 赛道下设依托 PTA 平台的个人算法机考「编程技能赛」以及依托智海 Mo 算力平台的「人工智能算法应用／调优赛」，纯软件与算法方向学生无需购置机器人硬件即可参赛，江服大数据学院已有智海算法调优等赛项获奖经验。',
  annualCycle: [
    {
      period: '3 月 – 5 月中旬',
      stage: '分赛道规则发布与江西赛区报名',
      detail:
        '组委会在 raicom.com.cn 发布年度四大板块各子赛项规程，学生确认选报 CAIP 纯软编程/算法赛项或 CAIR/CAIM 机器人赛项，由学院指导教师统一组织江西赛区报名。',
    },
    {
      period: '5 月下旬 – 7 月',
      stage: '江西省赛（区域选拔赛）',
      detail:
        'CAIP 编程技能赛在线上进行限时算法解题，智海算法调优赛在指定云端 Notebook 环境提交模型评测；实体机器人赛道赴省赛站点现场跑场，7 月公示江西省赛获奖名单。',
    },
    {
      period: '7 月 – 8 月上旬',
      stage: '全国总决赛资格确认与迭代调优',
      detail:
        '省赛一、二等奖队伍按规定比例晋级国赛，算法队针对国赛进阶数据集开展数据增强与推理压缩，机器人队优化 SLAM 导航与视觉抓取稳定性。',
    },
    {
      period: '8 月中旬 – 10 月',
      stage: '分批次全国总决赛',
      detail:
        '全国总决赛按赛道分城市站点及线上专场举行（往届分布在杭州、深圳、天津等地），完成终轮闭卷编程、云端盲测评分或现场动态环境机器人竞技。',
    },
  ],
  pastReferences: [
    {
      tag: '纯软个人方向 · CAIP 编程技能赛',
      title: 'PTA 在线判题平台限时机考，与天梯赛题风相近',
      detail:
        'CAIP 编程技能赛（本科组）使用 PTA（拼题 A）评测系统，单场通常设 4–5 道梯度分值题目，考察复杂模拟、字符串处理、搜索、图论与动态规划，按测试点给分，适合习惯蓝桥杯与天梯赛节奏的学生单人报考。',
    },
    {
      tag: 'AI 算法方向 · 智海人工智能算法调优',
      title: '智海 Mo 平台限定 GPU 显存与耗时下的模型优化',
      detail:
        '基于「智海 Mo（Momodel）」在线开发平台完成图像分类、遥感目标识别、语音降噪或行业时序预测任务。评测不仅考核隐藏测试集准确率，还严格限制线上单次推理时间与权重体积，常需结合预训练骨干微调、标签平滑与知识蒸馏技术，江服已有成熟参赛积累。',
    },
    {
      tag: '软硬机器人方向 · CAIR 竞技与 CAIM 创客',
      title: 'ROS 自主导航、四足机器狗 SLAM 与端侧 AI 视觉分拣',
      detail:
        'CAIR（实体机器人竞技）与 CAIM（工程创客）涵盖 AI 视觉应用、四足仿生 SLAM、北斗时空应用、智能生活照护及 OpenHarmony 移动抓取等现场任务赛，考察激光雷达建图、深度相机定位与机械臂运动控制协同。',
    },
    {
      tag: '跨界设计方向 · CAIA 数字文化创意',
      title: '智居环境交互、服务机器人造型与数字文创融合',
      detail:
        'CAIA 赛道鼓励将传感器交互、智能家居控制与工业外观设计、传统文化数字呈现结合，适合本院物联网、软件工程同学与服装设计、艺术设计同学跨学院联合提交原型方案与视频答辩。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '睿抗机器人开发者大赛官方网站',
      description: '查阅 CAIA/CAIP/CAIR/CAIM 四大板块最新赛项规程、省赛通知及全国总决赛分站日程。',
      url: 'https://www.raicom.com.cn/',
    },
    {
      category: '真题题库',
      label: 'PTA 程序设计类实验辅助教学平台（RAICOM 真题集）',
      description: '收录历届睿抗（RoboCom/RAICOM）CAIP 编程技能赛省赛与全国总决赛原题，支持在线提交代码评测。',
      url: 'https://pintia.cn/problem-sets/dashboard',
    },
    {
      category: '入门指南',
      label: '智海 Mo（Momodel）人工智能实训与竞赛平台',
      description: '提供智海算法应用赛在线 Notebook 开发环境、GPU 算力调用教程及历年公开 Baseline 模板。',
      url: 'https://momodel.cn/',
    },
    {
      category: '开源复盘',
      label: 'GitHub 检索：RAICOM 编程真题题解与智海算法复盘',
      description: '参考往届国赛选手开源的 CAIP 算法题 C++/Python 代码与智海图像语音模型训练工程。',
      url: 'https://github.com/search?q=RAICOM&type=repositories',
    },
    {
      category: '经验社区',
      label: 'CSDN 检索：睿抗机器人开发者大赛 CAIP 省赛国赛经验',
      description: '查阅本科组编程赛各题难度拆解、测试点拿分策略及智海平台线上推理防超时注意事项。',
      url: 'https://so.csdn.net/so/search?q=%E7%9D%BF%E6%8A%97+CAIP',
    },
  ],
  sources: [raicomPortal, jiftRaicom, miitTalent],
  tracks: {
    raicom: {
      title: '睿抗机器人开发者大赛（CAIP 编程与算法／CAIR·CAIM 机器人赛道）',
      basis:
        '综合 2025、2026 赛季全国大赛规程与江服大数据学院江西省赛获奖记录整理，2027 赛季江西赛区通知待公布。',
      format:
        '四大板块分赛项独立运行：CAIP 赛道在线上完成算法编程机考或云端 AI 模型调优评测；CAIR 与 CAIM 赛道依托实体机器人、边缘视觉或仿真环境完成动态任务；CAIA 赛道提交智能交互创意作品并答辩。',
      eligibility:
        '全国普通高校全日制在校本科生、高职高专生及研究生（分本科组、高职组等独立评奖）；CAIP 编程技能赛为单人赛，智海算法调优及机器人赛项多为 1–3 人（部分创意赛项 1–5 人）同校组队，配 1–2 名指导教师。',
      assessment:
        '实行「省赛选拔—全国总决赛」两级制：5–7 月举行江西省赛评出省级奖项（江服 2026 年 7 月公布省赛获奖结果），省一、二等奖按比例入围 8–10 月全国总决赛；编程与算法赛由平台自动评测排名，机器人赛道按现场任务得分与耗时评定。',
      majorFit:
        '四个专业可按有无硬件条件精准分流：数据科学、软件工程与区块链工程同学优先冲击零硬件门槛的「CAIP 编程技能赛」（个人刷 PTA 题库）或「智海人工智能算法调优」（2–3 人分工数据增强、PyTorch 模型微调与推理加速）；物联网工程同学可联合软件工程同学依托实验室套件参加 CAIR AI 视觉应用或 ROS 移动机器人赛项。',
      changes: [
        change(
          '2025 赛季',
          '沿用 CAIA、CAIP、CAIR、CAIM 四大赛道框架，8 月起在杭州、深圳等多站点分批举办全国总决赛，涵盖编程技能、智海算法与 OpenHarmony 机器人等赛项。',
          raicomPortal,
        ),
        change(
          '2026 赛季',
          '围绕「机器照护人」年度主题拓展具身智能服务与 AI 视觉任务；江服大数据学院团队于 7 月江西省赛中获智海算法调优等方向奖项。',
          jiftRaicom,
        ),
        change(
          '2027 赛季参考',
          '预计春季发布各子赛项技术手册并启动江西赛区统一报名，拟报 CAIP 编程与智海算法赛的同学可提前在 PTA 与 Momodel 平台练手。',
          raicomPortal,
        ),
      ],
      evidence: [raicomPortal, jiftRaicom, miitTalent],
    },
  },
  references: [
    raicomSubTrack(
      'CAIP 信息技术创新赛道（编程技能赛／智海算法调优）',
      '编程技能赛为 PTA 平台个人限时算法机考；智海算法应用赛为 Momodel 云端 GPU 环境下的深度学习模型训练与接口推理评测。',
      '本科组面向全日制本科生；编程技能赛单人报名，算法应用赛通常 1–3 人同校组队。',
      '系统自动判题或对测试集推理精度与耗时综合计分，经江西省赛排位选拔晋级全国总决赛。',
      '软件工程、数据科学、区块链工程与物联网工程编程或机器学习基础扎实的学生均可直接参加。',
    ),
    raicomSubTrack(
      'CAIR 工程竞技赛道（实体机器人与 AI 视觉）',
      '使用移动机器人底盘、四足仿生平台或机械臂结合激光雷达与视觉相机，在动态标准赛场完成定位导航、目标识别与抓取对抗。',
      '通常 1–3 名同校学生组队 + 1–2 名指导教师。',
      '省赛与全国总决赛现场多轮实测任务完成度及完赛时间。',
      '适合物联网工程（嵌入式电机与传感器驱动）搭配软件工程或数据科学（ROS 导航与 YOLO 视觉识别）组队。',
    ),
    raicomSubTrack(
      'CAIM 工程创客赛道（智能制造与系统集成）',
      '围绕智能分拣、智慧物流与工业数字孪生场景，完成软硬件系统集成或工业仿真验证任务。',
      '按子赛项要求 1–3 人或团队组队报名。',
      '结合现场实操考核、工程方案稳定性与答辩表现综合评定。',
      '适合物联网工程与软件工程学生协同开发边缘控制与调度系统。',
    ),
    raicomSubTrack(
      'CAIA 数字文化创意赛道（智居交互与创新设计）',
      '聚焦智能生活照护、智居空间传感交互与服务机器人功能造型设计，提交创新原型、设计展板与演示视频。',
      '团队参赛（部分子赛项支持 1–5 名同校学生跨专业组队）。',
      '经材料初评与省赛、国赛路演答辩评定奖项。',
      '适合大数据学院物联网、软件交互同学联合服装或艺术设计学院同学跨院组队。',
    ),
  ],
};
