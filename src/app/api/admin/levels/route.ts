import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Level } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const levels = await Level.find().populate('facultyId').sort({ levelNumber: 1 });
    return NextResponse.json({ levels });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('levels.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإضافة مستوى' }, { status: 403 });
    }

    const { name, levelNumber, facultyId } = await req.json();
    const level = await Level.create({ name, levelNumber, facultyId });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'level.create',
      target: level.name
    });

    return NextResponse.json({ success: true, level });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('levels.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل المستوى' }, { status: 403 });
    }

    const { levelId, name, levelNumber, status } = await req.json();
    const level = await Level.findByIdAndUpdate(levelId, { name, levelNumber, status }, { new: true });

    return NextResponse.json({ success: true, level });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('levels.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بحذف المستوى' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const levelId = searchParams.get('id');
    await Level.findByIdAndDelete(levelId);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}