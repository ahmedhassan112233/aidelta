import { NextRequest, NextResponse } from 'next/server';
import { generateStructuredSummary } from '@/lib/ai/ai-provider';
import { SummaryType, StudentContext } from '@/lib/ai/prompts';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, type = 'detailed', studentContext } = body;

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'يرجى تقديم النص أو اختيار المحاضرة المراد تلخيصها' },
        { status: 400 }
      );
    }

    const summaryResult = await generateStructuredSummary(
      text,
      type as SummaryType,
      studentContext as StudentContext
    );

    return NextResponse.json({
      success: true,
      summaryType: type,
      summary: summaryResult
    });
  } catch (error) {
    console.error('Summary API Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء إنشاء الملخص الأكاديمي' },
      { status: 500 }
    );
  }
}
