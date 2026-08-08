import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import User from '@/models/User';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const currentUser = await getCurrentUser(req);
    if (!currentUser) {
      return NextResponse.json({ success: false, message: 'غير مصرح بالوصول' }, { status: 401 });
    }

    const user = await User.findById(currentUser._id).select('-passwordHash');

    return NextResponse.json({
      success: true,
      settings: {
        account: {
          name: user.name || '',
          email: user.email || '',
          bio: user.bio || '',
          university: user.university || '',
          faculty: user.faculty || '',
          department: user.department || '',
          level: user.level || 1,
          semester: user.semester || 1,
        },
        privacy: user.privacySettings || {
          whoCanFindMe: 'everyone',
          whoCanMessageMe: 'everyone',
          whoCanSeeProfile: 'public',
        },
        notifications: user.notificationSettings || {
          emailNotifications: true,
          pushNotifications: true,
          follows: true,
          likesAndComments: true,
          quizReminders: true,
          studyStreakReminders: true,
        },
        appearance: {
          theme: user.theme || 'dark',
          language: user.language || 'ar',
        },
        aiPreferences: user.aiPreferences || {
          dialect: 'egyptian_arabic',
          explanationDepth: 'university',
          autoSummarizeLectures: true,
        }
      }
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'حدث خطأ في الخادم' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const currentUser = await getCurrentUser(req);
    if (!currentUser) {
      return NextResponse.json({ success: false, message: 'غير مصرح بالوصول' }, { status: 401 });
    }

    const body = await req.json();
    const { account, privacy, notifications, appearance, aiPreferences } = body;

    const updateData: any = {};
    if (account) {
      if (account.name) updateData.name = account.name;
      if (account.bio !== undefined) updateData.bio = account.bio;
      if (account.university) updateData.university = account.university;
      if (account.faculty) updateData.faculty = account.faculty;
      if (account.department) updateData.department = account.department;
      if (account.level) updateData.level = account.level;
      if (account.semester) updateData.semester = account.semester;
    }
    if (privacy) updateData.privacySettings = privacy;
    if (notifications) updateData.notificationSettings = notifications;
    if (appearance) {
      if (appearance.theme) updateData.theme = appearance.theme;
      if (appearance.language) updateData.language = appearance.language;
    }
    if (aiPreferences) updateData.aiPreferences = aiPreferences;

    const updatedUser = await User.findByIdAndUpdate(
      currentUser._id,
      { : updateData },
      { new: true }
    ).select('-passwordHash');

    return NextResponse.json({
      success: true,
      message: 'تم حفظ الإعدادات بنجاح',
      user: updatedUser
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
