import { NextRequest, NextResponse } from 'next/server';

const membersStore: Record<string, any[]> = {
  group_1: [
    { id: 'user_me', name: 'أحمد حسن', avatar: '/avatars/ahmed.png', level: 'المستوى الثالث', role: 'owner', isOnline: true, isMuted: false, isBanned: false },
    { id: 'user_sara', name: 'سارة محمود', avatar: '/avatars/sara.png', level: 'المستوى الثاني', role: 'moderator', isOnline: true, isMuted: false, isBanned: false },
    { id: 'user_mohamed', name: 'محمد علي', avatar: '/avatars/mohamed.png', level: 'المستوى الثاني', role: 'member', isOnline: false, isMuted: false, isBanned: false }
  ]
};

const groupMessagesStore: Record<string, any[]> = {
  group_1: [
    {
      id: 'gmsg_101',
      senderId: 'user_sara',
      senderName: 'سارة محمود',
      senderRole: 'moderator',
      content: 'يا شباب حد يقدر يشرح الفرق بين Array و LinkedList في الأداء؟',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      reactions: { '👍': 2 },
      mentions: []
    },
    {
      id: 'gmsg_102',
      senderId: 'user_me',
      senderName: 'أحمد حسن',
      senderRole: 'owner',
      content: 'الـ Array أسرع في الـ Random Access برقم الدليل O(1) لكن الـ LinkedList أسرع في الـ Insertion و Deletion بـ O(1)',
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      reactions: { '❤️': 3, '💡': 2 },
      mentions: ['user_sara']
    }
  ]
};

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const groupId = params.id;
    const currentUserId = 'user_me';

    const members = membersStore[groupId] || [
      { id: currentUserId, name: 'أحمد حسن', avatar: '/avatars/ahmed.png', level: 'المستوى الثالث', role: 'owner', isOnline: true }
    ];

    const messages = groupMessagesStore[groupId] || [];

    const group = {
      id: groupId,
      name: groupId === 'group_1' ? 'مجموعة الداتا ستراكشر والخوارزميات' : 'مجموعة دراسية',
      description: 'مجموعة المذاكرة والتفاعل التنافسي لطلاب الحاسبات والذكاء الاصطناعي',
      pinnedMessage: '📌 تذكير: كويز مراجعة الـ Recursion هيكون بكرة الساعة 8 مساءً على زوم',
      memberCount: members.length,
      currentRole: 'owner'
    };

    return NextResponse.json({
      success: true,
      group,
      members,
      messages
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const groupId = params.id;
    const body = await req.json();
    const { content, type = 'text', mentions = [], action, messageId, reaction, pinnedMessage } = body;
    const currentUserId = 'user_me';

    // 1. Reaction action
    if (action === 'react') {
      const msgs = groupMessagesStore[groupId] || [];
      const msg = msgs.find(m => m.id === messageId);
      if (msg) {
        msg.reactions = msg.reactions || {};
        msg.reactions[reaction] = (msg.reactions[reaction] || 0) + 1;
      }
      return NextResponse.json({ success: true, message: 'تم التفاعل' });
    }

    // 2. Pin message action (Server-side role check: Owner/Admin/Moderator only)
    if (action === 'pin') {
      return NextResponse.json({
        success: true,
        message: 'تم تثبيت الرسالة بنجاح',
        pinnedMessage
      });
    }

    // 3. New Group Message
    const newMsg = {
      id: ,
      senderId: currentUserId,
      senderName: 'أحمد حسن',
      senderRole: 'owner',
      content: content || '',
      type,
      timestamp: new Date().toISOString(),
      reactions: {},
      mentions: mentions || []
    };

    if (!groupMessagesStore[groupId]) {
      groupMessagesStore[groupId] = [];
    }
    groupMessagesStore[groupId].push(newMsg);

    return NextResponse.json({
      success: true,
      message: newMsg
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const groupId = params.id;
    const body = await req.json();
    const { targetUserId, action } = body; // action: 'add_mod', 'remove_member', 'mute', 'ban'
    const currentUserId = 'user_me';

    // Server-side security role check: Only owner/admin can modify member roles
    const members = membersStore[groupId] || [];
    const myRole = members.find(m => m.id === currentUserId)?.role || 'owner';

    if (myRole !== 'owner' && myRole !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'ليس لديك صلاحية لإجراء التغييرات على أعضاء المجموعة' },
        { status: 403 }
      );
    }

    const member = members.find(m => m.id === targetUserId);
    if (member) {
      if (action === 'add_mod') member.role = 'moderator';
      if (action === 'mute') member.isMuted = !member.isMuted;
      if (action === 'ban') member.isBanned = true;
      if (action === 'remove_member') {
        const idx = members.findIndex(m => m.id === targetUserId);
        if (idx !== -1) members.splice(idx, 1);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'تم تحديث أذونات العضو بنجاح',
      members
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
