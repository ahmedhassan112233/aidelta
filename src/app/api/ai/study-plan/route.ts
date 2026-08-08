import { NextRequest, NextResponse } from 'next/server';
import { generateAIStudyPlan } from '@/lib/ai/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { examDate, subjects, level, availableHoursPerDay = 4, goals } = body;

    if (!subjects || !Array.isArray(subjects) || subjects.length === 0) {
      return NextResponse.json(
        { success: false, message: 'يرجى إدخال قائمة المواد الدراسية' },
        { status: 400 }
      );
    }

    const studyPlan = await generateAIStudyPlan({
      examDate: examDate || new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      subjects,
      level,
      availableHoursPerDay: Number(availableHoursPerDay),
      goals
    });

    return NextResponse.json({
      success: true,
      studyPlan
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: 'حدث خطأ أثناء بناء الخطة الدراسية', error: error.message },
      { status: 500 }
    );
  }
}
