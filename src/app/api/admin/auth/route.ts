import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'unimind_super_secret_jwt_key_2026';

export async function GET() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('unimind_admin_token')?.value;

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;

    return NextResponse.json({
      authenticated: true,
      admin: {
        id: decoded.id,
        username: decoded.username,
        role: decoded.role,
        permissions: decoded.permissions
      }
    });
  } catch (error) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'تم تسجيل الخروج بنجاح' });
  response.cookies.set({
    name: 'unimind_admin_token',
    value: '',
    httpOnly: true,
    expires: new Date(0),
    path: '/'
  });
  return response;
}
