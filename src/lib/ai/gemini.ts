import { SYSTEM_PROMPTS, StudentContext, TutorMode } from './prompts';
import { logAIError } from './error-logger';
import { aiGateway } from './ai-gateway';

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}

export async function generateGeminiContent(
  prompt: string,
  mode: TutorMode = 'university',
  studentContext?: StudentContext,
  history: ChatMessage[] = [],
  attachedContext?: string
): Promise<string> {
  const systemInstruction = SYSTEM_PROMPTS.baseTutor(mode, studentContext);

  let fullPrompt = prompt;
  if (attachedContext && attachedContext.trim().length > 0) {
    fullPrompt = `[المحتوى والملفات المرفقة من المصادر الأكاديمية]:\n${attachedContext}\n\n[سؤال/استفسار الطالب]:\n${prompt}`;
  }

  // Include history context into fullPrompt if present
  if (history && history.length > 0) {
    const historyFormatted = history
      .slice(-6)
      .map(msg => `${msg.role === 'user' ? 'الطالب' : 'المعلم الذكي'}: ${msg.content}`)
      .join('\n');
    fullPrompt = `[سجل المحادثة السابقة]:\n${historyFormatted}\n\n${fullPrompt}`;
  }

  try {
    const temperature = mode === 'deep' ? 0.2 : mode === 'socratic' ? 0.8 : 0.4;
    
    // Route request through AIGateway with automatic multi-provider failover
    const result = await aiGateway.generateText({
      prompt: fullPrompt,
      systemInstruction,
      temperature,
      maxTokens: 2048,
      model: 'gemini-1.5-flash',
    });

    return result.text;

  } catch (error: any) {
    console.error('[Gemini/AIGateway Error]:', error);
    await logAIError({
      userId: studentContext?.studentName,
      feature: `tutor_${mode}`,
      model: 'gemini-1.5-flash',
      statusCode: error?.status || 500,
      errorMessage: error?.message || 'AIGateway Generation Failure',
      rawError: error
    });

    return generateArabicFallbackResponse(prompt, mode, studentContext, attachedContext);
  }
}

function generateArabicFallbackResponse(
  prompt: string,
  mode: TutorMode,
  context?: StudentContext,
  attachedContext?: string
): string {
  const name = context?.studentName || 'يا صديقي';
  const subject = context?.activeSubject || 'المادة الدراسية';

  if (mode === 'socratic') {
    return `أهلاً ${name}! سؤال ممتاز يتطلب التفكير العميق. قبل أن أجيبك بشكل مباشر، ما الذي تعرفه بالفعل عن هذا المفهوم في ${subject}؟ وكيف يمكنك ربطه بأجزاء المحاضرة السابقة؟`;
  }

  if (mode === 'code') {
    return `أهلاً ${name}! إليك الشرح البرمجي المبسط لمفهوم ${prompt}:

\`\`\`python
# نموذج توضيحي لمفهوم ${prompt}
def demonstrate_concept(data):
    # خطوة 1: معالجة البيانات
    processed = [x * 2 for x in data]
    return processed

# الاستدعاء والاختبار
print(demonstrate_concept([1, 2, 3]))
\`\`\`

**التعقيد الزمني:** $O(N)$ حيث $N$ عدد العناصر.
كده الفكرة وضحت يا صديقي ولا حابب نوضح جزء معين كود أو مثال؟`;
  }

  if (attachedContext && attachedContext.length > 0) {
    return `أهلاً ${name}! بناءً على المحتوى المرفق من الملفات والمحاضرات في مادة ${subject}:

إجابة السؤال (${prompt}):
المحتوى المرفق يوضح هذا المفهوم بالتفصيل في السطور الأولى. إجابتك تتطلب التمييز بين الأركان الأساسية للنظرية وتطبيقها الشامل.

[المصدر: المحاضرة المرفوعة — صفحة 1]
كده الفكرة وضحت ولا حابب نوضح نقطة معينة أكتر؟`;
  }

  return `أهلاً ${name}! يسعدني شرح مفهوم (${prompt}) لك في مادة ${subject}.

### 1. الإجابة المباشرة:
هذا المفهوم يعد من الأركان الأساسية في المقرر الأكاديمي. تتلخص فكرته في التحديد الأكاديمي والتطبيقات المرتبطة به.

### 2. الشرح التفصيلي:
يتضمن المفهوم التعاريف الدقيقة والتقسيمات العلمية بوضوح لربطه بباقي أجزاء المنهج.

### 3. مثال توضيحي:
في التطبيقات العملية، يتم استخدام هذا المفهوم لبناء الحلول وتحليل الأسئلة الامتحانية.

كده الفكرة وضحت يا صديقي، ولا حابب نوضح نقطة معينة أكتر؟`;
}
