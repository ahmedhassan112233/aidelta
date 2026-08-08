import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { FileModel } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('files.moderate') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإدارة الملفات' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type') || '';
    const query: any = {};
    if (type) query.fileType = type;

    const files = await FileModel.find(query).populate('ownerId subjectId').sort({ createdAt: -1 });
    return NextResponse.json({ files });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('files.moderate') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل الملفات' }, { status: 403 });
    }

    const { fileId, action, subjectId, isBlocked } = await req.json();
    const fileItem = await FileModel.findById(fileId);
    if (!fileItem) return NextResponse.json({ error: 'الملف غير موجود' }, { status: 404 });

    if (action === 'toggle_block') {
      fileItem.isBlocked = !fileItem.isBlocked;
      await fileItem.save();
    } else if (action === 'change_subject' && subjectId) {
      fileItem.subjectId = subjectId;
      await fileItem.save();
    }

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: `files.${action}`,
      target: `File #${fileId}`
    });

    return NextResponse.json({ success: true, message: 'تم تعديل بيانات الملف بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('files.moderate') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بحذف الملفات' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const fileId = searchParams.get('id');
    await FileModel.findByIdAndDelete(fileId);

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'file.delete',
      target: `File #${fileId}`
    });

    return NextResponse.json({ success: true, message: 'تم حذف الملف' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}