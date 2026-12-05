import type { CompetitionResearch } from '../../../lib/competition-research-types';
import { change, source } from '../helpers';

const tianchiPortal = source('阿里云天池大赛官方平台', 'https://tianchi.aliyun.com/');
const tianchiCompetitions = source(
  '天池算法与高校专项赛列表',
  'https://tianchi.aliyun.com/competition/gameList/activeList',
);
const ceracuIndex = source(
  '普通高校大学生计算机类竞赛指数发布公告',
  'https://www.ceracu.org.cn/h-nd-288.html',
);

export const research: CompetitionResearch = {
  organizer: '阿里巴巴集团 · 阿里云计算有限公司（天池众智平台联合高校与科研机构举办）',
  usualMonths: '全年滚动发题 / 大学生年度赛多集中于 4–11 月',
  summary:
    '入选《普通高校大学生计算机类竞赛指数》（31 项本科赛事），国内工业界影响力突出的在线数据挖掘与人工智能实战平台。赛事零报名费并常年开放免费云算力体验，涵盖大数据预测打榜、大模型微调与智能体开发、计算机视觉以及云原生数据库性能优化等方向，支持 1–3 名高校学生在线组队实时评测排名。',
  annualCycle: [
    {
      period: '春季（3 月 – 5 月）',
      stage: '年度大学生专项赛发布与实名组队',
      detail: '关注天池平台高校专属赛事（如阿里云大学生 AI 竞赛、PolarDB 数据库性能赛及企业联合算法赛），完成学信网或学生证身份核验并组建 1–3 人队伍。',
    },
    {
      period: '初赛期（通常持续 4 – 6 周）',
      stage: '数据下载、基线跑通与 A 榜打榜',
      detail: '阅读赛题任务评价指标，使用免费算力或本地 GPU 训练模型，每日按次数上限提交预测结果 CSV 或推理镜像刷新线上实时排行榜。',
    },
    {
      period: '初赛截点与复赛（约 3 – 4 周）',
      stage: 'B 榜切换评测与 Docker 容器化提交',
      detail: '系统切换隐藏测试集（B 榜）筛选真实泛化排名；复赛阶段通常要求选手将完整训练与推理代码封装为 Docker 镜像提交云端无人工干预运行。',
    },
    {
      period: '夏秋季（8 月 – 11 月）',
      stage: '代码反作弊审核与全国总决赛答辩',
      detail: '排名前列团队提交完整可复现源码、特征说明与模型架构文档接受人工复核，入围决赛队伍赴线下或在线完成技术路演答辩。',
    },
  ],
  pastReferences: [
    {
      tag: '赛题谱系 · 工业级三大主流题型',
      title: '结构化风控时序、AIGC 大模型微调与底层系统性能赛',
      detail:
        '平台高校赛题主要分三类：一是电商推荐、供应链销量预测、金融反欺诈等表格与图数据挖掘题；二是基于通义千问（Qwen）开源底座的领域微调、多模态图文理解、AI 辅助视觉质检与智能体工具调用题；三是面向软件工程的分布式数据库引擎优化与云原生调度题。',
    },
    {
      tag: '核心规则 · A/B 榜防过拟合与交叉验证',
      title: '建立可信赖的本地离线验证集（Local CV）',
      detail:
        'A 榜仅采用部分测试样本计算公开分数，紧盯 A 榜微调极易导致严重过拟合而在 B 榜大幅掉榜；成熟团队会严格按照时间切片或分组分层构建本地 K 折交叉验证，以本地 CV 与线上分数的同向提升作为特征取舍标准。',
    },
    {
      tag: '工程规范 · 容器封装与复现红线',
      title: '固定随机种子、清理硬编码路径与禁止外部数据违规',
      detail:
        '复赛及代码审核阶段严禁手工标注测试集、违规引入未报备外部私有数据或硬编码阈值；训练脚本必须固定全局随机种子并编写一键运行 shell 脚本，确保官方机器从原始数据到最终预测文件的误差在允许范围内。',
    },
  ],
  externalResources: [
    {
      category: '官方指南',
      label: '阿里云天池活跃赛事与高校竞赛大厅',
      description: '实时查看当前正在开放报名的算法挑战赛、大学生专项赛、奖金池设置与赛程节点。',
      url: 'https://tianchi.aliyun.com/competition/gameList/activeList',
    },
    {
      category: '真题题库',
      label: '天池公开数据集仓库（含纺织瑕疵检测与电商行为库）',
      description: '收录布匹瑕疵智能识别、淘宝用户行为、街景字符识别等数千个真实产业数据集，可随时下载练手。',
      url: 'https://tianchi.aliyun.com/dataset/',
    },
    {
      category: '入门指南',
      label: 'Datawhale × 天池零基础入门系列开源教程',
      description: '配套天池新人赛编写的数据挖掘、NLP、CV 与大模型智能体分步实战手册及 Baseline 代码。',
      url: 'https://tianchi.aliyun.com/specials/promotion/aicampsummary',
    },
    {
      category: '开源复盘',
      label: 'GitHub · Tianchi 历届前排获奖选手开源方案检索',
      description: '查阅往届天池赛题 Top 团队公开的特征工程思路、多模型融合策略与 Docker 提交模板。',
      url: 'https://github.com/search?q=tianchi+solution&type=repositories',
    },
  ],
  sources: [tianchiPortal, tianchiCompetitions, ceracuIndex],
  tracks: {
    'aliyun-tianchi': {
      title: '大学生竞赛及高校专项赛道（算法打榜／大模型／云系统）',
      basis: '依据《普通高校大学生计算机类竞赛指数》（2026 版）收录范围及天池平台常年赛制整理，各专项赛按发布批次独立报名。',
      format:
        '线上多阶段赛马制评测：初赛下载数据提交预测文件或在线通关，复赛采用 Docker 镜像在隔离测试集自动评测，总决赛进行源码复现核验与现场技术答辩。',
      eligibility:
        '高校专项赛道仅限全日制在校本专科生、研究生实名认证参赛（常规社会公开赛支持高校队与业界同场，高校认证队伍可参评专属高校奖项）；每队通常 1–3 人，公益免报名费。',
      assessment:
        '初复赛完全依据赛题指定的客观量化指标（如 mAP、F1-Score、RMSE、推理吞吐延迟等）自动判分排名；总决赛综合线上客观分与专家答辩分评定最终名次。',
      majorFit:
        '数据科学与大数据技术学生可直接用天池新人赛及电商、工业视觉数据（如天池经典的广东工业智造布匹瑕疵检测数据集）训练特征工程与 PyTorch/LightGBM 实战能力；软件工程学生除算法题外，还可重点关注云原生、数据库内核与 AIOps 工程赛道，积累高质量项目履历。',
      changes: [
        change(
          '2025 赛季',
          '持续纳入普通高校计算机竞赛指数，高校专项赛重点拓展开源大模型微调、多模态理解与云数据库性能优化赛道。',
          tianchiPortal,
        ),
        change(
          '2026 赛季',
          '整合推出阿里云大学生 AI 竞赛等高校专属体系，新增智能体工具编排、具身智能仿真等前沿赛题，继续列席 2026 版计算机竞赛指数。',
          ceracuIndex,
        ),
        change(
          '2027 备赛建议',
          '全年滚动开放新人练手赛与季度主题正赛，建议大二起先跑通 1–2 个历史新人赛 Baseline，待春季年度高校主赛发布后组队冲榜。',
          tianchiCompetitions,
        ),
      ],
      evidence: [tianchiPortal, tianchiCompetitions, ceracuIndex],
    },
  },
};
