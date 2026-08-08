import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import AIFeedback from '@/models/AIFeedback';

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const feature = searchParams.get('feature');
    const rating = searchParams.get('rating');
    const limit = parseInt(searchParams.get('limit') || '100', 10);

    const query: any = {};
    if (feature && feature !== 'ALL') {
      query.feature = feature;
    }
    if (rating && rating !== 'ALL') {
      query.rating = rating;
    }

    const totalFeedback = await AIFeedback.countDocuments({});
    const totalLikes = await AIFeedback.countDocuments({ rating: 'like' });
    const totalDislikes = await AIFeedback.countDocuments({ rating: 'dislike' });

    const likePercentage = totalFeedback > 0 ? Math.round((totalLikes / totalFeedback) * 100) : 100;
    const dislikePercentage = totalFeedback > 0 ? Math.round((totalDislikes / totalFeedback) * 100) : 0;

    const feedbacks = await AIFeedback.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    const featureStats = await AIFeedback.aggregate([
      {
        $group: {
          _id: '$feature',
          total: { $sum: 1 },
          likes: {
            $sum: { $cond: [{ $eq: ['$rating', 'like'] }, 1, 0] },
          },
          dislikes: {
            $sum: { $cond: [{ $eq: ['$rating', 'dislike'] }, 1, 0] },
          },
        },
      },
      { $sort: { total: -1 } },
    ]);

    return NextResponse.json({
      success: true,
      metrics: {
        totalFeedback,
        totalLikes,
        totalDislikes,
        likePercentage,
        dislikePercentage,
      },
      featureStats,
      feedbacks,
    });
  } catch (error: any) {
    console.error('Error fetching admin AI feedback:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch AI feedback analytics', error: error.message },
      { status: 500 }
    );
  }
}
