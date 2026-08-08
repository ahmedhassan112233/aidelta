import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import AIErrorLog from '@/models/AIErrorLog';
import { User } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') || 'all';
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 30;

    const query: any = {};
    if (status !== 'all') {
      query.status = status;
    }

    const totalErrors = await AIErrorLog.countDocuments();
    const unresolvedErrors = await AIErrorLog.countDocuments({ status: 'unresolved' });
    const rateLimitErrors = await AIErrorLog.countDocuments({ statusCode: 429 });
    const authErrors = await AIErrorLog.countDocuments({ statusCode: 401 });
    const serverErrors = await AIErrorLog.countDocuments({ statusCode: { $gte: 500 } });

    const logs = await AIErrorLog.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const populatedLogs = await Promise.all(
      logs.map(async (log) => {
        let userName = 'زائر / النظام';
        let userEmail = 'N/A';
        if (log.userId) {
          const u = await User.findById(log.userId).select('name email');
          if (u) {
            userName = u.name;
            userEmail = u.email;
          }
        }
        return {
          id: log._id,
          feature: log.feature,
          model: log.model,
          statusCode: log.statusCode,
          errorMessage: log.errorMessage,
          rawError: log.rawError,
          status: log.status,
          userName,
          userEmail,
          createdAt: log.createdAt
        };
      })
    );

    return NextResponse.json({
      success: true,
      metrics: {
        totalErrors,
        unresolvedErrors,
        rateLimitErrors,
        authErrors,
        serverErrors
      },
      logs: populatedLogs,
      pagination: {
        page,
        limit,
        total: await AIErrorLog.countDocuments(query)
      }
    });
  } catch (error: any) {
    console.error('[ADMIN ERRORS GET ERROR]:', error);
    return NextResponse.json({ error: error.message || 'فشل جلب سجلات الأخطاء' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const body = await req.json();
    const { logId, resolveAll } = body;

    if (resolveAll) {
      await AIErrorLog.updateMany({ status: 'unresolved' }, { status: 'resolved' });
      return NextResponse.json({ success: true, message: 'تم تعليم جميع الأخطاء كـ محلولة' });
    }

    if (logId) {
      await AIErrorLog.findByIdAndUpdate(logId, { status: 'resolved' });
      return NextResponse.json({ success: true, message: 'تم حل الخطأ المحدد' });
    }

    return NextResponse.json({ error: 'معرف الخطأ مطلوب' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'فشل تحديث حالة الخطأ' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    await AIErrorLog.deleteMany({ status: 'resolved' });
    return NextResponse.json({ success: true, message: 'تم تنظيف سجلات الأخطاء المحلولة' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'فشل حذف السجلات' }, { status: 500 });
  }
}
