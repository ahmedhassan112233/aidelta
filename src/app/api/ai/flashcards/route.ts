import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      sourceType = 'subject', // 'subject' | 'pdf' | 'notebook' | 'quiz_mistakes'
      sourceTitle = 'البرمجة وهياكل البيانات',
      cardCount = 8,
      content = ''
    } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    const prompt = `أنت نظام توليد بطاقات استذكار ذكي (Spaced Repetition Flashcards Generator) للطلاب الجامعيين باللغة العربية.
قم بإنشاء ${cardCount} بطاقة استذكار تعليمية من المصدر (${sourceType}: ${sourceTitle}).
${content ? `المحتوى المرجعي:
${content.slice(0, 2500)}` : ''}

قم بإرجاع الاستجابة بـ JSON مصفوفة فقط كما يلي:
[
  {
    "id": "card_1",
    "front": "السؤال أو المفهوم على وجه البطاقة الأمامي",
    "back": "الإجابة التفصيلية على ظهر البطاقة",
    "status": "New", // New | Learning | Known | Hard | Review
    "topic": "الموضوع المباشر",
    "sourceReference": "محاضرة 2"
  }
]`;

    let cards = [];

    if (apiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const match = text.match(/\\[[\s\S]*\\]/);
        if (match) cards = JSON.parse(match[0]);
      }
    }

    if (!cards || cards.length === 0) {
      const sampleCards = [
        {
          id: 'fc_1',
          front: 'ما هو المبدأ الأساسي للـ Stack مقارنة بالـ Queue؟',
          back: 'المكدس Stack يعمل بنظام LIFO (Last-In First-Out) بينما الطابور Queue يعمل بنظام FIFO (First-In First-Out).',
          status: 'New',
          topic: 'هياكل البيانات الأساسية',
          sourceReference: 'المحاضرة 1'
        },
        {
          id: 'fc_2',
          front: 'ما المقصود بـ Pointer في لغات البرمجة المتقدمة مثل C++؟',
          back: 'المؤشر Pointer هو متغير يخزن عنوان موقع في الذاكرة بدلاً من القيمة المباشرة.',
          status: 'Learning',
          topic: 'إدارة الذاكرة',
          sourceReference: 'المحاضرة 2'
        },
        {
          id: 'fc_3',
          front: 'ما هو الفرق بين الخوارزمية العودية والتكرارية؟',
          back: 'العودية تعتمد استدعاء الدالة لنفسها مع شرط توقف، والتكرارية تعتمد الحلقات مثل for/while.',
          status: 'Hard',
          topic: 'الاستدعاء الذاتي',
          sourceReference: 'المحاضرة 3'
        },
        {
          id: 'fc_4',
          front: 'ما معنى تعقيدية الوقت O(1)؟',
          back: 'تعني أن زمن تنفيذ العملية ثابت ولا يتأثر بحجم البيانات المدخلة Input Size.',
          status: 'Known',
          topic: 'تحليل الخوارزميات',
          sourceReference: 'المحاضرة 4'
        }
      ];

      for (let i = cards.length; i < cardCount; i++) {
        cards.push(sampleCards[i % sampleCards.length]);
      }
    }

    return NextResponse.json({
      success: true,
      flashcards: {
        title: `بطاقات تكرار متباعد: ${sourceTitle}`,
        totalCards: cards.length,
        cards
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
