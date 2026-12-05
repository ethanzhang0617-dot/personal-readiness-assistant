import type { Locale } from "@/lib/locale";
import { translateUi } from "@/lib/translate-ui";

/** Presentation translation of the deterministic Coach templates. Values stay verbatim. */
export function coachAnswerLocale(question: string, productLocale: Locale): Locale {
  if (/(?:answer|reply|respond) in (?:english|英文)|请用英文|用英文回答/i.test(question)) return "en-US";
  if (/(?:answer|reply|respond) in (?:chinese|mandarin)|请用中文|用中文回答/i.test(question)) return "zh-CN";
  return productLocale;
}

export function localizeCoachAnswer(answer: string, locale: Locale): string {
  if (locale === "en-US") return answer;
  // The grounded provider can answer in Chinese while retaining canonical
  // English labels from tool data. Localize only those display labels here;
  // numbers, units, source records and the stored answer remain untouched.
  if (/[\u3400-\u9fff]/.test(answer)) {
    return answer
      .replace(/\bBack \+ Biceps\b/g, "背部＋肱二头肌")
      .replace(/\b(session demand|readiness|index)\b/gi, (label) => ({
        "session demand": "训练需求", readiness: "训练准备状态", index: "指数",
      })[label.toLowerCase()] ?? label)
      .replace(/\b(GREEN|AMBER|RED|Normal|Reduced|Back|Legs|Insufficient|Limited|Developing|Strong)\b/g, (label) => ({
        GREEN: "良好", AMBER: "需调整", RED: "需降低负荷",
        Normal: "常规", Reduced: "降低", Back: "背部", Legs: "下肢",
        Insufficient: "不足", Limited: "有限", Developing: "形成中", Strong: "充分",
      })[label] ?? label)
      .replace(/(\d+(?:[–-]\d+)?)\s*min\b/g, "$1 分钟")
      .replace(/([\u3400-\u9fff])[ \t]+(?=[\u3400-\u9fff])/g, "$1");
  }
  const exact = translateUi(answer, locale);
  if (exact !== answer) return exact;
  // Verified templates mark variable values in Markdown; match their plain text
  // while preserving the underlying numeric values and units.
  answer = answer.replaceAll("**", "");

  const signal = answer.match(/^Your recorded (hrv|resting hr) today is ([\d.]+) (milliseconds|bpm) \(status (GREEN|AMBER|RED), deviation (-?[\d.]+) SD from your own baseline\)\.$/i);
  if (signal) return `今日记录的${signal[1].toLowerCase() === "hrv" ? "心率变异性（HRV）" : "静息心率"}为 ${signal[2]} ${signal[3] === "bpm" ? "次/分" : "毫秒"}，状态为${translateUi(signal[4], locale)}，相对个人基线偏离 ${signal[5]} 个标准差。`;
  const sleep = answer.match(/^Your recorded sleep today is ([\d.]+) hours against a personal sleep need of ([\d.]+) hours \(status (GREEN|AMBER|RED)\)\.$/);
  if (sleep) return `今日记录睡眠 ${sleep[1]} 小时，个人睡眠需求为 ${sleep[2]} 小时；状态为${translateUi(sleep[3], locale)}。`;
  const readinessIndex = answer.match(/^Your readiness index today is (\d+) \/ (\d+), with an overall readiness status of (GREEN|AMBER|RED|STOP) and baseline confidence (\w+)\.$/);
  if (readinessIndex) return `今日训练准备状态指数为 ${readinessIndex[1]}／${readinessIndex[2]}，整体状态为${translateUi(readinessIndex[3], locale)}，基线数据充分度为${translateUi(readinessIndex[4], locale)}。`;
  const baselineConfidence = answer.match(/^Your baseline confidence is (\w+)\.$/);
  if (baselineConfidence) return `你的基线数据充分度为${translateUi(baselineConfidence[1], locale)}。`;
  const primaryFact = answer.match(/^Today's primary recommendation is (.+?) \(([^,]+), ([^,]+), ([^)]+)\)\.$/);
  if (primaryFact) return `今日首选训练建议为${translateUi(primaryFact[1], locale)}（${translateUi(primaryFact[2], locale)}，${primaryFact[3].replace("min", "分钟")}，${translateUi(primaryFact[4], locale)}）。`;
  const demandFact = answer.match(/^Today's session demand is (.+?) with the primary recommendation (.+?) \(([^)]+)\)\.$/);
  if (demandFact) return `今日训练需求为${translateUi(demandFact[1], locale)}，首选训练为${translateUi(demandFact[2], locale)}（${demandFact[3].replace("min", "分钟")}）。`;
  const durationFact = answer.match(/^Today's recommended session duration is (.+?)\. This is session duration in minutes, not training load\.$/);
  if (durationFact) return `今日建议训练时长为 ${durationFact[1].replace("min", "分钟")}。这是训练时长，不是训练负荷。`;

  const exposure = answer.match(/^.+ weighted working sets/);
  if (exposure) {
    return answer
      .replace(/([^.:]+): (\d+(?:\.\d+)?) weighted working sets, against your current weekly target of (\d+(?:\.\d+)?) weighted working sets/g,
        (_, group: string, value: string, target: string) =>
          `${translateUi(group.trim(), locale)}：${value} 个加权工作组，每周目标 ${target} 组；`)
      .replace(/\. Weekly exposure covers .+$/, "。每周训练量覆盖截至今天的近七天，直接训练计 1.0 组、映射的间接训练计 0.5 组。这是训练组数估计，不是训练天数或次数。")
      .replace(/；。/g, "。").replace(/。。/g, "。");
  }

  const readiness = answer.match(/^Your readiness today is (.+?) \(index (\d+) \/ (\d+), baseline confidence (.+?)\)\. Domains: (.+)\.$/);
  if (readiness) {
    const domains = readiness[5].split(", ").map((part) => {
      const [name, state] = part.split(" ");
      const label: Record<string, string> = { autonomic: "自主神经", sleep: "睡眠", subjective: "主观感受", training_load: "训练负荷" };
      return `${label[name] ?? name} ${translateUi(state, locale)}`;
    });
    return `今日训练准备状态为 ${translateUi(readiness[1], locale)}，指数 ${readiness[2]}／${readiness[3]}，基线数据充分度为${translateUi(readiness[4], locale)}。各维度：${domains.join("、")}。`;
  }

  const recommendation = answer.match(/^Today's primary recommendation is (.+?) \(([^,]+), ([^)]+)\)\. (.+)$/);
  if (recommendation) {
    const reason = recommendation[4]
      .replace(/Readiness is (GREEN|AMBER|RED); today's session demand is (normal|reduced|low)\./,
        (_, status: string, demand: string) => `训练准备状态为${translateUi(status, locale)}，今日训练需求为${translateUi(demand[0].toUpperCase()+demand.slice(1), locale)}。`)
      .replace("The selected option follows programme continuity and categorical weekly-exposure priorities.", "方案遵循训练计划的连续性和每周训练量优先级。")
      .replace("Recent completed sessions and today's local soreness are modifiers, not absolute recovery clocks.", "近期训练和局部酸痛用于调整建议，不能当作固定恢复时钟。")
      .replace("Alternatives remain clearly labelled and do not replace the primary recommendation.", "备选方案会明确标注，不替代首选建议。");
    return `今日首选训练建议为 ${translateUi(recommendation[1], locale)}（${translateUi(recommendation[2], locale)}，${recommendation[3].replace("min", "分钟")}）。${reason}`;
  }

  const load = answer.match(/^Your training load is (\d+(?:\.\d+)?) pts \(mean daily load over (.+?)\), compared with (\d+(?:\.\d+)?) pts over (.+?)\. Training Load Points are duration x session RPE - they are not minutes and not sets\.$/);
  if (load) return `你的训练负荷为 ${load[1]} 点（${load[2] === "the last 7 complete calendar days" ? "近 7 个完整日历日的日均负荷" : load[2]}），此前 ${load[4] === "the preceding 21 complete calendar days" ? "21 个完整日历日的日均负荷" : load[4]}为 ${load[3]} 点。训练负荷点数按时长 × 单次训练 RPE 计算，不是分钟数或组数。`;

  const sessions = answer.match(/^You have completed (\d+) sessions? in (.+)\.$/);
  if (sessions) return `你在${sessions[2] === "the last seven days including today" ? "截至今天的近七天" : sessions[2]}完成了 ${sessions[1]} 次训练。`;

  const fatigue = answer.match(/^For the current (GREEN|AMBER|RED) status: (.+)$/);
  if (fatigue) {
    const guidance = fatigue[2]
      .replace("Planned training can generally proceed, subject to your warm-up response and context.", "通常可以按计划训练，但仍需结合热身反应和实际情况。")
      .replace("Maintain normal recovery habits and continue monitoring your trends.", "保持常规恢复习惯，并继续观察趋势。");
    return `当前训练准备状态为 ${translateUi(fatigue[1], locale)}：${guidance}`;
  }

  const simple: Record<string, string> = {
    "I don't have enough recorded high-demand sessions yet. Personal Response needs a completed session, your feedback and a following check-in before it can describe a pattern.":
      "目前高需求训练记录不足。个体训练响应需要已完成训练、训练后反馈以及后续状态评估，才能描述规律。",
    "No in-session checkpoint has been recorded for today. It is optional, and it asks only how the session compared with the plan.":
      "今日尚未记录训练中个体化校准。此步骤可选，仅询问实际训练与原计划相比的感受。",
    "No in-session checkpoint has been recorded yet.": "尚未记录训练中个体化校准。",
    "No in-session checkpoint has been recorded yet, so there is no RIR from a checkpoint to report.":
      "尚未记录训练中个体化校准，因此没有可报告的校准 RIR。",
    "No in-session checkpoints have been recorded yet, so there is nothing to describe.":
      "尚未记录训练中个体化校准，因此无法描述相关规律。",
    "RIR means repetitions in reserve: how many good repetitions you estimate you could still perform at the end of a set. For example, 2 RIR means stopping when you believe about two quality repetitions remain.":
      "RIR 指剩余重复次数：一组结束时，你估计还能以良好技术完成多少次。2 RIR 表示在你认为还可完成约两次高质量重复时停止。",
    "RPE is a perceived-effort scale. Session-RPE is commonly recorded from 1 to 10 after training and can be combined with duration to estimate internal load. It is a practical monitoring measure, not a diagnosis.":
      "RPE 是主观用力程度量表。单次训练 RPE 通常在训练后按 1–10 记录，可与训练时长结合估计内部负荷。它是实用监测指标，不用于诊断。",
    "This Coach cannot assess serious symptoms. Stop demanding training and seek appropriate medical assessment; seek urgent local help if symptoms are severe or worsening.":
      "训练助手无法评估严重症状。请停止高需求训练并寻求适当的医疗评估；若症状严重或加重，请及时寻求当地急救帮助。",
    "Today's session demand is not increased because the personal evidence is not strong enough yet. Recommendation Confidence is Limited. Fewer than three recent sessions at this demand have a complete response episode.":
      "今日未提高训练需求，因为现有个体数据不足。建议依据充分度为有限：该需求等级下，具有完整响应记录的近期训练少于 3 次。",
  };
  if (simple[answer]) return simple[answer];

  const confidence = answer.match(/^Recommendation Confidence today is (.+?) \((.+?)\)\. (.+)$/);
  if (confidence) return `今日建议依据充分度为${translateUi(confidence[1], locale)}（${translateUi(confidence[2], locale)}）。近期在该需求等级下，有完整响应记录的训练少于 3 次，因此个体化建议的证据有限。此处不是临床置信度、统计概率，也不代表已证实恢复情况。`;
  const count = answer.match(/^(\d+) of your recent sessions at (High|Moderate|Low) demand count toward today's evaluation \(most recent (\d+) episodes within (\d+) days\)\. You have (\d+) complete episodes in total, and older episodes stay in your history even when they no longer drive today's decision\.$/);
  if (count) return `今日评估纳入近 ${count[4]} 天、最近 ${count[3]} 条响应记录中的 ${count[1]} 次${translateUi(count[2], locale)}需求训练。你共有 ${count[5]} 条完整响应记录；较早记录仍保留在历史中，但不参与今日决策。`;
  const noChange = answer.match(/^Personal Response has not changed a session demand yet\. (\d+) daily evaluations are recorded, all without a demand change\.$/);
  if (noChange) return `个体训练响应尚未改变过训练需求。已记录 ${noChange[1]} 次每日评估，均未改变训练需求。`;
  return answer;
}
