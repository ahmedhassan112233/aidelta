import { NextResponse } from 'next/server';
import { getUserMemory, updateMemoryFromQuizResult } from '@/lib/ai/memory';
import connectDB from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'demo_user_id';
    const subjectName = searchParams.get('subject') || undefined;

    await connectDB();
    const memory = await getUserMemory(userId);

    if (!memory) {
      return NextResponse.json({ error: 'لم يتم العثور على سجل الذاكرة' }, { status: 404 });
    }

    let weakTopics = memory.weakTopics;
    if (subjectName) {
      weakTopics = weakTopics.filter((wt) =>
        wt.subjectName.toLowerCase().includes(subjectName.toLowerCase())
      );
    }

    // Build Diagnostic Analysis Output
    const diagnosticBreakdown = weakTopics.map((wt) => {
      const suggestedLecture = getSuggestedLecture(wt.topic, wt.subjectName);
      return {
        topic: wt.topic,
        subjectName: wt.subjectName,
        accuracyRate: wt.accuracyRate,
        errorCount: wt.errorCount,
        totalAttempted: wt.totalAttempted,
        reason: wt.reason || `أنت ضعيف في ${wt.topic} لأنك أخطأت في ${wt.errorCount} من ${wt.totalAttempted} سؤالاً.`,
        recommendedPath: [
          {
            step: 1,
            type: 'LECTURE',
            title: `راجع المحاضرة: ${suggestedLecture}`,
            description: `افتح سلايدات ومحاضرة ${suggestedLecture} وركّز على الجزء الأساسي المكتوب في ${wt.topic}.`,
            actionUrl: `/study-room?topic=${encodeURIComponent(wt.topic)}&mode=quick_review`,
          },
          {
            step: 2,
            type: 'SUMMARY',
            title: 'قراءة الملخص السريع (Quick Summary)',
            description: 'استخرج الملخص السريع والمصطلحات الأساسية للدرس عبر المعلم الذكي.',
            actionUrl: `/study-room?action=summary&topic=${encodeURIComponent(wt.topic)}`,
          },
          {
            step: 3,
            type: 'FLASHCARDS',
            title: 'مراجعة 15 بطاقة استذكار (Flashcards)',
            description: 'ثبّت المفاهيم والتعاريف الأساسية عبر كروت التقليب المتباعدة.',
            actionUrl: `/study-room?action=flashcards&topic=${encodeURIComponent(wt.topic)}`,
          },
          {
            step: 4,
            type: 'PRACTICE_QUIZ',
            title: 'حل 10 أسئلة تدريبية مخصصة',
            description: 'أكمل اختباراً مكثفاً مركزاً على موضوع الضعف لقياس التحسن.',
            actionUrl: `/quizzes/generate?topic=${encodeURIComponent(wt.topic)}&count=10&difficulty=Easy`,
          },
          {
            step: 5,
            type: 'RETEST',
            title: 'إعادة الاختبار والتقييم النهائي (Re-test)',
            description: 'تجاوز نسبة 80% لتأكيد إتقان الموضوع ونقله إلى موضوعات التميز.',
            actionUrl: `/quizzes/generate?topic=${encodeURIComponent(wt.topic)}&count=10&difficulty=Medium`,
          },
        ],
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        userId,
        weakTopicsCount: weakTopics.length,
        masteredTopicsCount: memory.masteredTopics.length,
        studyHabits: memory.studyHabits,
        diagnostics: diagnosticBreakdown,
        masteredTopics: memory.masteredTopics,
        notesForAI: memory.notesForAI,
      },
    });
  } catch (error: any) {
    console.error('Error in weakness-analysis GET:', error);
    return NextResponse.json({ error: error.message || 'حدث خطأ أثناء تحليل نقاط الضعف' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, quizTitle, subjectName, score, totalQuestions, topicBreakdown } = body;

    if (!userId || score === undefined || !totalQuestions) {
      return NextResponse.json({ error: 'البيانات الأساسية ناقصة' }, { status: 400 });
    }

    await connectDB();
    const updatedMemory = await updateMemoryFromQuizResult(userId, {
      quizTitle: quizTitle || 'اختبار تقييمي',
      subjectName: subjectName || 'عام',
      score: Number(score),
      totalQuestions: Number(totalQuestions),
      topicBreakdown: topicBreakdown || [],
    });

    return NextResponse.json({
      success: true,
      message: 'تم تحديث ذاكرة الطالب وتحليل نقاط الضعف بنجاح',
      memory: updatedMemory,
    });
  } catch (error: any) {
    console.error('Error in weakness-analysis POST:', error);
    return NextResponse.json({ error: error.message || 'حدث خطأ أثناء معالجة التحليل' }, { status: 500 });
  }
}

function getSuggestedLecture(topic: string, subject: string): string {
  if (topic.includes('Tree') || topic.includes('Traversal')) return 'المحاضرة 5: الأشجار وطرق المرور (Trees & Binary Traversal)';
  if (topic.includes('Recursion') || topic.includes('Stack')) return 'المحاضرة 4: التتبع الرجعي والذاكرة (Recursion & Call Stack)';
  if (topic.includes('Graph')) return 'المحاضرة 8: الرسوم البيانية والخوارزميات (Graph Theory)';
  if (topic.includes('Array') || topic.includes('List')) return 'المحاضرة 2: المصفوفات القوائم الموصولة (Arrays & Linked Lists)';
  return `محاضرة ${topic} - ${subject}`;
}
