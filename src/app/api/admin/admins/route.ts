import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Admin, Role } from '@/lib/models';
import { getAdminFromRequest, hashPassword } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('admins.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإدارة المسؤولين' }, { status: 403 });
    }

    const admins = await Admin.find().populate('roleId').select('-passwordHash');
    const roles = await Role.find();

    return NextResponse.json({ admins, roles });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const currentAdmin = getAdminFromRequest(req);
    if (!currentAdmin || (!currentAdmin.permissions.includes('admins.manage') && !currentAdmin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإضافة مسؤول' }, { status: 403 });
    }

    const { username, email, password, roleId } = await req.json();
    if (!username || !email || !password || !roleId) {
      return NextResponse.json({ error: 'جميع البيانات مطلوبة' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    const newAdmin = await Admin.create({
      username,
      email,
      passwordHash,
      roleId,
      status: 'active'
    });

    await recordAuditLog({
      adminId: currentAdmin.id,
      adminUsername: currentAdmin.username,
      action: 'admin.create',
      target: 
    });

    return NextResponse.json({ success: true, admin: newAdmin });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const currentAdmin = getAdminFromRequest(req);
    if (!currentAdmin || (!currentAdmin.permissions.includes('admins.manage') && !currentAdmin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لتحديث المسؤول' }, { status: 403 });
    }

    const { adminId, roleId, status, newPassword } = await req.json();
    const adminToUpdate = await Admin.findById(adminId);
    if (!adminToUpdate) return NextResponse.json({ error: 'المسؤول غير موجود' }, { status: 404 });

    if (roleId) adminToUpdate.roleId = roleId;
    if (status) adminToUpdate.status = status;
    if (newPassword) adminToUpdate.passwordHash = await hashPassword(newPassword);

    await adminToUpdate.save();

    await recordAuditLog({
      adminId: currentAdmin.id,
      adminUsername: currentAdmin.username,
      action: 'admin.update',
      target: 
    });

    return NextResponse.json({ success: true, message: 'تم تحديث المسؤول بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const currentAdmin = getAdminFromRequest(req);
    if (!currentAdmin || !currentAdmin.isSuperAdmin) {
      return NextResponse.json({ error: 'حذف المسؤولين يتطلب Super Admin حصراً' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const adminId = searchParams.get('adminId');
    if (!adminId) return NextResponse.json({ error: 'معرف المسؤول مطلوب' }, { status: 400 });

    await Admin.findByIdAndDelete(adminId);

    await recordAuditLog({
      adminId: currentAdmin.id,
      adminUsername: currentAdmin.username,
      action: 'admin.delete',
      target: 
    });

    return NextResponse.json({ success: true, message: 'تم حذف المسؤول بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}