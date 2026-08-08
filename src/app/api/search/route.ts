import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'All';

  const mockResults = [
    {
      id: 'res_1',
      title: 'أحمد حسن سالم',
      type: 'Students',
      description: 'طالب في جامعة المنصورة - كلية الذكاء الاصطناعي (المستوى الرابع)',
      url: '/profile/user_1'
    },
    {
      id: 'res_2',
      title: 'محاضرة Data Structures & Algorithms - Trees',
      type: 'Files',
      description: 'ملف PDF شامل يشرح Binary Search Trees والـ Heap Memory',
      url: '/files/file_1'
    },
    {
      id: 'res_3',
      title: 'مش فاهم مفهوم الـ Recursion في البرمجة',
      type: 'Questions',
      description: 'سؤال يتعلق بقواعد الـ Base Case في C++ وتفادي Stack Overflow',
      url: '/questions/q1'
    },
    {
      id: 'res_4',
      title: 'اختبار شير شامل في مادة الذكاء الاصطناعي (AI Basics)',
      type: 'Quizzes',
      description: 'اختبار MCQ مكون من 15 سؤالاً تغطي الـ Search Algorithms',
      url: '/quizzes/quiz_1'
    },
    {
      id: 'res_5',
      title: 'جامعة المنصورة',
      type: 'Universities',
      description: 'كلية الذكاء الاصطناعي وكلية الحاسبات والمعلومات',
      url: '/universities/uni_1'
    }
  ];

  const filtered = mockResults.filter(r => {
    const matchesQ = !q || r.title.toLowerCase().includes(q.toLowerCase()) || r.description.toLowerCase().includes(q.toLowerCase());
    const matchesCat = category === 'All' || r.type === category;
    return matchesQ && matchesCat;
  });

  return NextResponse.json({
    query: q,
    category,
    total: filtered.length,
    results: filtered
  });
}
