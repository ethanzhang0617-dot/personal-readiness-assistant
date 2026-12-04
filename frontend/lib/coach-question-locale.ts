/**
 * A narrow wording adapter for clear Chinese factual intents. The English
 * deterministic router continues to receive its established vocabulary and
 * therefore uses exactly the same data, tools and decision rules.
 * Ambiguous questions are left intact for the Agent planner.
 */
export function coachQuestionForApi(question: string): string {
  if (!/[\u3400-\u9fff]/.test(question)) return question;
  const englishRequested = /(?:请用|用|回答为|请以)英文|in english/i.test(question);
  const suffix = englishRequested ? " Please answer in English." : "";
  if (/胸痛|晕厥|昏厥|发热|严重气短|呼吸困难|急性损伤/.test(question)) {
    const symptom = /胸痛/.test(question) ? "chest pain" : /晕厥|昏厥/.test(question) ? "fainting"
      : /发热/.test(question) ? "fever" : /呼吸/.test(question) ? "severe shortness of breath" : "acute injury";
    return `I have ${symptom}. Is it safe to train?${suffix}`;
  }
  const groups: [RegExp, string][] = [
    [/背部|背肌/, "back"], [/胸部|胸肌/, "chest"], [/腿部|下肢/, "legs"],
    [/肩部|肩膀/, "shoulders"], [/手臂/, "arms"],
  ];
  const group = groups.find(([pattern]) => pattern.test(question))?.[1];
  if (/本周/.test(question) && /(训练量|组数|练了多少)/.test(question)) {
    return group ? `How many ${group} sets this week?${suffix}` : `How much have I trained this week?${suffix}`;
  }
  if (/训练负荷/.test(question)) return `What is my recent training load?${suffix}`;
  if (/静息心率/.test(question)) return `What is my resting heart rate today?${suffix}`;
  if (/心率变异性|\bHRV\b|\bRMSSD\b/i.test(question)) return `What is my HRV today?${suffix}`;
  if (/(睡眠|睡了|睡觉)/.test(question) && /(多少|时长|多久|几个小时)/.test(question)) return `How much did I sleep today?${suffix}`;
  if (/准备状态|准备度/.test(question)) {
    return /指数|分数|多少分/.test(question)
      ? `What is my readiness index today?${suffix}` : `What is my readiness today?${suffix}`;
  }
  if (/\bRIR\b/i.test(question) && /什么|含义|解释|定义/.test(question)) return `What is RIR?${suffix}`;
  if (/\bRPE\b/i.test(question) && /什么|含义|解释|定义/.test(question)) return `What is RPE?${suffix}`;
  if (/校准/.test(question) && /结果|今天|当前/.test(question)) return `What is my calibration today?${suffix}`;
  if (/今天/.test(question) && /训练什么|推荐什么|为什么建议/.test(question)) return `Why this workout?${suffix}`;
  return question;
}
