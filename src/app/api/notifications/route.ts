import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const mockNotifications = [
    {
      id: 'n1',
      category: 'Social',
      title: 'إعجاب جديد على منشورك',
      message: 'قام أحمد حسن بسلسلة الإعجاب على منشورك في مجتمع كليّة الذكاء الاصطناعي.',
      time: 'منذ 10 دقائق',
      isRead: false
    },
    {
      id: 'n2',
      category: 'Study',
      title: '🔥 تذكير الحفاظ على الـ Study Streak',
      message: 'بقيت لك ساعة واحدة لاستكمال جلسة المذاكرة اليومية والحفاظ على سلسلة 7 أيام متتالية!',
      time: 'منذ ساعتين',
      isRead: false
    },
    {
      id: 'n3',
      category: 'AI',
      title: 'إجابة جديدة من المعلم الذكي',
      message: 'قام الذكاء الاصطناعي بتوليد إجابة مفصلة واستشهاد مصادري لسؤالك في مادة Recursion.',
      time: 'منذ 3 ساعات',
      isRead: true
    },
    {
      id: 'n4',
      category: 'Quiz',
      title: 'نتيجة اختبار جديدة',
      message: 'حصلت على 92% في كويز Data Structures وشارات التميز الأكاديمي!',
      time: 'منذ يوم واحد',
      isRead: true
    }
  ];

  const smartReminders = [
    {
      id: 'sr1',
      topic: 'امتحان الميدتيرم لمادة Data Structures',
      daysLeft: 4,
      recommendedAction: 'راجِع ملخص الأشجار Trees واعمل كويز تجريبي مكون من 15 سؤالاً.'
    }
  ];

  return NextResponse.json({
    notifications: mockNotifications,
    smartReminders
  });
}

export async function PATCH(req: Request) {
  return NextResponse.json({ message: 'تم تحديث حالة الإشعارات بنجاح' });
}
