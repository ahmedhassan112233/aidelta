import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { University, Faculty } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const universities = await University.find().sort({ createdAt: -1 });
    return NextResponse.json({ universities });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('universities.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإضافة جامعة' }, { status: 403 });
    }

    const { name, logo, description, website, location } = await req.json();
    if (!name) return NextResponse.json({ error: 'اسم الجامعة مطلوب' }, { status: 400 });

    const university = await University.create({ name, logo, description, website, location });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'university.create',
      target: university.name
    });

    return NextResponse.json({ success: true, university });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('universities.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل الجامعة' }, { status: 403 });
    }

    const { universityId, name, logo, description, website, location, status } = await req.json();
    const university = await University.findByIdAndUpdate(universityId, { name, logo, description, website, location, status }, { new: true });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'university.update',
      target: universityId
    });

    return NextResponse.json({ success: true, university });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('universities.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بحذف الجامعة' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const universityId = searchParams.get('id');
    await University.findByIdAndDelete(universityId);

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'university.delete',
      target: universityId || 'unknown'
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}