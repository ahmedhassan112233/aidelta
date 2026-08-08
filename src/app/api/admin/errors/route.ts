import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import SystemError from '@/models/SystemError';
import { getCurrentUser } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role === 'Student') {
      return NextResponse.json({ success: false, message: 'غير مصرح للوصول' }, { status: 403 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);

    const search = searchParams.get('search') || '';
    const severity = searchParams.get('severity') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const skip = (page - 1) * limit;

    const query: any = {};

    if (search) {
      query. = [
        { errorId: { : search, : 'i' } },
        { route: { : search, : 'i' } },
        { feature: { : search, : 'i' } },
        { message: { : search, : 'i' } },
      ];
    }

    if (severity) {
      query.severity = severity;
    }

    if (status) {
      query.status = status;
    }

    const [errors, total, criticalCount, errorCount, warningCount, openCount] = await Promise.all([
      SystemError.find(query).sort({ lastSeenAt: -1 }).skip(skip).limit(limit).lean(),
      SystemError.countDocuments(query),
      SystemError.countDocuments({ severity: 'CRITICAL', status: { : 'Resolved' } }),
      SystemError.countDocuments({ severity: 'ERROR', status: { : 'Resolved' } }),
      SystemError.countDocuments({ severity: 'WARNING', status: { : 'Resolved' } }),
      SystemError.countDocuments({ status: 'Open' }),
    ]);

    return NextResponse.json({
      success: true,
      data: errors,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
      metrics: {
        criticalCount,
        errorCount,
        warningCount,
        openCount,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: 'فشل في جلب سجل الأخطاء', error: err.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role === 'Student') {
      return NextResponse.json({ success: false, message: 'غير مصرح للوصول' }, { status: 403 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { id, errorId, status } = body;

    if (!status || !['Open', 'Investigating', 'Resolved', 'Ignored'].includes(status)) {
      return NextResponse.json({ success: false, message: 'حالة غير صالحة' }, { status: 400 });
    }

    const query = id ? { _id: id } : { errorId };
    const updated = await SystemError.findOneAndUpdate(
      query,
      { : { status, lastSeenAt: new Date() } },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ success: false, message: 'السجل غير موجود' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'تم تحديث حالة الخطأ بنجاح',
      data: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: 'فشل في تحديث حالة الخطأ', error: err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role === 'Student') {
      return NextResponse.json({ success: false, message: 'غير مصرح للوصول' }, { status: 403 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    if (action === 'resolve_all') {
      await SystemError.updateMany({ status: 'Open' }, { : { status: 'Resolved' } });
      return NextResponse.json({ success: true, message: 'تم تعليم جميع الأخطاء كـ محلولة' });
    }

    if (action === 'clear_ignored') {
      await SystemError.deleteMany({ status: 'Ignored' });
      return NextResponse.json({ success: true, message: 'تم مسح جميع الأخطاء التجاهلية' });
    }

    const id = searchParams.get('id');
    if (id) {
      await SystemError.findByIdAndDelete(id);
      return NextResponse.json({ success: true, message: 'تم حذف السجل بنجاح' });
    }

    return NextResponse.json({ success: false, message: 'إجراء غير معروف' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: 'فشل في حذف السجل', error: err.message },
      { status: 500 }
    );
  }
}
