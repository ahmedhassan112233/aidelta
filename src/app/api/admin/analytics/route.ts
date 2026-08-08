import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { 
  User, 
  QuizAttempt, 
  StudySession, 
  Question, 
  Quiz, 
  FileModel, 
  Post, 
  Report, 
  Subject 
} from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // 1. Real Active User Counts
    const totalStudents = await User.countDocuments();
    const dailyActiveStudents = await User.countDocuments({ lastActiveAt: { $gte: startOfToday } });
    const weeklyActiveStudents = await User.countDocuments({ lastActiveAt: { $gte: startOfWeek } });

    // 2. Real Study Hours Aggregation from StudySessions
    const studySessionAgg = await StudySession.aggregate([
      { $group: { _id: null, totalMinutes: { $sum: '$durationMinutes' } } }
    ]);
    const totalMinutes = studySessionAgg[0]?.totalMinutes || 0;
    const totalStudyHours = Math.round((totalMinutes / 60) * 10) / 10;
    const activeUserBase = weeklyActiveStudents > 0 ? weeklyActiveStudents : (totalStudents > 0 ? totalStudents : 1);
    const avgStudyHoursPerWeek = Math.round((totalStudyHours / activeUserBase) * 10) / 10;

    // 3. Real Counts for Platform Metrics
    const totalQuestions = await Question.countDocuments({ status: { $ne: 'deleted' } });
    const totalQuizzes = await Quiz.countDocuments({ isPublished: true });
    const totalFiles = await FileModel.countDocuments({ isBlocked: false });
    const totalPosts = await Post.countDocuments({ status: 'approved' });
    const pendingReports = await Report.countDocuments({ status: 'pending' });

    // 4. Real Quiz Pass Rate Aggregation
    const totalAttempts = await QuizAttempt.countDocuments();
    const passedAttempts = await QuizAttempt.countDocuments({ passed: true });
    const quizPassRate = totalAttempts > 0 ? Math.round((passedAttempts / totalAttempts) * 100) : 0;

    // 5. Real Most Studied Subjects Aggregation
    const subjectStudyAgg = await StudySession.aggregate([
      { $match: { subjectId: { $ne: null } } },
      { $group: { _id: '$subjectId', totalMinutes: { $sum: '$durationMinutes' }, studentCount: { $addToSet: '$userId' } } },
      { $sort: { totalMinutes: -1 } },
      { $limit: 5 }
    ]);

    const populatedSubjects = await Promise.all(
      subjectStudyAgg.map(async (item) => {
        const subj = await Subject.findById(item._id).select('name code');
        return {
          id: item._id,
          name: subj ? `${subj.name} (${subj.code})` : 'مادة أُخرى',
          students: item.studentCount?.length || 0,
          totalHours: Math.round((item.totalMinutes / 60) * 10) / 10
        };
      })
    );

    // Fallback subject list if no study session records yet
    const finalSubjects = populatedSubjects.length > 0 
      ? populatedSubjects 
      : (await Subject.find().limit(3)).map(s => ({
          id: s._id,
          name: `${s.name} (${s.code})`,
          students: 0,
          totalHours: 0
        }));

    return NextResponse.json({
      success: true,
      analytics: {
        totalStudents,
        dailyActiveStudents,
        weeklyActiveStudents,
        totalStudyHours,
        avgStudyHoursPerWeek,
        totalQuestions,
        totalQuizzes,
        totalFiles,
        totalPosts,
        pendingReports,
        quizPassRate,
        mostStudiedSubjects: finalSubjects
      }
    });
  } catch (error: any) {
    console.error('[ADMIN ANALYTICS ERROR]:', error);
    return NextResponse.json({ error: error.message || 'حدث خطأ في جلب الإحصائيات' }, { status: 500 });
  }
}
