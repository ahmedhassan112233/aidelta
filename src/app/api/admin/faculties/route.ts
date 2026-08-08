import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Faculty, Subject } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const faculties = await Faculty.find().populate('universityId').sort({ createdAt: -1 });
    return NextResponse.json({ faculties });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('faculties.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإضافة كلية' }, { status: 403 });
    }

    const { name, universityId, description } = await req.json();
    if (!name || !universityId) return NextResponse.json({ error: 'اسم الكلية والجامعة مطلوبان' }, { status: 400 });

    const faculty = await Faculty.create({ name, universityId, description });
    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'faculty.create',
      target: faculty.name
    });

    return NextResponse.json({ success: true, faculty });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('faculties.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل الكلية' }, { status: 403 });
    }

    const { facultyId, name, universityId, description, status, transferSubjectId, newFacultyId } = await req.json();

    if (transferSubjectId && newFacultyId) {
      await Subject.findByIdAndUpdate(transferSubjectId, { facultyId: newFacultyId });
      await recordAuditLog({
        adminId: admin.id,
        adminUsername: admin.username,
        action: 'faculty.transfer_subject',
        target: `Subject #${transferSubjectId} to Faculty #${newFacultyId}`
      });
      return NextResponse.json({ success: true, message: 'تم نقل المادة إلى الكلية الجديدة بنجاح' });
    }

    const faculty = await Faculty.findByIdAndUpdate(facultyId, { name, universityId, description, status }, { new: true });
    return NextResponse.json({ success: true, faculty });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('faculties.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بحذف الكلية' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const facultyId = searchParams.get('id');
    await Faculty.findByIdAndDelete(facultyId);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}