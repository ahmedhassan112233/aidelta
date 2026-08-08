import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Notification } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const notifications = await Notification.find().sort({ createdAt: -1 });
    return NextResponse.json({ notifications });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('notifications.send') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإرسال إشعارات' }, { status: 403 });
    }

    const { targetType, targetId, title, message, link, priority, isScheduled, scheduledAt } = await req.json();
    const notification = await Notification.create({
      targetType,
      targetId,
      title,
      message,
      link,
      priority: priority || 'medium',
      isScheduled: !!isScheduled,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      isSent: !isScheduled
    });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'notification.send',
      target: title
    });

    return NextResponse.json({ success: true, notification });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}