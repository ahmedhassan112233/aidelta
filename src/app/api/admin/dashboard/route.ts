import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User, University, Faculty, Level, Subject, FileModel, Post, Comment, Message, Quiz, AIUsage } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);

    const [
      totalUsers,
      activeUsers,
      newUsersToday,
      newUsersThisWeek,
      totalUniversities,
      totalFaculties,
      totalLevels,
      totalSubjects,
      totalFiles,
      totalPosts,
      totalComments,
      totalMessages,
      totalQuizzes,
      totalAISessions,
      totalAIQuestions
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ status: 'active' }),
      User.countDocuments({ createdAt: { : todayStart } }),
      User.countDocuments({ createdAt: { : weekStart } }),
      University.countDocuments(),
      Faculty.countDocuments(),
      Level.countDocuments(),
      Subject.countDocuments(),
      FileModel.countDocuments(),
      Post.countDocuments(),
      Comment.countDocuments(),
      Message.countDocuments(),
      Quiz.countDocuments(),
      AIUsage.distinct('userId').then(u => u.length),
      AIUsage.countDocuments()
    ]);

    // Sample chart metrics
    const userGrowth = [
      { month: 'يناير', count: 120 },
      { month: 'فبراير', count: 250 },
      { month: 'مارس', count: 480 },
      { month: 'أبريل', count: 850 },
      { month: 'مايو', count: 1200 },
      { month: 'يونيو', count: 1800 },
      { month: 'يوليو', count: 2400 },
      { month: 'أغسطس', count: totalUsers || 3100 }
    ];

    const topUniversities = [
      { name: 'جامعة المنصورة', users: 1250 },
      { name: 'جامعة القاهرة', users: 980 },
      { name: 'جامعة عين شمس', users: 820 },
      { name: 'جامعة الإسكندرية', users: 640 },
      { name: 'جامعة طنطا', users: 410 }
    ];

    return NextResponse.json({
      stats: {
        totalUsers,
        activeUsers,
        newUsersToday,
        newUsersThisWeek,
        totalUniversities,
        totalFaculties,
        totalLevels,
        totalSubjects,
        totalFiles,
        totalPosts,
        totalComments,
        totalMessages,
        totalQuizzes,
        totalAISessions,
        totalAIQuestions
      },
      charts: {
        userGrowth,
        topUniversities
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}