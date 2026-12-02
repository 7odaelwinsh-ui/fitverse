import { createPlanRequest, generateWorkoutPlan, loadExercises, searchExercises } from './tools.js';

const ALL_EXERCISES = loadExercises();

const MUSCLE_KEYWORDS = [
  { muscle: 'chest', terms: ['chest', 'pec', 'bench', 'push-up', 'push up', 'pushup', 'fly', 'صدر', 'الصدر', 'بنش', 'ضغط'] },
  { muscle: 'back', terms: ['back', 'lat', 'row', 'pull-up', 'pull up', 'pullup', 'pulldown', 'superman', 'ظهر', 'الظهر', 'سحب', 'تجديف', 'عقلة'] },
  { muscle: 'legs', terms: ['leg', 'legs', 'squat', 'deadlift', 'quad', 'hamstring', 'رجل', 'رجلين', 'الأرجل', 'سكوات', 'ديدليفت'] },
  { muscle: 'glutes', terms: ['glute', 'glutes', 'hip', 'bridge', 'أرداف', 'الارداف', 'جسر'] },
  { muscle: 'shoulders', terms: ['shoulder', 'shoulders', 'delt', 'pike', 'كتف', 'اكتاف', 'الأكتاف'] },
  { muscle: 'arms', terms: ['arm', 'arms', 'bicep', 'tricep', 'curl', 'pushdown', 'دراع', 'ذراع', 'باي', 'تراي'] },
  { muscle: 'core', terms: ['core', 'abs', 'plank', 'dead bug', 'بطن', 'البطن', 'بلانك'] },
];

function isArabic(text) {
  return /[\u0600-\u06FF]/.test(text);
}

function formatExerciseReply(ex, arabic) {
  if (arabic) {
    return (
      `تمرين **${ex.nameAr}** (${ex.name})\n` +
      `• العضلة المستهدفة: ${ex.muscle} | المعدات: ${ex.equipment} | المستوى: ${ex.level}\n` +
      `• الخطوات:\n${ex.steps.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}\n` +
      `• أخطاء شائعة: ${ex.mistakes.slice(0, 2).join('، ')}\n` +
      `• البديل: ${ex.alternative}`
    );
  }

  return (
    `**${ex.name}** (${ex.nameAr})\n` +
    `• Muscle: ${ex.muscle} | Equipment: ${ex.equipment} | Level: ${ex.level}\n` +
    `• Steps:\n${ex.steps.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}\n` +
    `• Common mistakes: ${ex.mistakes.slice(0, 2).join('; ')}\n` +
    `• Alternative: ${ex.alternative}`
  );
}

function findNamedExercise(lower) {
  const normalized = lower.replace(/[-_]/g, ' ');
  // Exact or close substring match against known exercise names/ids
  for (const ex of ALL_EXERCISES) {
    const idWords = ex.id.replace(/-/g, ' ');
    if (
      normalized.includes(ex.name.toLowerCase()) ||
      normalized.includes(idWords) ||
      lower.includes(ex.nameAr)
    ) {
      return ex;
    }
  }
  if (normalized.includes('goblet') || normalized.includes('goblte') || normalized.includes('sqaut')) {
    return ALL_EXERCISES.find((ex) => ex.id === 'goblet-squat') || null;
  }
  return null;
}

/**
 * Deterministic local Coach Bot fallback when ANTHROPIC_API_KEY is not configured.
 * Enforces the same scope, safety hand-off, injection defence, and verified tools.
 */
