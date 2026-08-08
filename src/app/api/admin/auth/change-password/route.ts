import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Admin } from '@/lib/models';
import { getAdminFromRequest, comparePassword, hashPassword } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const adminUser = getAdminFromRequest(req);
    if (!adminUser) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const { currentPassword, newPassword } = await req.json();
    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
    }

    const admin = await Admin.findById(adminUser.id);
    if (!admin) return NextResponse.json({ error: 'المستخدم غير موجود' }, { status: 404 });

    const isValid = await comparePassword(currentPassword, admin.passwordHash);
    if (!isValid) {
      return NextResponse.json({ error: 'كلمة المرور الحالية غير صحيحة' }, { status: 400 });
    }

    admin.passwordHash = await hashPassword(newPassword);
    await admin.save();

    await recordAuditLog({
      adminId: admin._id.toString(),
      adminUsername: admin.username,
      action: 'admin.change_password',
      target: 'security',
      result: 'success'
    });

    return NextResponse.json({ success: true, message: 'تم تغيير كلمة المرور بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}