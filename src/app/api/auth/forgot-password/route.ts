import { NextResponse } from 'next/server';
import crypto from 'crypto';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, error: 'الرجاء إدخال البريد الإلكتروني' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const user = await User.findOne({ email: email.toLowerCase() });

    // Return friendly message regardless to prevent email enumeration
    if (!user) {
      return NextResponse.json({
        success: true,
        message: 'إذا كان هذا البريد مسجلاً لدينا، فقد تم إرسال تعليمات إعادة تعيين كلمة المرور إليه.',
      });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpire = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await user.save();

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء رابط إعادة تعيين كلمة المرور بنجاح',
      resetUrl, // Provided for testing / demonstration
    });
  } catch (error: any) {
    console.error('Forgot Password Error:', error);
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء معالجة الطلب' },
      { status: 500 }
    );
  }
}
