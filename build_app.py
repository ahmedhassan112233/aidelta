import os

api_base = '/working_dir/c_2dc39e76906556b1/unimind/src/app/api/admin'

def write_file(rel_path, content):
    full_path = os.path.join('/working_dir/c_2dc39e76906556b1/unimind', rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content.strip())
    print(f"Wrote {rel_path}")

# 1. Fix src/app/api/admin/users/route.ts
write_file('src/app/api/admin/users/route.ts', '''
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
''')

# 2. Faculties Route
write_file('src/app/api/admin/faculties/route.ts', '''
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
''')

# 3. Levels Route
write_file('src/app/api/admin/levels/route.ts', '''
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
''')

# 4. Subjects Route
write_file('src/app/api/admin/subjects/route.ts', '''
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
''')

print("Fixes applied successfully.")
