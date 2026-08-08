import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import AIFeedback from '@/models/AIFeedback';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { messageId, userId, rating, feedbackText, feature, prompt, response } = body;

    if (!messageId || !rating) {
      return NextResponse.json(
        { success: false, message: 'Message ID and rating are required' },
        { status: 400 }
      );
    }

    if (!['like', 'dislike'].includes(rating)) {
      return NextResponse.json(
        { success: false, message: 'Rating must be like or dislike' },
        { status: 400 }
      );
    }

    const feedback = await AIFeedback.create({
      messageId,
      userId: userId || null,
      rating,
      feedbackText: feedbackText || '',
      feature: feature || 'AI Chat',
      prompt: prompt || '',
      response: response || '',
    });

    return NextResponse.json({
      success: true,
      message: 'Feedback recorded successfully',
      feedback,
    });
  } catch (error: any) {
    console.error('Error saving AI feedback:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to record feedback', error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const feature = searchParams.get('feature');
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    const query: any = {};
    if (feature) {
      query.feature = feature;
    }

    const feedbacks = await AIFeedback.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    const total = await AIFeedback.countDocuments(query);
    const likes = await AIFeedback.countDocuments({ ...query, rating: 'like' });
    const dislikes = await AIFeedback.countDocuments({ ...query, rating: 'dislike' });

    return NextResponse.json({
      success: true,
      stats: {
        total,
        likes,
        dislikes,
        likePercentage: total > 0 ? Math.round((likes / total) * 100) : 100,
      },
      feedbacks,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: 'Failed to fetch feedback', error: error.message },
      { status: 500 }
    );
  }
}
