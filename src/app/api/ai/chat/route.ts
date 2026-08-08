import { NextRequest, NextResponse } from 'next/server';
import { askAITutor } from '@/lib/ai/ai-provider';
import { TutorMode, StudentContext } from '@/lib/ai/prompts';
import { globalRAGInstance } from '@/lib/ai/rag';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      prompt,
      mode = 'university',
      studentContext,
      history = [],
      fileId,
      fileText,
      strictlyFileOnly = false
    } = body;

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: 'يرجى إدخال السؤال أو الاستفسار' },
        { status: 400 }
      );
    }

    let attachedContext = '';
    let citations: string[] = [];
    let markdownCitations: string[] = [];

    // Check if user is asking specifically about file contents or if file is selected
    const isAskingAboutFile = Boolean(fileId || fileText || strictlyFileOnly || prompt.includes('الملف') || prompt.includes('المحاضرة') || prompt.includes('الصفحة'));

    if (fileText) {
      attachedContext = fileText;
    } else if (fileId) {
      // Use RAG search & Anti-Hallucination
      const ragCheck = globalRAGInstance.getAntiHallucinationResponse(prompt, fileId);

      if (isAskingAboutFile && !ragCheck.safeToAnswer) {
        return NextResponse.json({
          success: true,
          mode,
          response: 'المعلومة غير موجودة في المصادر المرفوعة.',
          citations: [],
          markdownCitations: []
        });
      }

      attachedContext = ragCheck.context;
      const retrieval = globalRAGInstance.retrieveContext(prompt, fileId);
      citations = retrieval.citations;
      markdownCitations = retrieval.markdownCitations;
    }

    const aiResponse = await askAITutor({
      prompt,
      mode: mode as TutorMode,
      studentContext: studentContext as StudentContext,
      history,
      attachedContext
    });

    return NextResponse.json({
      success: true,
      mode,
      response: aiResponse,
      citations,
      markdownCitations
    });

  } catch (error) {
    console.error('AI Chat API Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء الاتصال بالمعلم الذكي' },
      { status: 500 }
    );
  }
}
