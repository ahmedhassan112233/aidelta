import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { AIUsage, User, Setting } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const period = searchParams.get('period') || 'today';

    const now = new Date();
    let startDate = new Date();

    if (period === 'today') {
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    } else if (period === 'this_week') {
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (period === 'this_month') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    // 1. Total Requests
    const totalRequests = await AIUsage.countDocuments({ createdAt: { $gte: startDate } });

    // 2. Tokens & Cost Aggregation
    const tokenAgg = await AIUsage.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      { $group: { _id: null, totalTokens: { $sum: '$tokensUsed' }, totalCost: { $sum: '$costEstimate' } } }
    ]);

    const totalTokensUsed = tokenAgg[0]?.totalTokens || 0;
    const costEstimate = tokenAgg[0]?.totalCost || (totalTokensUsed / 1000) * 0.0001;

    // 3. Feature-specific counts
    const filesAnalyzed = await AIUsage.countDocuments({
      feature: { $in: ['pdf_assistant', 'source_analysis', 'ask_sources'] },
      createdAt: { $gte: startDate }
    });

    const quizzesGenerated = await AIUsage.countDocuments({
      feature: { $in: ['quiz_gen', 'quiz_explain'] },
      createdAt: { $gte: startDate }
    });

    // 4. Per-user usage breakdown
    const userUsageAgg = await AIUsage.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: '$userId',
          requestsCount: { $sum: 1 },
          tokensCount: { $sum: '$tokensUsed' },
          filesCount: {
            $sum: { $cond: [{ $in: ['$feature', ['pdf_assistant', 'source_analysis', 'ask_sources']] }, 1, 0] }
          },
          quizzesCount: {
            $sum: { $cond: [{ $in: ['$feature', ['quiz_gen', 'quiz_explain']] }, 1, 0] }
          }
        }
      },
      { $sort: { tokensCount: -1 } },
      { $limit: 30 }
    ]);

    const userUsageList = await Promise.all(
      userUsageAgg.map(async (u) => {
        const userInfo = await User.findById(u._id).select('name email avatar status');
        return {
          userId: u._id,
          userName: userInfo ? userInfo.name : 'مستخدم غير معروف',
          userEmail: userInfo ? userInfo.email : 'N/A',
          avatar: userInfo ? userInfo.avatar : '',
          status: userInfo ? userInfo.status : 'active',
          requestsCount: u.requestsCount,
          tokensCount: u.tokensCount,
          filesCount: u.filesCount,
          quizzesCount: u.quizzesCount,
          estimatedCost: Math.round(((u.tokensCount / 1000) * 0.0001) * 10000) / 10000
        };
      })
    );

    // 5. Configurable limits
    const limitsSetting = await Setting.findOne({ key: 'ai_user_daily_limits' });
    const globalLimits = limitsSetting?.value || {
      dailyRequestsLimit: 50,
      dailyTokensLimit: 100000,
      maxFilesPerDay: 10,
      maxQuizzesPerDay: 20
    };

    return NextResponse.json({
      success: true,
      period,
      metrics: {
        totalRequests,
        totalTokensUsed,
        costEstimate: Math.round(costEstimate * 1000) / 1000,
        filesAnalyzed,
        quizzesGenerated
      },
      userUsageList,
      globalLimits
    });
  } catch (error: any) {
    console.error('[ADMIN AI USAGE ERROR]:', error);
    return NextResponse.json({ error: error.message || 'حدث خطأ في جلب بيانات استهلاك الذكاء الاصطناعي' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const body = await req.json();
    const { dailyRequestsLimit, dailyTokensLimit, maxFilesPerDay, maxQuizzesPerDay } = body;

    const newLimits = {
      dailyRequestsLimit: Number(dailyRequestsLimit) || 50,
      dailyTokensLimit: Number(dailyTokensLimit) || 100000,
      maxFilesPerDay: Number(maxFilesPerDay) || 10,
      maxQuizzesPerDay: Number(maxQuizzesPerDay) || 20,
      updatedAt: new Date()
    };

    await Setting.findOneAndUpdate(
      { key: 'ai_user_daily_limits' },
      { key: 'ai_user_daily_limits', value: newLimits },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      success: true,
      message: 'تم تحديث حدود استهلاك الذكاء الاصطناعي بنجاح',
      limits: newLimits
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'فشل تحديث الحدود' }, { status: 500 });
  }
}
