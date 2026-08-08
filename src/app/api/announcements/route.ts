import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Announcement from '@/models/Announcement';

export async function GET() {
  await connectToDatabase();
  const announcements = await Announcement.find({ isActive: true }).sort({ isPinned: -1, createdAt: -1 });
  return NextResponse.json({ success: true, announcements });
}

export async function POST(req: Request) {
  await connectToDatabase();
  const body = await req.json();
  const announcement = await Announcement.create(body);
  return NextResponse.json({ success: true, announcement });
}
