import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Subject, Lecture, FileModel, Quiz } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const subjects = await Subject.find().populate('facultyId levelId').sort({ createdAt: -1 });
    return NextResponse.json({ subjects });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('subjects.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإضافة مادة' }, { status: 403 });
    }

    const { name, code, description, professor, facultyId, levelId, semester, coverImage } = await req.json();
    const subject = await Subject.create({ name, code, description, professor, facultyId, levelId, semester, coverImage });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'subject.create',
      target: subject.name
    });

    return NextResponse.json({ success: true, subject });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('subjects.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل المادة' }, { status: 403 });
    }

    const { subjectId, name, code, description, professor, facultyId, levelId, semester, status } = await req.json();
    const subject = await Subject.findByIdAndUpdate(subjectId, { name, code, description, professor, facultyId, levelId, semester, status }, { new: true });

    return NextResponse.json({ success: true, subject });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('subjects.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بحذف المادة' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const subjectId = searchParams.get('id');
    await Subject.findByIdAndDelete(subjectId);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}