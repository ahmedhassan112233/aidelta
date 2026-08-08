import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Report, Post, Comment, FileModel, User } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('posts.moderate') && !admin.permissions.includes('comments.moderate') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح للوصول للرقابة' }, { status: 403 });
    }

    const reports = await Report.find().populate('reporterId').sort({ createdAt: -1 });
    const pendingPosts = await Post.find({ status: 'hidden' }).populate('authorId');
    const pendingFiles = await FileModel.find({ isBlocked: true }).populate('ownerId');

    return NextResponse.json({ reports, pendingPosts, pendingFiles });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const { reportId, action, adminNote } = await req.json(); // approve, hide, delete, warn_user, ban_user
    const report = await Report.findById(reportId);
    if (!report) return NextResponse.json({ error: 'البلاغ غير موجود' }, { status: 404 });

    if (action === 'resolve') {
      report.status = 'resolved';
      report.adminNote = adminNote || 'تم اتخاذ الإجراء المناسب';
      await report.save();
    } else if (action === 'dismiss') {
      report.status = 'dismissed';
      report.adminNote = adminNote || 'بلاغ غير صحيح';
      await report.save();
    }

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: `moderation.${action}`,
      target: `Report #${reportId}`
    });

    return NextResponse.json({ success: true, message: 'تم تحديث حالة البلاغ' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}