import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models';
import { getAdminFromRequest, hashPassword } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('users.view') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح للوصول لقائمة المستخدمين' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) query.status = status;

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .populate('universityId facultyId levelId')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return NextResponse.json({ users, total, page, totalPages: Math.ceil(total / limit) });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('users.edit') && !admin.permissions.includes('users.ban') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل المستخدمين' }, { status: 403 });
    }

    const body = await req.json();
    const { userId, action, status, universityId, facultyId, levelId, name, newPassword } = body;

    const user = await User.findById(userId);
    if (!user) return NextResponse.json({ error: 'المستخدم غير موجود' }, { status: 404 });

    if (action === 'status') {
      user.status = status; // active, disabled, banned
      await user.save();
      await recordAuditLog({
        adminId: admin.id,
        adminUsername: admin.username,
        action: `user.update_status_${status}`,
        target: `User #${userId}`
      });
      return NextResponse.json({ success: true, message: 'تم تحديث حالة المستخدم بنجاح' });
    }

    if (action === 'reset_password' && newPassword) {
      user.passwordHash = await hashPassword(newPassword);
      await user.save();
      await recordAuditLog({
        adminId: admin.id,
        adminUsername: admin.username,
        action: 'user.reset_password',
        target: `User #${userId}`
      });
      return NextResponse.json({ success: true, message: 'تم إعادة تعيين كلمة المرور بنجاح' });
    }

    if (action === 'update_profile') {
      if (name) user.name = name;
      if (universityId) user.universityId = universityId;
      if (facultyId) user.facultyId = facultyId;
      if (levelId) user.levelId = levelId;
      await user.save();
      await recordAuditLog({
        adminId: admin.id,
        adminUsername: admin.username,
        action: 'user.update_profile',
        target: `User #${userId}`
      });
      return NextResponse.json({ success: true, message: 'تم تحديث بيانات المستخدم' });
    }

    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('users.ban') && !admin.permissions.includes('users.delete') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بالعمليات الجماعية' }, { status: 403 });
    }

    const { userIds, action } = await req.json();
    if (!Array.isArray(userIds) || userIds.length === 0) {
      return NextResponse.json({ error: 'يرجى تحديد المستخدمين' }, { status: 400 });
    }

    if (action === 'bulk_ban') {
      await User.updateMany({ _id: { $in: userIds } }, { status: 'banned' });
    } else if (action === 'bulk_activate') {
      await User.updateMany({ _id: { $in: userIds } }, { status: 'active' });
    } else if (action === 'bulk_delete') {
      await User.deleteMany({ _id: { $in: userIds } });
    }

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: `users.${action}`,
      target: `Users count: ${userIds.length}`
    });

    return NextResponse.json({ success: true, message: 'تم تنفيذ العملية الجماعية بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('users.delete') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بحذف المستخدمين' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    if (!userId) return NextResponse.json({ error: 'معرف المستخدم مطلوب' }, { status: 400 });

    await User.findByIdAndDelete(userId);
    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'user.delete',
      target: `User #${userId}`
    });

    return NextResponse.json({ success: true, message: 'تم حذف المستخدم بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}