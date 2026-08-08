import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      subject = 'البرمجة وهياكل البيانات',
      topic = 'عام',
      questionCount = 10,
      difficulty = 'Mixed',
      questionType = 'Mixed',
      weakTopics = [],
      masteredTopics = [],
      pdfContent = ''
    } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    // Construct prompt for Gemini API with adaptive weighting rules
    const prompt = `أنت نظام توليد اختبارات ذكي للتطبيقات التعليمية الجامعية باللغة العربية.
قم بإنشاء اختبار تكيفي متكامل بالمواصفات التالية:
- المادة/الموضوع: ${subject} - ${topic}
- عدد الأسئلة المطلوبة: ${questionCount}
- مستوى الصعوبة: ${difficulty}
- نوع الأسئلة: ${questionType}
- الموضوعات الضعيفة للطالب (ركز عليها بنسبة 65% من الأسئلة): ${weakTopics.join(', ') || 'لا يوجد، وزع بالتساوي'}
- الموضوعات المتقنة للطالب (قلل نسبة الأسئلة فيها إلى 15%): ${masteredTopics.join(', ') || 'لا يوجد'}
${pdfContent ? `محتوى المصدر المرفق:
${pdfContent.slice(0, 3000)}` : ''}

قم بإرجاع الاستجابة على شكل JSON فقط بالمصفوفة التالية دون أي نص إضافي:
[
  {
    "id": "q1",
    "questionText": "نص السؤال هنا...",
    "options": ["الخيار أ", "الخيار ب", "الخيار ج", "الخيار د"],
    "correctAnswer": "الخيار أ",
    "explanation": {
      "whyCorrect": "الشرح التفصيلي لسبب صحة الإجابة...",
      "whyWrongPattern": "ملاحظة حول الأخطاء الشائعة في الخيارات الأخرى..."
    },
    "topic": "اسم الموضوع المرتبط بالسؤال",
    "difficulty": "Easy | Medium | Hard",
    "questionType": "MCQ | True/False | Short Answer",
    "sourceReference": "المحاضرة 3 - صفحة 12"
  }
]`;

    let generatedQuestions = [];

    if (apiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      );

      if (res.ok) {
        const data = await res.json();
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonMatch = responseText.match(/\\[[\s\S]*\\]/);
        if (jsonMatch) {
          generatedQuestions = JSON.parse(jsonMatch[0]);
        }
      }
    }

    // Fallback adaptive question generator if API key is missing or response parsing fails
    if (!generatedQuestions || generatedQuestions.length === 0) {
      const mockTopics = weakTopics.length > 0 ? weakTopics : [topic, 'القوائم المترابطة (Linked Lists)', 'المكدس والترتيب (Stack & Queue)', 'الأشجار (Trees)'];
      
      for (let i = 1; i <= Math.min(questionCount, 50); i++) {
        const currentTopic = mockTopics[(i - 1) % mockTopics.length];
        const isWeak = weakTopics.includes(currentTopic);
        
        generatedQuestions.push({
          id: `q_${i}`,
          questionText: `السؤال ${i}: ما هو المفتاح الأساسي في موضوع ${currentTopic} وكيف يتم تطبيقه في برنامج ${subject}؟`,
          options: [
            `الخيار الأول: التتبع الخطي للعناصر في ${currentTopic}`,
            `الخيار الثاني: تخصيص الذاكرة الديناميكية المؤشرة`,
            `الخيار الثالث: الموازنة الشجرية المعقدة`,
            `الخيار الرابع: الاستدعاء الذاتي بدون شرط توقف`
          ],
          correctAnswer: `الخيار الثاني: تخصيص الذاكرة الديناميكية المؤشرة`,
          explanation: {
            whyCorrect: `الإجابة صحيحة لأن مفهوم ${currentTopic} يعتمد بشكل رئيسي على إدارة الذاكرة الديناميكية لضمان سرعة الوصول والتنفيذ.`,
            whyWrongPattern: `الخيارات الأخرى تمثل مفاهيم خاطئة شائعة ترتبط بتركيب البيانات الخطي المباشر أو الاستدعاء اللانهائي.`
          },
          topic: currentTopic,
          difficulty: isWeak ? 'Hard' : (i % 2 === 0 ? 'Medium' : 'Easy'),
          questionType: questionType === 'Mixed' ? (i % 3 === 0 ? 'True/False' : (i % 4 === 0 ? 'Short Answer' : 'MCQ')) : questionType,
          sourceReference: `المحاضرة ${(i % 5) + 1} - صفحة ${i * 3 + 2}`
        });
      }
    }

    return NextResponse.json({
      success: true,
      quiz: {
        title: `اختبار تكيفي في ${subject} - ${topic}`,
        questionCount: generatedQuestions.length,
        difficulty,
        weakTopicsTargeted: weakTopics,
        questions: generatedQuestions
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
