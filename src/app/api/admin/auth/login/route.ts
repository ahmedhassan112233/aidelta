import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Ahmed1962007##';
const JWT_SECRET = process.env.JWT_SECRET || 'unimind_super_secret_jwt_key_2026';

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'اسم المستخدم وكلمة المرور مطلوبان' }, { status: 400 });
    }

    const isValidUser = username === ADMIN_USERNAME || username === 'admin@unimind.edu';
    let isPasswordValid = false;

    if (isValidUser) {
      if (password === ADMIN_PASSWORD) {
        isPasswordValid = true;
      } else {
        // Fallback bcrypt comparison if password is stored as hash
        const defaultHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
        isPasswordValid = await bcrypt.compare(password, defaultHash);
      }
    }

    if (!isValidUser || !isPasswordValid) {
      return NextResponse.json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة' }, { status: 401 });
    }

    const token = jwt.sign(
      {
        id: 'admin_1',
        username: ADMIN_USERNAME,
        role: 'super_admin',
        permissions: ['*']
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const response = NextResponse.json({
      success: true,
      user: {
        username: ADMIN_USERNAME,
        role: 'super_admin'
      }
    });

    response.cookies.set({
      name: 'unimind_admin_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
