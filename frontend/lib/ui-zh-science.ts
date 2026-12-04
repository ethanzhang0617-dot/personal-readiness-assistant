/** Evidence prose in Chinese. Numeric rules and citations retain their source data. */
export const SCIENCE_ZH: Record<string, string> = {
  "What the literature supports, and where this product uses its own heuristics.":
    "区分研究证据支持的原则与本产品自行设定的启发式规则。",
  "Boundaries": "证据边界",
  "Concepts": "核心概念",
  "Rules": "决策规则",
  "References": "参考文献",
  "Evidence boundaries": "证据边界",
  "This prototype is evidence-informed, not clinically validated. Published research informs which monitoring signals are collected and how they are interpreted: self-reported wellness, session-RPE training load, resistance-training volume and frequency, autoregulation, proximity to failure, and HRV-guided training.":
    "本原型参考研究证据设计，但尚未经过临床验证。已发表研究为监测信号的选择及解释提供依据，包括自评健康感受、单次训练 RPE 负荷、抗阻训练量与频率、自我调节训练、接近力竭程度和 HRV 指导训练。",
  "The application's own readiness thresholds, domain aggregation rules, Readiness Index scale, training-load comparison windows, session-demand mapping, RIR ranges and recommendation order are transparent product heuristics. They are deliberately inspectable and adjustable, and they have not been prospectively validated as clinical, performance-prediction or injury-prediction thresholds.":
    "本应用的准备状态阈值、维度综合规则、准备状态指数尺度、训练负荷比较窗口、训练需求映射、RIR 范围和建议排序，均为公开的产品启发式规则，可供审查和调整。它们尚未经过前瞻性验证，不能作为临床、表现预测或损伤预测阈值。",
  "The table further down states, for each concept, whether the literature supports the broader principle or whether the exact rule is a prototype heuristic.":
    "下方逐项区分：研究证据支持的是一般原则，还是具体规则仅属于原型启发式设定。",
  "Concept by concept": "逐项查看证据",
  "Subjective wellness monitoring": "主观健康感受监测",
  "Systematic review": "系统综述",
  "Fatigue, stress, soreness and motivation form the Subjective Wellness domain.":
    "疲劳、压力、酸痛和训练意愿共同构成主观健康感受维度。",
  "Session-RPE training load": "基于单次训练 RPE 的训练负荷",
  "Consensus statement and review": "专家共识与综述",
  "Completed-session duration × session RPE; same-date sessions are summed, then mean daily load across 7 complete calendar days is compared with the preceding 21. Tracked rest days are 0 AU; missing dates remain unknown. The comparison window itself is an implementation choice, not a validated monitoring window.":
    "已完成训练的时长 × 单次训练 RPE；同一天的训练负荷相加，再将完整 7 个日历日的日均负荷与此前 21 天比较。已记录的休息日记为 0 AU，缺失日期保持未知。比较窗口是实现选择，并非经验证的监测窗口。",
  "Individual HRV trend": "个人 HRV 趋势",
  "Training-monitoring literature on within-athlete HR/HRV interpretation": "关于运动员个体内心率与 HRV 解释的训练监测文献",
  "LnRMSSD is compared with the user's valid personal observations rather than population cut-offs. Measurement context and day-to-day variability are treated as real, and HRV is used as one signal among several.":
    "lnRMSSD 与用户自身的有效观测值比较，而不使用人群统一阈值。测量情境和日间波动会影响解释，HRV 只是多项信号之一。",
  "Exact HRV Green / Amber / Red thresholds": "HRV 绿色／黄色／红色的具体阈值",
  "The z-score bands in this prototype's rule metadata.": "原型规则元数据中的 z 分数区间。",
  "Sleep and recovery input": "睡眠与恢复相关输入",
  "Sleep is monitored in athlete-monitoring practice; this product's exact sleep thresholds are not validated":
    "运动员监测实践会关注睡眠；本产品的具体睡眠阈值尚未验证",
  "Sleep duration relative to the user's own stated sleep need, plus self-reported sleep quality, form the Sleep & Recovery domain.":
    "相对于个人自报睡眠需求的睡眠时长，加上自报睡眠质量，构成睡眠与恢复维度。",
  "Local soreness as session context": "局部酸痛作为训练情境",
  "Subjective monitoring literature supports self-reported soreness as one monitoring signal; the muscle-group compatibility rule is a product heuristic":
    "主观监测研究支持将自报酸痛作为一项监测信号；肌群与训练方案的匹配规则属于产品启发式设定",
  "Today's reported local soreness modifies which session is compatible. It is a contextual signal, never a recovery measurement or a percentage.":
    "今日自报的局部酸痛用于调整可选择的训练方案。它只提供情境信息，不能表示恢复测量值或恢复百分比。",
  "Weekly working sets": "每周工作组数",
  "Resistance-training dose-response literature": "抗阻训练剂量反应研究",
  "Current seven-day muscle-group exposure uses actual completed sets and is compared with user targets or a descriptive logged baseline. Unmapped exercises use a single explicit muscle/focus fallback per exercise.":
    "当前七天的肌群训练量按实际完成组数计算，并与用户目标或记录形成的描述性基线比较。未映射的动作按每个动作一个明确的肌群或训练重点进行回退归类。",
  "Direct 1.0 / indirect 0.5 sets": "直接训练 1.0 组／间接训练 0.5 组",
  "Fractional set counting is a quantification method used in volume dose-response research; it is not a physiological equivalence":
    "分数计组是训练量剂量反应研究使用的量化方法，不代表生理刺激等价",
  "Training frequency": "训练频率",
  "Systematic review and meta-analysis: when weekly volume is equated, frequency shows limited independent effect on hypertrophy":
    "系统综述与荟萃分析：当每周训练量相同时，频率对肌肥大的独立作用有限",
  "Frequency is used to distribute volume and maintain programme structure, not as a claim that more frequent training is inherently better and not as a fixed 48- or 72-hour recovery clock.":
    "训练频率用于分配训练量和维持计划结构；系统不声称频率越高必然越好，也不把 48 或 72 小时当作固定恢复时钟。",
  "Autoregulated session demand": "自我调节的训练需求",
  "Review and meta-analysis support the broader concept, not this product's specific rules":
    "综述和荟萃分析支持一般概念，但不验证本产品的具体规则",
  "Readiness primarily modifies duration, sets and RIR guidance.": "训练准备状态主要调整时长、组数与 RIR 指导。",
  "RIR / proximity to failure": "RIR／接近力竭程度",
  "Systematic review and meta-regressions": "系统综述与荟萃回归",
  "Normal strength usually uses 1–3 RIR; reduced sessions use a more conservative 2–4 RIR range. These specific ranges are practical product guidance, not validated universal optima.":
    "正常力量训练通常采用 1–3 RIR；降低训练需求时采用更保守的 2–4 RIR。具体范围是实用的产品指导，并非经验证的普适最佳值。",
  "Overall Green / Amber / Red combination": "整体绿色／黄色／红色判定",
  "Transparent deterministic decision rule shared with readiness_engine.py.":
    "与 readiness_engine.py 共用的公开确定性决策规则。",
  "How the decision is built": "决策如何生成",
  "personal baseline → daily check-in → four readiness domains → safety screen → overall readiness → training history → weekly training exposure → goal + split → local soreness → session demand → today's training recommendation":
    "个人基线 → 每日状态评估 → 四个准备状态维度 → 安全筛查 → 整体准备状态 → 训练历史 → 每周训练量 → 目标与训练分化 → 局部酸痛 → 训练需求 → 今日训练建议",
  "autonomic": "自主神经",
  "HRV / RMSSD · Resting heart rate": "HRV／RMSSD · 静息心率",
  "sleep": "睡眠",
  "Sleep duration relative to personal sleep need · Sleep quality": "相对于个人需求的睡眠时长 · 睡眠质量",
  "subjective": "主观感受",
  "Fatigue · Stress · Motivation · Global soreness": "疲劳 · 压力 · 训练意愿 · 全身酸痛",
  "training load": "训练负荷",
  "Completed-session duration · Session RPE · Recent load trend": "已完成训练时长 · 单次训练 RPE · 近期负荷趋势",
  "training context": "训练情境",
  "Goal · Split · Completed sessions · Weekly muscle exposure · Today's local soreness":
    "目标 · 训练分化 · 已完成训练 · 每周肌群训练量 · 今日局部酸痛",
  "Transparent operating bands": "公开的判定区间",
  "Input": "输入",
  "HRV / LnRMSSD z": "HRV／lnRMSSD z 分数",
  "Resting HR z": "静息心率 z 分数",
  "Sleep / personal need": "睡眠／个人需求",
  "Subjective badness": "主观不适程度",
  "All exact category boundaries are transparent prototype operating thresholds — NOT A CLINICAL THRESHOLD.":
    "所有类别边界均为公开的原型判定阈值，并非临床阈值。",
  "Overall readiness logic": "整体准备状态规则",
  "STOP when a listed safety concern is selected.": "选中列出的安全风险时，判定为 STOP。",
  "INSUFFICIENT DATA when fewer than three domains are classifiable.": "可判定的维度少于三个时，判定为数据不足。",
  "RED when at least two domains are Red, or one is Red and at least two are Amber.":
    "至少两个维度为红色，或一个为红色且至少两个为黄色时，整体判定为红色。",
  "AMBER when one domain is Red, or at least two domains are Amber.":
    "一个维度为红色，或至少两个维度为黄色时，整体判定为黄色。",
  "GREEN otherwise.": "其他情况判定为绿色。",
  "The Readiness Index is a secondary communication score averaged across classifiable domains. It is not a recovery percentage, fatigue probability or injury probability.":
    "训练准备状态指数是对可判定维度取平均后得到的辅助沟通分数，不是恢复百分比、疲劳概率或损伤概率。",
  "Safety override: chest pain, fainting / near fainting, fever / acute illness, acute injury preventing normal training, or unusual shortness of breath routes to STOP. This is conservative product routing, not a medical diagnosis.":
    "安全优先规则：胸痛、晕厥或濒临晕厥、发热或急性疾病、影响正常训练的急性损伤，以及异常气短，都会使系统判定为 STOP。这是审慎的产品分流规则，不构成医疗诊断。",
  "How today's training is chosen": "今日训练如何选择",
  "Safety": "安全",
  "Data Sufficiency": "数据充分性",
  "Training Goal": "训练目标",
  "Preferred Programme / Split": "偏好的计划／训练分化",
  "Weekly Training Exposure": "每周训练量",
  "Recent Completed Sessions": "近期已完成训练",
  "Local Soreness": "局部酸痛",
  "Overall Readiness": "整体训练准备状态",
  "Domain-specific Modifiers": "各维度调整因素",
  "Session Demand": "训练需求",
  "Primary + Alternatives + Avoid Today": "首选方案＋备选方案＋今日避免项",
  "Readiness primarily modifies session demand: Green → Normal; Amber → Reduced / autoregulated; Red → rest or lower-demand; STOP → no normal recommendation.":
    "训练准备状态主要调整训练需求：绿色 → 正常；黄色 → 降低需求／自我调节；红色 → 休息或低需求活动；STOP → 不提供常规训练建议。",
  "Training Load is calendar-based: mean daily session-RPE load across":
    "训练负荷按日历日计算：以下时间段的单次训练 RPE 日均负荷",
  "assessment date - 7 days through assessment date - 1 day": "评估日前第 7 天至前 1 天",
  "compared with": "与以下时间段比较",
  "assessment date - 28 days through assessment date - 8 days": "评估日前第 28 天至前 8 天",
  "Weekly exposure uses weighted working sets:": "每周训练量采用加权工作组数：",
  "For strength templates, normal-demand guidance is typically 1–3 RIR; reduced-demand guidance is 2–4 RIR with unnecessary failure avoided. These are practical product ranges, not validated readiness thresholds.":
    "对于力量训练模板，正常需求通常建议 1–3 RIR；降低需求时建议 2–4 RIR，并避免不必要的力竭。这些是实用产品范围，不是已验证的准备状态阈值。",
  "Example decision": "决策示例",
  "goal": "目标",
  "programme": "训练计划",
  "Body-part Split": "按部位分化",
  "today": "今日",
  "chest": "胸部",
  "yesterday": "昨天",
  "local soreness": "局部酸痛",
  "recommendation": "训练建议",
  "Goal favours resistance training; Back is below target; Chest is near target; Legs were trained recently at high effort; lower-body soreness is elevated; Green readiness supports normal session demand.":
    "训练目标偏向抗阻训练；背部训练量低于目标，胸部接近目标；下肢近期进行过高用力程度训练，且下肢酸痛偏高；绿色准备状态支持正常训练需求。",
  "What this system does not claim": "本系统不作出的声明",
  "It does not diagnose overtraining or medical fatigue.": "不诊断过度训练或医学意义上的疲劳。",
  "It does not predict injury or estimate an exact muscle-recovery percentage.": "不预测损伤，也不估计精确的肌肉恢复百分比。",
  "It does not guarantee optimal training or claim that a Green day is risk-free.": "不保证训练最优，也不声称绿色状态意味着零风险。",
  "It does not claim that HRV predicts today's performance with certainty.": "不声称 HRV 能确定地预测当日运动表现。",
  "It does not claim that its thresholds, domain weights or monitoring windows are prospectively validated.":
    "不声称阈值、维度权重或监测窗口经过前瞻性验证。",
  "It does not replace professional medical or coaching judgement.": "不替代专业医疗或教练判断。",
  "Bibliographic fields verified against PubMed, Europe PMC and Crossref (2026-09-16).":
    "书目信息已于 2026-09-16 对照 PubMed、Europe PMC 和 Crossref 核查。",
  "verified": "篇已核实",
  "Monitoring the athlete training response: subjective self-reported measures trump commonly used objective measures: a systematic review":
    "运动员训练响应监测：主观自评指标优于常用客观指标的系统综述",
  "Monitoring Athlete Training Loads: Consensus Statement": "运动员训练负荷监测：专家共识声明",
  "Session-RPE Method for Training Load Monitoring: Validity, Ecological Usefulness, and Influencing Factors":
    "基于单次训练 RPE 的负荷监测方法：效度、实际应用价值与影响因素",
  "Dose-response relationship between weekly resistance training volume and increases in muscle mass: A systematic review and meta-analysis":
    "每周抗阻训练量与肌肉量增加的剂量反应关系：系统综述与荟萃分析",
  "How many times per week should a muscle be trained to maximize muscle hypertrophy? A systematic review and meta-analysis of studies examining the effects of resistance training frequency":
    "肌群每周训练几次有利于最大化肌肥大？训练频率研究的系统综述与荟萃分析",
  "The Resistance Training Dose Response: Meta-Regressions Exploring the Effects of Weekly Volume and Frequency on Muscle Hypertrophy and Strength Gains":
    "抗阻训练剂量反应：每周训练量与频率对肌肥大及力量增长影响的荟萃回归",
  "Autoregulation in Resistance Training: Addressing the Inconsistencies": "抗阻训练中的自我调节：如何理解不一致的结果",
  "Auto-Regulation Method vs. Fixed-Loading Method in Maximum Strength Training for Athletes: A Systematic Review and Meta-Analysis":
    "运动员最大力量训练中的自我调节法与固定负荷法：系统综述与荟萃分析",
  "Influence of Resistance Training Proximity-to-Failure on Skeletal Muscle Hypertrophy: A Systematic Review with Meta-analysis":
    "抗阻训练接近力竭程度对骨骼肌肥大的影响：系统综述与荟萃分析",
  "Exploring the Dose-Response Relationship Between Estimated Resistance Training Proximity to Failure, Strength Gain, and Muscle Hypertrophy: A Series of Meta-Regressions":
    "估计的抗阻训练接近力竭程度与力量增长、肌肥大的剂量反应关系：系列荟萃回归",
  "Monitoring and adapting endurance training on the basis of heart rate variability monitored by wearable technologies: A systematic review with meta-analysis":
    "基于可穿戴设备测得的心率变异性监测并调整耐力训练：系统综述与荟萃分析",
  "Heart Rate Variability-Guided Training for Enhancing Cardiac-Vagal Modulation, Aerobic Fitness, and Endurance Performance: A Methodological Systematic Review with Meta-Analysis":
    "HRV 指导训练改善心脏迷走神经调节、有氧体能与耐力表现：方法学系统综述与荟萃分析",
  "Monitoring training status with HR measures: do all roads lead to Rome?":
    "用心率指标监测训练状态：不同方法能否达到相同目标？",
};
