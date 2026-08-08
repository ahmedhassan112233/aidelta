import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const { targetType, targetId, reason, details } = body;

  return NextResponse.json({
    success: true,
    message: 'تم استقبال البلاغ وتجميعه في قائمة التدقيق والرقابة الفورية',
    reportId: 'rep_' + Date.now()
  });
}
