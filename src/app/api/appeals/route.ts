import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const { banId, appealReason, evidence } = body;

  return NextResponse.json({
    success: true,
    message: 'تم إرسال طعن الحظر/الإنذار بنجاح وسيتم مراجعته من قبل إدارة المنصة',
    appealId: 'app_' + Date.now()
  });
}
