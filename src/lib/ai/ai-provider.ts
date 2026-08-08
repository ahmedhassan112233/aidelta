import { generateGeminiContent, ChatMessage } from './gemini';
import { StudentContext, TutorMode, SummaryType, SYSTEM_PROMPTS } from './prompts';

export interface AIRequestOptions {
  prompt: string;
  mode?: TutorMode;
  summaryType?: SummaryType;
  studentContext?: StudentContext;
  history?: ChatMessage[];
  attachedContext?: string;
  provider?: 'gemini' | 'openai' | 'fallback';
}

export async function askAITutor(options: AIRequestOptions): Promise<string> {
  const mode = options.mode || 'university';
  return generateGeminiContent(
    options.prompt,
    mode,
    options.studentContext,
    options.history || [],
    options.attachedContext
  );
}

export async function generateStructuredSummary(
  text: string,
  type: SummaryType = 'detailed',
  studentContext?: StudentContext
): Promise<string> {
  const promptInstruction = SYSTEM_PROMPTS.taskPrompts.summarize(type);
  const fullPrompt = `${promptInstruction}\n\n[النص والمحتوى المخصص للتلخيص]:\n${text}`;

  return generateGeminiContent(fullPrompt, 'university', studentContext);
}

export * from './ai-gateway';
