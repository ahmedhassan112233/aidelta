import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import Block from '@/models/Block';
import Follow from '@/models/Follow';
import User from '@/models/User';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const currentUser = await getCurrentUser(req);
    if (!currentUser) {
      return NextResponse.json({ success: false, message: 'غير مصرح بالوصول' }, { status: 401 });
    }

    const targetUserId = params.id;
    if (currentUser._id.toString() === targetUserId) {
      return NextResponse.json({ success: false, message: 'لا يمكنك حظر نفسك' }, { status: 400 });
    }

    // Upsert Block Record
    await Block.findOneAndUpdate(
      { blockerId: currentUser._id, blockedId: targetUserId },
      { blockerId: currentUser._id, blockedId: targetUserId, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // Remove existing follow connections in both directions
    const followsToDelete = await Follow.find({
      : [
        { followerId: currentUser._id, followingId: targetUserId },
        { followerId: targetUserId, followingId: currentUser._id }
      ]
    });

    for (const follow of followsToDelete) {
      await User.findByIdAndUpdate(follow.followerId, { : { followingCount: -1 } });
      await User.findByIdAndUpdate(follow.followingId, { : { followersCount: -1 } });
    }

    await Follow.deleteMany({
      : [
        { followerId: currentUser._id, followingId: targetUserId },
        { followerId: targetUserId, followingId: currentUser._id }
      ]
    });

    return NextResponse.json({
      success: true,
      isBlocked: true,
      message: 'تم حظر الطالب بنجاح'
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'حدث خطأ في الخادم' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const currentUser = await getCurrentUser(req);
    if (!currentUser) {
      return NextResponse.json({ success: false, message: 'غير مصرح بالوصول' }, { status: 401 });
    }

    const targetUserId = params.id;
    await Block.findOneAndDelete({
      blockerId: currentUser._id,
      blockedId: targetUserId
    });

    return NextResponse.json({
      success: true,
      isBlocked: false,
      message: 'تم إلغاء الحظر بنجاح'
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'حدث خطأ في الخادم' }, { status: 500 });
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const currentUser = await getCurrentUser(req);
    if (!currentUser) {
      return NextResponse.json({ isBlocked: false });
    }

    const targetUserId = params.id;
    const block = await Block.findOne({
      blockerId: currentUser._id,
      blockedId: targetUserId
    });

    return NextResponse.json({
      success: true,
      isBlocked: !!block
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, isBlocked: false });
  }
}
