import { UI_ZH } from "@/lib/ui-zh";
import type { Locale } from "@/lib/locale";

const dateMonths: Record<string, number> = {
  Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
  Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12,
};

/** Display-only translation. Backend identifiers and athlete data never change. */
export function translateUi(source: string, locale: Locale): string {
  if (locale === "en-US") return source;
  const exact = UI_ZH[source];
  if (exact !== undefined) return exact;
  const apiError = source.match(/^The API responded with (\d{3})\.$/);
  if (apiError) return `API 请求失败（${apiError[1]}）。`;
  const anatomy = source.match(/^(.+) \((left|right)\)$/);
  if (anatomy && UI_ZH[anatomy[1]]) return `${UI_ZH[anatomy[1]]}（${UI_ZH[anatomy[2]]}）`;
  const sorenessLabel = source.match(/^(.+) soreness$/);
  if (sorenessLabel && UI_ZH[sorenessLabel[1]]) return `${UI_ZH[sorenessLabel[1]]}酸痛程度`;
  const setLabel = source.match(/^(.+) (actual sets|weekly target)$/);
  if (setLabel && UI_ZH[setLabel[1]]) return `${UI_ZH[setLabel[1]]}${setLabel[2] === "actual sets" ? "实际完成组数" : "每周目标组数"}`;
  const readinessAria = source.match(/^Readiness (\d+) out of (\d+)\. (.+)\.$/);
  if (readinessAria) return `训练准备状态 ${readinessAria[1]}／${readinessAria[2]}；${translateUi(readinessAria[3], locale)}。`;
  const trendAria = source.match(/^Trend over (\d+) check-ins, latest (.+)$/);
  if (trendAria) return `最近 ${trendAria[1]} 次状态评估的趋势，最新值 ${trendAria[2]}`;
  const nextSleep = source.match(/^, sleep (\d+(?:\.\d+)?) h$/);
  if (nextSleep) return `，睡眠 ${nextSleep[1]} 小时`;
  const nextHrv = source.match(/^, HRV (\d+(?:\.\d+)?) ms$/);
  if (nextHrv) return `，HRV ${nextHrv[1]} 毫秒`;
  const scientificRange = source.match(/^([<>]=?\s*-?\d+(?:\.\d+)?) to ([<>]=?\s*-?\d+(?:\.\d+)?)$/);
  if (scientificRange) return `${scientificRange[1]} 至 ${scientificRange[2]}`;
  const sourceCount = source.match(/^Checked (\d+) verified source(?:s)?$/);
  if (sourceCount) return `已核对 ${sourceCount[1]} 个已验证来源`;
  const extraSources = source.match(/^· \+(\d+) more$/);
  if (extraSources) return `· 另有 ${extraSources[1]} 个`;
  if (source.includes(" · ")) {
    const parts = source.split(" · ");
    if (parts.every((part) => UI_ZH[part])) return parts.map((part) => UI_ZH[part]).join(" · ");
  }
  const workingSets = source.match(/^(.+): (\d+(?:\.\d+)?) weighted working sets$/);
  if (workingSets) return `${translateUi(workingSets[1], locale)}：${workingSets[2]} 个加权工作组`;
  const loggedSession = source.match(/^Logged (.+) · (\d+(?:\.\d+)?) pts\.$/);
  if (loggedSession) return `已记录${translateUi(loggedSession[1], locale)}训练，训练负荷 ${loggedSession[2]} 点。`;
  const belowTarget = source.match(/^(\d+) muscle groups? below this week's target\.$/);
  if (belowTarget) return `有 ${belowTarget[1]} 个肌群尚未达到本周目标。`;
  const feedbackPrompt = source.match(/^(.+) · Three quick answers\. We compare them with your next check-in\.$/);
  if (feedbackPrompt) return `${translateUi(feedbackPrompt[1], locale)}：回答三个简短问题，之后会与下一次每日评估比较。`;
  const weeklyTarget = source.match(/^, against your current weekly target of (\d+(?:\.\d+)?) weighted working sets(.*)$/);
  if (weeklyTarget) return `，当前每周目标为 ${weeklyTarget[1]} 个加权工作组${weeklyTarget[2] ? "。" + translateUi(weeklyTarget[2].replace(/^\.\s*/, ""), locale) : ""}`;
  const readinessDetail = source.match(/^\(index (\d+) \/ (\d+), baseline confidence (\w+)\)\. Domains: (.+)\.$/);
  if (readinessDetail) {
    const domains = readinessDetail[4].replaceAll("autonomic", "自主神经").replaceAll("sleep", "睡眠")
      .replaceAll("subjective", "主观感受").replaceAll("training_load", "训练负荷")
      .replaceAll("AMBER", "需关注").replaceAll("GREEN", "良好").replaceAll("RED", "优先恢复");
    return `（指数 ${readinessDetail[1]}／${readinessDetail[2]}，基线数据充分度 ${translateUi(readinessDetail[3], locale)}）。各维度：${domains}。`;
  }
  const shortDate = source.match(/^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/);
  if (shortDate) return `${dateMonths[shortDate[2]]}月${shortDate[1]}日`;
  const setsBelow = source.match(/^(\d+(?:\.\d+)?) sets? below target$/);
  if (setsBelow) return `低于目标 ${setsBelow[1]} 组`;
  const baseline = source.match(/^Baseline (\d+(?:\.\d+)?)(?: (bpm|h))?$/);
  if (baseline) return `基线 ${baseline[1]}${baseline[2] === "bpm" ? " 次/分" : baseline[2] === "h" ? " 小时" : ""}`;
  const heartRate = source.match(/^(\d+(?:\.\d+)?) bpm$/);
  if (heartRate) return `${heartRate[1]} 次/分`;
  const hourValue = source.match(/^(\d+(?:\.\d+)?) (hours|h)$/);
  if (hourValue) return `${hourValue[1]} 小时`;
  const exercise = source.match(/^(.+): (\d+) sets × (.+)$/);
  if (exercise) return `${translateUi(exercise[1], locale)}：${exercise[2]} 组 × ${exercise[3].replace(/ · /, " 次 · ")}`;
  const relevantDemand = source.match(/^(\d+) relevant sessions? at (High|Moderate|Low) demand$/);
  if (relevantDemand) return `${translateUi(relevantDemand[2], locale)}需求训练下有 ${relevantDemand[1]} 次相关记录`;
  const quantity = source.match(/^(\d+(?:\.\d+)?) (items?|charts?|questions?|sessions?|days?|hours?|sets?|muscle groups?|recorded factors?|verified|completed|relevant sessions?)$/i);
  if (quantity) {
    const units: Record<string, string> = {
      item: "项", items: "项", chart: "张图表", charts: "张图表", question: "个问题", questions: "个问题",
      session: "次训练", sessions: "次训练", day: "天", days: "天", hour: "小时", hours: "小时",
      set: "组", sets: "组", "muscle group": "个肌群", "muscle groups": "个肌群",
      "recorded factor": "项记录因素", "recorded factors": "项记录因素", verified: "项已核实",
      completed: "次已完成", "relevant session": "次相关训练", "relevant sessions": "次相关训练",
    };
    return `${quantity[1]} ${units[quantity[2].toLowerCase()] ?? quantity[2]}`;
  }
  const compound = source.match(/^(Normal|Reduced|Green|Amber|Red) · (.+)$/);
  if (compound) return `${translateUi(compound[1], locale)} · ${translateUi(compound[2], locale).replace(/ min\b/g, " 分钟")}`;
  if (/^\d+(?:\.\d+)? pts · last 7 days$/.test(source)) return source.replace("pts · last 7 days", "负荷点 · 近 7 天");
  if (/^\d+(?:\.\d+)? min$/.test(source)) return source.replace(" min", " 分钟");
  if (/^· \d+(?:\.\d+)? min$/.test(source)) return source.replace(" min", " 分钟");
  if (/^· \d+(?:\.\d+)? sets$/.test(source)) return source.replace(" sets", " 组");
  if (/^RPE \d+$/.test(source)) return source;
  return source;
}

type TextRecord = { source: string; rendered: string };
const originals = new WeakMap<Text, TextRecord>();
const attributeOriginals = new WeakMap<Element, Map<string, TextRecord>>();
const ATTRIBUTES = ["placeholder", "aria-label", "title", "alt"];

function localizeTextNode(node: Text, locale: Locale): void {
  if (node.parentElement?.closest("script,style,noscript,code,pre,[data-no-translate]")) return;
  const value = node.textContent ?? "";
  let record = originals.get(node);
  if (!record || value !== record.rendered) {
    record = { source: value, rendered: value };
    originals.set(node, record);
  }
  const match = record.source.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!match) return;
  const translated = match[1] + translateUi(match[2], locale) + match[3];
  if (translated !== value) node.textContent = translated;
  record.rendered = translated;
}

function localizeAttributes(element: Element, locale: Locale): void {
  let records = attributeOriginals.get(element);
  if (!records) {
    records = new Map();
    attributeOriginals.set(element, records);
  }
  for (const name of ATTRIBUTES) {
    const value = element.getAttribute(name);
    if (value === null) continue;
    let record = records.get(name);
    if (!record || value !== record.rendered) {
      record = { source: value, rendered: value };
      records.set(name, record);
    }
    const translated = translateUi(record.source, locale);
    if (translated !== value) element.setAttribute(name, translated);
    record.rendered = translated;
  }
}

export function localizeDocument(locale: Locale): void {
  const root = document.documentElement;
  root.lang = locale;
  document.title = translateUi("Adaptive Training Decision System", locale);
  if (!document.body) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let current: Node | null = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) localizeTextNode(current as Text, locale);
    else if (current.nodeType === Node.ELEMENT_NODE) localizeAttributes(current as Element, locale);
    current = walker.nextNode();
  }
}
