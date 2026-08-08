// UniMind AI Structured Output Schema Validator & Safe JSON Repair Engine

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  repairedText?: string;
}

/**
 * Cleans Markdown backticks, strips trailing commas, fixes malformed quotes, and parses JSON.
 */
export function validateOrRepairJSON<T = any>(
  rawText: string,
  validatorFn?: (parsed: any) => boolean | { valid: boolean; errors?: string[]; data?: any }
): ValidationResult<T> {
  if (!rawText || typeof rawText !== "string") {
    return { success: false, error: "نص الاستجابة فارغ أو غير صحيح" };
  }

  // Step 1: Clean Markdown code blocks and outer whitespace
  let cleaned = rawText.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "");
  cleaned = cleaned.replace(/\s*```$/i, "");
  cleaned = cleaned.trim();

  // Find first { or [ and last } or ]
  const firstBrace = cleaned.indexOf("{");
  const firstBracket = cleaned.indexOf("[");
  let startIdx = -1;

  if (firstBrace !== -1 && firstBracket !== -1) {
    startIdx = Math.min(firstBrace, firstBracket);
  } else if (firstBrace !== -1) {
    startIdx = firstBrace;
  } else if (firstBracket !== -1) {
    startIdx = firstBracket;
  }

  if (startIdx !== -1) {
    const lastBrace = cleaned.lastIndexOf("}");
    const lastBracket = cleaned.lastIndexOf("]");
    const endIdx = Math.max(lastBrace, lastBracket);

    if (endIdx > startIdx) {
      cleaned = cleaned.substring(startIdx, endIdx + 1);
    }
  }

  // Step 2: Repair common JSON syntax flaws
  let repaired = cleaned
    // Strip trailing commas before closing braces/brackets
    .replace(/,\s*([}\]])/g, "$1")
    // Fix unescaped newlines inside strings
    .replace(/(?<=:\s*"[^"]*)\n(?=[^"]*")/g, "\\n")
    // Fix missing quotes on simple unquoted object keys
    .replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":');

  let parsed: any;
  try {
    parsed = JSON.parse(repaired);
  } catch (err1) {
    try {
      const secondaryRepair = repaired.replace(/'([^'\\]*(\\.[^'\\]*)*)'/g, '"$1"');
      parsed = JSON.parse(secondaryRepair);
      repaired = secondaryRepair;
    } catch (err2: any) {
      return {
        success: false,
        error: `فشل تحليل صيغة JSON: ${err2?.message || "صيغة غير متوافقة"}`,
        repairedText: repaired
      };
    }
  }

  // Step 3: Run custom schema validator if provided
  if (validatorFn) {
    const validationRes = validatorFn(parsed);
    if (typeof validationRes === "boolean") {
      if (!validationRes) {
        return { success: false, error: "الاستجابة لا تطابق الهيكل المطلوب", data: parsed, repairedText: repaired };
      }
    } else if (validationRes && typeof validationRes === "object") {
      if (!validationRes.valid) {
        const errStr = validationRes.errors ? validationRes.errors.join(", ") : "فشل التحقق من الهيكل";
        return { success: false, error: errStr, data: validationRes.data || parsed, repairedText: repaired };
      }
      if (validationRes.data) {
        parsed = validationRes.data;
      }
    }
  }

  return {
    success: true,
    data: parsed as T,
    repairedText: repaired
  };
}

/**
 * Quiz Schema Validator
 * Enforces MCQ options to be exactly 4 options, valid correctAnswer, explanation, difficulty, type.
 */
export function validateQuizSchema(data: any): { valid: boolean; errors: string[]; data?: any } {
  const errors: string[] = [];
  if (!data || typeof data !== "object") {
    return { valid: false, errors: ["بيانات الكويز ليست كائناً صحيحاً"] };
  }

  let questions = data.questions || data.items;
  if (!Array.isArray(questions) && Array.isArray(data)) {
    questions = data;
  }

  if (!Array.isArray(questions) || questions.length === 0) {
    return { valid: false, errors: ["قائمة الأسئلة فارغة أو غير موجودة"] };
  }

  const normalizedQuestions = questions.map((q: any, idx: number) => {
    const questionText = q.question || q.title || `سؤال ${idx + 1}`;
    const type = (q.type || "mcq").toLowerCase();
    const difficulty = (q.difficulty || data.difficulty || "medium").toLowerCase();
    const explanation = q.explanation || "لا يوجد شرح تفصيلي متاح.";
    const relatedTopic = q.relatedTopic || q.topic || "عام";

    let options: string[] = Array.isArray(q.options) ? q.options.map((o: any) => String(o).trim()) : [];

    if (type === "mcq" || type === "mixed") {
      // Ensure exactly 4 options for MCQ questions
      if (options.length < 4) {
        const defaultOptions = ["الخيار الأول", "الخيار الثاني", "الخيار الثالث", "الخيار الرابع"];
        while (options.length < 4) {
          options.push(defaultOptions[options.length]);
        }
      } else if (options.length > 4) {
        options = options.slice(0, 4);
      }
    } else if (type === "tf") {
      if (options.length !== 2) {
        options = ["صواب", "خطأ"];
      }
    }

    let correctAnswer = q.correctAnswer;
    if (correctAnswer === undefined || correctAnswer === null) {
      correctAnswer = options[0] || "الخيار الأول";
    } else if (typeof correctAnswer === "number") {
      correctAnswer = options[correctAnswer] || options[0] || "الخيار الأول";
    } else {
      correctAnswer = String(correctAnswer).trim();
    }

    return {
      id: q.id || idx + 1,
      question: questionText,
      type,
      options,
      correctAnswer,
      explanation,
      difficulty,
      relatedTopic
    };
  });

  return {
    valid: true,
    errors,
    data: {
      title: data.title || "اختبار أكاديمي ذكي",
      questions: normalizedQuestions
    }
  };
}

/**
 * Flashcards Schema Validator
 * Validates cards array with front/question, back/answer, and status.
 */
export function validateFlashcardsSchema(data: any): { valid: boolean; errors: string[]; data?: any } {
  if (!data || typeof data !== "object") {
    return { valid: false, errors: ["بيانات بطاقات الاستذكار ليست كائناً صحيحاً"] };
  }

  let cards = data.flashcards || data.cards || data.items;
  if (!Array.isArray(cards) && Array.isArray(data)) {
    cards = data;
  }

  if (!Array.isArray(cards) || cards.length === 0) {
    return { valid: false, errors: ["قائمة بطاقات الاستذكار فارغة"] };
  }

  const normalizedCards = cards.map((c: any, idx: number) => {
    const front = c.front || c.question || c.title || `مفهوم ${idx + 1}`;
    const back = c.back || c.answer || c.definition || "الشرح والتعريف غير متوفر.";
    const validStatuses = ["new", "learning", "known", "hard", "review"];
    const status = validStatuses.includes(c.status) ? c.status : "new";
    const topic = c.topic || "عام";

    return {
      id: c.id || idx + 1,
      front,
      back,
      status,
      topic
    };
  });

  return {
    valid: true,
    errors: [],
    data: {
      flashcards: normalizedCards
    }
  };
}

/**
 * MindMap Schema Validator
 * Validates hierarchical tree structure with id, label/topic, description/details, and children array.
 */
export function validateMindMapSchema(data: any): { valid: boolean; errors: string[]; data?: any } {
  if (!data || typeof data !== "object") {
    return { valid: false, errors: ["بيانات الخريطة الذهنية ليست كائناً صحيحاً"] };
  }

  function normalizeNode(node: any, defaultId: string): any {
    if (!node || typeof node !== "object") {
      return { id: defaultId, topic: "مفهوم رئيسي", details: "", children: [] };
    }

    const id = String(node.id || defaultId);
    const topic = node.topic || node.label || node.title || "مفهوم";
    const details = node.details || node.description || "";
    const rawChildren = Array.isArray(node.children) ? node.children : [];

    const children = rawChildren.map((child: any, idx: number) =>
      normalizeNode(child, `${id}-c${idx + 1}`)
    );

    return {
      id,
      topic,
      details,
      children
    };
  }

  const normalizedRoot = normalizeNode(data, "root");

  return {
    valid: true,
    errors: [],
    data: normalizedRoot
  };
}

/**
 * StudyPlan Schema Validator
 * Validates daily schedule, topics, duration, breaks, and quizzes.
 */
export function validateStudyPlanSchema(data: any): { valid: boolean; errors: string[]; data?: any } {
  if (!data || typeof data !== "object") {
    return { valid: false, errors: ["بيانات الخطة الدراسية ليست كائناً صحيحاً"] };
  }

  let schedule = data.schedule || data.days || data.items;
  if (!Array.isArray(schedule) && Array.isArray(data)) {
    schedule = data;
  }

  if (!Array.isArray(schedule) || schedule.length === 0) {
    return { valid: false, errors: ["قائمة الأيام والأجدول فارغة"] };
  }

  const normalizedSchedule = schedule.map((item: any, idx: number) => {
    const day = item.day || item.date || `اليوم ${idx + 1}`;
    const topics = Array.isArray(item.topics) ? item.topics.join(", ") : String(item.topics || item.subject || "مراجعة المادة");
    const duration = item.duration || "60 دقيقة";
    const breaks = item.breaks || "15 دقيقة راحة";
    const quizzes = item.quizzes || item.quiz || "اختبار تنشيطي مصغر";

    return {
      day,
      topics,
      duration,
      breaks,
      quizzes
    };
  });

  return {
    valid: true,
    errors: [],
    data: {
      title: data.title || "الخطة الدراسية التكيفية",
      schedule: normalizedSchedule
    }
  };
}
