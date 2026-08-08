import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const subscription = await req.json();
  return NextResponse.json({
    success: true,
    message: 'تم تسجيل اشتراك التنبيهات الفورية (Web Push Subscription) بنجاح',
    subscription
  });
}
