import { connectDB } from '@/lib/db';
import AIErrorLog from '@/models/AIErrorLog';

export interface LogErrorParams {
  userId?: string;
  feature: string;
  model?: string;
  statusCode?: number;
  errorMessage: string;
  rawError?: any;
}

export async function logAIError(params: LogErrorParams) {
  try {
    await connectDB();
    const safeErrorMsg = params.errorMessage || 'Unknown Gemini API Error';
    const rawStr = typeof params.rawError === 'string' 
      ? params.rawError 
      : JSON.stringify(params.rawError || {});

    const log = await AIErrorLog.create({
      userId: params.userId || undefined,
      feature: params.feature || 'ai_chat',
      model: params.model || 'gemini-1.5-flash',
      statusCode: params.statusCode || 500,
      errorMessage: safeErrorMsg,
      rawError: rawStr.substring(0, 1000), // cap length
      status: 'unresolved'
    });

    console.error(`[AI ERROR LOGGED]: ${params.feature} (${params.statusCode || 500}) - ${safeErrorMsg}`);
    return log;
  } catch (err) {
    console.error('[FAILED TO LOG AI ERROR]:', err);
    return null;
  }
}
