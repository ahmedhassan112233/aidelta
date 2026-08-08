import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Announcement } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const announcements = await Announcement.find().sort({ isPinned: -1, createdAt: -1 });
    return NextResponse.json({ announcements });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('settings.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإضافة إعلان' }, { status: 403 });
    }

    const { title, content, isPinned } = await req.json();
    const announcement = await Announcement.create({ title, content, isPinned });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'announcement.create',
      target: title
    });

    return NextResponse.json({ success: true, announcement });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('settings.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    await Announcement.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}