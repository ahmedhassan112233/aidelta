import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const feedType = searchParams.get('feedType') || 'personalized';
  const tag = searchParams.get('tag');

  // Sample Posts & Questions with personalization priorities
  let posts = [
    {
      id: 'post_1',
      author: { name: 'سارة أحمد', avatar: '👩‍🎓', university: 'جامعة القاهرة', faculty: 'الحاسبات والذكاء الاصطناعي' },
      type: 'question',
      title: 'كيف يمكن تنفيذ Recursion في لغة Python بدون Stack Overflow؟',
      content: 'أواجه مشكلة عند حساب الفاكتوريال لأرقام كبيرة، هل هناك طريقة لاستخدام Tail Call Optimization؟',
      subject: 'البرمجة وهيكلة البيانات',
      isEnrolledSubject: true,
      tags: ['Programming', 'Help'],
      isUnanswered: true,
      upvotes: 14,
      answersCount: 0,
      createdAt: 'منذ ساعتين'
    },
    {
      id: 'post_2',
      author: { name: 'عمر خالد', avatar: '👨‍🎓', university: 'جامعة عين شمس', faculty: 'الهندسة' },
      type: 'file_upload',
      title: 'ملف PDF ملخص محاضرة 4 - الخوارزميات ورسم الخرائط الذهنية',
      content: 'مرفق لكم تلخيص المحاضرة مع أمثلة التتبع الكودي المحلولة بالتفصيل.',
      subject: 'خوارزميات الذكاء الاصطناعي',
      isEnrolledSubject: true,
      tags: ['Exam', 'Assignment'],
      fileUrl: '/uploads/lecture_4_summary.pdf',
      fileName: 'lecture_4_summary.pdf',
      fileSize: '4.2 MB',
      upvotes: 32,
      answersCount: 5,
      createdAt: 'منذ 4 ساعات'
    },
    {
      id: 'post_3',
      author: { name: 'أحمد محمود Salem', avatar: '👨‍💻', university: 'جامعة المنصورة', faculty: 'الحاسبات' },
      type: 'question',
      title: 'ما الفرق بين B-Tree و B+ Tree في قواعد البيانات؟',
      content: 'محتاج توضيح مبسط بخصوص أماكن تخزين المراجع في الأوراق والـ Indexing.',
      subject: 'قواعد البيانات المتطورة',
      isEnrolledSubject: false,
      tags: ['Math', 'Help'],
      isUnanswered: false,
      upvotes: 8,
      answersCount: 3,
      createdAt: 'منذ 6 ساعات'
    }
  ];

  if (feedType === 'subjects') {
    posts = posts.filter(p => p.isEnrolledSubject);
  } else if (feedType === 'unanswered') {
    posts = posts.filter(p => p.isUnanswered);
  } else if (feedType === 'files') {
    posts = posts.filter(p => p.type === 'file_upload');
  }

  if (tag) {
    posts = posts.filter(p => p.tags.includes(tag));
  }

  return NextResponse.json({ success: true, posts });
}

export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ 
    success: true, 
    message: 'تم نشر المشاركة بنجاح في مجتمع الكلية',
    post: { id: 'post_' + Date.now(), ...body, createdAt: 'الآن' }
  });
}
