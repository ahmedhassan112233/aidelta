import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Quiz, QuizQuestion, QuizAttempt } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const quizzes = await Quiz.find().populate('subjectId levelId').sort({ createdAt: -1 });
    return NextResponse.json({ quizzes });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('quizzes.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لإضافة كويز' }, { status: 403 });
    }

    const { title, description, subjectId, levelId, difficulty, timeLimitMinutes, maxAttempts } = await req.json();
    const quiz = await Quiz.create({ title, description, subjectId, levelId, difficulty, timeLimitMinutes, maxAttempts });

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'quiz.create',
      target: quiz.title
    });

    return NextResponse.json({ success: true, quiz });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('quizzes.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لتحديث كويز' }, { status: 403 });
    }

    const { quizId, isPublished, title, difficulty } = await req.json();
    const quiz = await Quiz.findByIdAndUpdate(quizId, { isPublished, title, difficulty }, { new: true });

    return NextResponse.json({ success: true, quiz });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('quizzes.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بحذف كويز' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    await Quiz.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}