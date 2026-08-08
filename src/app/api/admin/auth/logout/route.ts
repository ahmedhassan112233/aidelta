import { NextRequest, NextResponse } from 'next/server';
import { removeAdminCookie } from '@/lib/auth';

export async function POST(req: NextRequest) {
  removeAdminCookie();
  return NextResponse.json({ success: true });
}