import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Post, Question, Comment } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

    const posts = await Post.find().populate('authorId subjectId').sort({ likesCount: -1, createdAt: -1 }).limit(30);
    const questions = await Question.find().populate('authorId subjectId').sort({ createdAt: -1 }).limit(30);

    return NextResponse.json({ posts, questions });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}