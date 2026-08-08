import { NextResponse } from 'next/server';

interface ChatMessage {
  id: string;
  roomId: string;
  senderName: string;
  senderAvatar: string;
  senderRole?: string;
  text: string;
  attachmentUrl?: string;
  attachmentType?: 'image' | 'file';
  timestamp: string;
  isSelf?: boolean;
}

const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: 'm-1',
    roomId: 'room-ai-401',
    senderName: 'سارة علي',
    senderAvatar: '👩‍💻',
    senderRole: 'طالبة - المستوى الرابع',
    text: 'السلام عليكم يا شباب، هل حد معاه حل شيت الخوارزميات الجينية رقم 2؟',
    timestamp: '10:15 ص'
  },
  {
    id: 'm-2',
    roomId: 'room-ai-401',
    senderName: 'محمود الشريف',
    senderAvatar: '👨‍🎓',
    senderRole: 'طالب - المستوى الرابع',
    text: 'أهلاً سارة، الملف مرفوع في دفتر مادة الذكاء الاصطناعي في قسم الـ PDFs. تقدر تدخلي تنزليه.',
    timestamp: '10:18 ص'
  },
  {
    id: 'm-3',
    roomId: 'room-ai-401',
    senderName: 'أحمد حسن',
    senderAvatar: '👨‍💻',
    senderRole: 'أنت',
    text: 'تم رفع ملخص جديد ودليل دراسي شامل للمادة أيضاً، بالتوفيق للجميع! 🚀',
    timestamp: '10:22 ص',
    isSelf: true
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const roomId = searchParams.get('roomId') || 'room-ai-401';

  const filtered = MOCK_MESSAGES.filter(m => m.roomId === roomId);

  return NextResponse.json({
    success: true,
    roomId,
    messages: filtered,
    onlineCount: 28,
    typingUser: 'سارة علي تكتب الآن...'
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { roomId, text, attachmentUrl, attachmentType } = body;

    const newMessage: ChatMessage = {
      id: `m-${Date.now()}`,
      roomId: roomId || 'room-ai-401',
      senderName: 'أحمد حسن (أنت)',
      senderAvatar: '👨‍💻',
      senderRole: 'طالب',
      text: text || '',
      attachmentUrl,
      attachmentType,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      isSelf: true
    };

    MOCK_MESSAGES.push(newMessage);

    return NextResponse.json({
      success: true,
      message: 'تم إرسال الرسالة بنجاح',
      data: newMessage
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'حدث خطأ أثناء معالجة الطلب' }, { status: 400 });
  }
}
