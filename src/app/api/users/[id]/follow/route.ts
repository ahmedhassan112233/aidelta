import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { getCurrentUser } from '@/lib/auth';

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
      return NextResponse.json({ success: false, message: 'لا يمكنك متابعة نفسك' }, { status: 400 });
    }

    const targetUser = await User.findById(targetUserId);
    const dbCurrentUser = await User.findById(currentUser._id);

    if (!targetUser || !dbCurrentUser) {
      return NextResponse.json({ success: false, message: 'المستخدم غير موجود' }, { status: 404 });
    }

    const isFollowing = dbCurrentUser.following.some(id => id.toString() === targetUserId);

    if (isFollowing) {
      // Unfollow
      dbCurrentUser.following = dbCurrentUser.following.filter(id => id.toString() !== targetUserId);
      targetUser.followers = targetUser.followers.filter(id => id.toString() !== currentUser._id.toString());
    } else {
      // Follow
      dbCurrentUser.following.push(targetUser._id as any);
      targetUser.followers.push(dbCurrentUser._id as any);
    }

    await dbCurrentUser.save();
    await targetUser.save();

    return NextResponse.json({
      success: true,
      isFollowing: !isFollowing,
      followersCount: targetUser.followers.length,
      message: !isFollowing ? 'تمت المتابعة بنجاح' : 'تم إلغاء المتابعة'
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
