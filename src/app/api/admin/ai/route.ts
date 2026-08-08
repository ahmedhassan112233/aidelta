import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { AIUsage, Setting } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('ai.manage') && !admin.permissions.includes('ai.analytics') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإدارة الذكاء الاصطناعي' }, { status: 403 });
    }

    const aiConfig = await Setting.findOne({ key: 'aiConfig' });
    const usageStats = await AIUsage.aggregate([
      {
        $group: {
          _id: '$feature',
          totalTokens: { $sum: '$tokensUsed' },
          totalCount: { $sum: 1 }
        }
      }
    ]);

    return NextResponse.json({
      config: aiConfig?.value || {
        provider: 'Gemini API',
        model: 'gemini-1.5-pro',
        temperature: 0.7,
        maxTokens: 2048,
        dailyLimitPerUser: 50,
        featureToggles: {
          chat: true,
          explain: true,
          summarize: true,
          quizGen: true,
          flashcards: true,
          mindMap: true,
          studyPlan: true,
          askPDF: true,
          voice: true
        }
      },
      usageStats
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('ai.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل إعدادات AI' }, { status: 403 });
    }

    const newConfig = await req.json();
    await Setting.findOneAndUpdate({ key: 'aiConfig' }, { value: newConfig }, { upsert: true });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'ai.update_config',
      target: 'AI Settings'
    });

    return NextResponse.json({ success: true, message: 'تم حفظ إعدادات AI بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}