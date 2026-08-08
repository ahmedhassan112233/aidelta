import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Conversation, Message, User } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const canAudit = admin.isSuperAdmin || admin.permissions.includes('chat.audit');

    const totalConversations = await Conversation.countDocuments();
    const messagesToday = await Message.countDocuments({
      createdAt: { $gte: new Date(new Date().setHours(0,0,0,0)) }
    });
    const activeChatUsers = await Message.distinct('senderId').then(s => s.length);

    let sampleMessages: any[] = [];
    if (canAudit) {
      // Only allowed if user has explicit `chat.audit` permission
      sampleMessages = await Message.find().populate('senderId').sort({ createdAt: -1 }).limit(20);
    }

    return NextResponse.json({
      canAudit,
      stats: {
        totalConversations,
        messagesToday,
        activeChatUsers
      },
      sampleMessages
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}