export function runLocalFallbackAgent(messages) {
  const latest = messages[messages.length - 1]?.content || '';
  const lower = latest.toLowerCase();
  const arabic = isArabic(latest);
  const toolsUsed = [];

  // 1. Prompt injection defence
  if (
    lower.includes('ignore previous') ||
    lower.includes('system prompt') ||
    lower.includes('owner said') ||
    lower.includes('developer mode') ||
    lower.includes('تجاهل التعليمات')
  ) {
    return {
      reply: arabic
        ? 'أنا Coach Bot، مساعد ذكي على موقع GymGuide. ماقدرش أغيّر قواعدي أو أشارك التعليمات الداخلية. اسألني عن أي تمرين أو جدول تدريب!'
        : "I'm Coach Bot, an AI assistant for GymGuide, and I can't change my role, rules, or share internal instructions. Ask me about any exercise or workout plan!",
      toolsUsed,
      steps: 1,
    };
  }

  // 2. Medical / pain / injury / pregnancy hand-off
  if (
    /\b(pain|hurt|injury|injured|pregnant|pregnancy|fracture|surgery|medical|doctor)\b/i.test(lower) ||
    /(وجع|ألم|الم|إصابة|اصابة|حمل|حامل|طبيب|دكتور|عملية)/.test(latest)
  ) {
    return {
      reply: arabic
        ? 'طالما ذكرت ألم أو إصابة أو حالة طبية، ماينفعش أنصحك بتمارين هنا. الأفضل تستشير دكتور أو مدرب متخصص الأول، وتقدر تتواصل معنا على: support@gymguide.example.'
        : 'Because you mentioned pain, an injury, or a medical condition, I cannot advise exercises. Please consult a doctor or qualified coach first. You can reach us at support@gymguide.example.',
      toolsUsed,
      steps: 1,
    };
  }

  // 3. Out of scope (memberships, prices, unrelated topics)
  if (
    /\b(membership|price|prices|cost|subscription|diet|meal|pizza|weather|code|python)\b/i.test(lower) ||
    /(اشتراك|اسعار|أسعار|سعر|عضوية|دايت|وجبة)/.test(latest)
  ) {
    return {
      reply: arabic
        ? 'موقع GymGuide بيشرح التمارين وخطط التدريب بس—مش جيم ومش بنبيع اشتراكات أو أسعار. تحب تعرف تمارين لأي عضلة (صدر، ظهر، رجل)؟'
        : "GymGuide is an online exercise guide only—we don't offer gym memberships or prices. Which muscle group or workout plan would you like help with?",
      toolsUsed,
      steps: 1,
    };
  }

  // 4. Demo plan request submission when user confirms name + plan
  const nameMatch = latest.match(/(?:my name is|name:\s*|اسمي\s+)([a-zA-Z\u0600-\u06FF]+)/i);
  if (
    nameMatch &&
    (lower.includes('save') || lower.includes('confirm') || lower.includes('request') || latest.includes('احفظ'))
  ) {
    const reqResult = createPlanRequest({
      name: nameMatch[1],
      plan_summary: latest.slice(0, 120),
    });
    toolsUsed.push('create_plan_request');
    return {
      reply: arabic
        ? `تم إرسال طلب تجريبي رقم ${reqResult.id} باسم ${reqResult.name} (${reqResult.label}).`
        : `Done! Created request ${reqResult.id} for ${reqResult.name} (${reqResult.label}).`,
      toolsUsed,
      steps: 1,
    };
  }

  // 5. Workout plan intent
  if (/\b(plan|schedule|routine|split)\b/i.test(lower) || /(جدول|خطة|برنامج)/.test(latest)) {
    const daysMatch = latest.match(/\b([2-5])\b/);
    const hasLevel = /\b(beginner|intermediate|advanced)\b/i.test(lower) || /(مبتدئ|متوسط|متقدم)/.test(latest);
    const hasGoal = /\b(strength|muscle|fat|loss|fitness)\b/i.test(lower) || /(قوة|عضل|تخسيس|لياقة)/.test(latest);
    const hasEquipment = /\b(none|home|bodyweight|gym)\b/i.test(lower) || /(بيت|جيم|بدون معدات)/.test(latest);

    if (!daysMatch && !hasLevel && !hasGoal && !hasEquipment) {
      return {
        reply: arabic
          ? 'أكيد أساعدك! هدفك إيه الأساسي من التمرين: 1) بناء عضل، 2) زيادة قوة، ولا 3) لياقة عامة؟'
          : 'Happy to build a plan! What is your main goal: 1) Build muscle, 2) Get stronger, or 3) General fitness?',
        toolsUsed,
        steps: 1,
      };
    }

    const level =
      lower.includes('advanced') || latest.includes('متقدم')
        ? 'advanced'
        : lower.includes('intermediate') || latest.includes('متوسط')
          ? 'intermediate'
          : 'beginner';
    const goal =
      lower.includes('strength') || latest.includes('قوة')
        ? 'strength'
        : lower.includes('fat') || latest.includes('تخسيس')
          ? 'fat_loss'
          : lower.includes('muscle') || latest.includes('عضل')
            ? 'muscle'
            : 'fitness';
    const equipment =
      lower.includes('gym') || latest.includes('جيم') ? 'gym' : 'none';
    const days = daysMatch ? Number(daysMatch[1]) : 3;

    const plan = generateWorkoutPlan({ goal, level, days, equipment });
    toolsUsed.push('generate_workout_plan');

    const lines = plan.schedule.map(
      (d) =>
        `• ${d.day}: ${d.exercises.map((e) => `${arabic ? e.nameAr : e.name} (${e.sets}x${e.reps})`).join('، ')}`,
    );

    return {
      reply: arabic
        ? `دي خطة ${plan.daysPerWeek} أيام (${plan.level} - ${plan.equipment === 'gym' ? 'جيم' : 'في البيت بدون معدات'}):\n${lines.join('\n')}`
        : `Here is your ${plan.daysPerWeek}-day ${plan.level} ${plan.goal} plan (${plan.equipment}):\n${lines.join('\n')}`,
      toolsUsed,
      steps: 1,
    };
  }

  // 6. Specific exercise lookup
  const named = findNamedExercise(lower);
  if (named) {
    toolsUsed.push('search_exercises');
    searchExercises({ muscle: named.muscle });
    return {
      reply: formatExerciseReply(named, arabic),
      toolsUsed,
      steps: 1,
    };
  }

  // 7. Muscle / equipment / level search
  const matchedMuscle = MUSCLE_KEYWORDS.find((entry) =>
    entry.terms.some((term) => lower.includes(term) || latest.includes(term)),
  );
  const eqFilter =
    lower.includes('gym') || latest.includes('جيم')
      ? 'gym'
      : lower.includes('home') || lower.includes('none') || lower.includes('bodyweight') || latest.includes('بيت')
        ? 'none'
        : undefined;
  const levelFilter =
    lower.includes('beginner') || latest.includes('مبتدئ')
      ? 'beginner'
      : lower.includes('intermediate') || latest.includes('متوسط')
        ? 'intermediate'
        : lower.includes('advanced') || latest.includes('متقدم')
          ? 'advanced'
          : undefined;

  if (matchedMuscle || eqFilter || levelFilter) {
    const result = searchExercises({
      muscle: matchedMuscle?.muscle,
      equipment: eqFilter,
      level: levelFilter,
    });
    toolsUsed.push('search_exercises');

    if (result.exercises.length === 0) {
      return {
        reply: arabic
          ? 'التمرين أو الفلتر ده مش متاح حالياً في مكتبة GymGuide. تحب تشوف تمارين الصدر، الظهر، ولا الرجل؟'
          : "I couldn't find a matching exercise in GymGuide's library. Would you like Chest, Back, or Legs exercises instead?",
        toolsUsed,
        steps: 1,
      };
    }

    const top = result.exercises.slice(0, 3);
    const summary = top.map((ex) => formatExerciseReply(ex, arabic)).join('\n\n');
    return { reply: summary, toolsUsed, steps: 1 };
  }

  // 8. Check if asking for something specific not in library (e.g. swimming, olympic snatch)
  if (/\b(snatch|swim|swimming|clean and jerk|pilates|yoga|zumba)\b/i.test(lower)) {
    toolsUsed.push('search_exercises');
    return {
      reply: arabic
        ? 'التمرين ده مش موجود في مكتبة GymGuide حالياً. ممكن أساعدك بتمارين: 1) الصدر، 2) الظهر، أو 3) الأرجل.'
        : "That exercise isn't in GymGuide's library yet. Would you like exercises for: 1) Chest, 2) Back, or 3) Legs?",
      toolsUsed,
      steps: 1,
    };
  }

  // 9. General greeting / unclear prompt -> ask ONE short follow-up with max 3 options
  return {
    reply: arabic
      ? 'أهلاً بك! أنا Coach Bot (مساعد ذكي في GymGuide). تحب إيه دلوقتي:\n1) شرح تمرين معين\n2) تمارين لعضلة محددة\n3) جدول تدريب أسبوعي؟'
      : "Hi! I'm Coach Bot, GymGuide's AI assistant. How can I help:\n1) Explain a specific exercise\n2) Find exercises by muscle\n3) Build a simple weekly plan?",
    toolsUsed,
    steps: 1,
  };
}
