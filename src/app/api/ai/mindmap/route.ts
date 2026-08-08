import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      topic = 'الذكاء الاصطناعي وهياكل البيانات',
      content = ''
    } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    const prompt = `أنت مهندس خراط ذهنية أكاديمية (Mind Map Architect) باللغة العربية.
قم بتحويل الموضوع أو المستند المرفق (${topic}) إلى خريطة ذهنية هرمية منظمة بشكل بكتل شجرية JSON.
${content ? `المحتوى المرفق:
${content.slice(0, 2500)}` : ''}

قم بإرجاع JSON كائن شجري واحد فقط بهذه البنية:
{
  "id": "root",
  "label": "الموضوع الرئيسي",
  "type": "main",
  "description": "تعريف موجز للعنوان الرئيسي",
  "children": [
    {
      "id": "c1",
      "label": "المفهوم الفرعي الأول",
      "type": "concept",
      "description": "شرح المفهوم",
      "children": [
        {
          "id": "c1_1",
          "label": "مثال أو تعريف فرعي",
          "type": "detail",
          "description": "تفاصيل دقيقة أو كود"
        }
      ]
    }
  ]
}`;

    let mindmapData = null;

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
        const match = text.match(/\{[\s\S]*\}/);
        if (match) mindmapData = JSON.parse(match[0]);
      }
    }

    if (!mindmapData) {
      mindmapData = {
        id: 'root',
        label: topic,
        type: 'main',
        description: 'الهيكل الرئيسي للمادة والأقسام التعليمية المرتبطة بها',
        children: [
          {
            id: 'c1',
            label: 'هياكل البيانات الخطية (Linear Data Structures)',
            type: 'concept',
            description: 'العناصر متتالية تسلسلياً في الذاكرة',
            children: [
              {
                id: 'c1_1',
                label: 'المصفوفات (Arrays)',
                type: 'detail',
                description: 'حجم ثابت في الذاكرة وموقع متجاور، وصول O(1)'
              },
              {
                id: 'c1_2',
                label: 'القوائم المترابطة (Linked Lists)',
                type: 'detail',
                description: 'عناصر مرتبطة بمؤشرات Pointers، حجم ديناميكي'
              },
              {
                id: 'c1_3',
                label: 'المكدس والطابور (Stack & Queue)',
                type: 'detail',
                description: 'تطبيق LIFO و FIFO لإدارة العمليات'
              }
            ]
          },
          {
            id: 'c2',
            label: 'هياكل البيانات غير الخطية (Non-Linear Data Structures)',
            type: 'concept',
            description: 'تضم علاقات هرمية وتشعبية بين النقاط والعقد',
            children: [
              {
                id: 'c2_1',
                label: 'الأشجار الثنائية (Binary Trees)',
                type: 'detail',
                description: 'عقدة رئيسية Root مع تفريعين أيسر وأيمن'
              },
              {
                id: 'c2_2',
                label: 'الرسم البياني (Graphs)',
                type: 'detail',
                description: 'عقد Vertices وحواف Edges لتمثيل الشبكات'
              }
            ]
          }
        ]
      };
    }

    return NextResponse.json({
      success: true,
      mindmap: mindmapData
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
