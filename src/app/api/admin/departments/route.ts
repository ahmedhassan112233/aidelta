import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Department from '@/models/Department';

export async function GET() {
  await connectToDatabase();
  const departments = await Department.find().populate('facultyId').sort({ createdAt: -1 });
  return NextResponse.json({ success: true, departments });
}

export async function POST(req: Request) {
  await connectToDatabase();
  const body = await req.json();
  const department = await Department.create(body);
  return NextResponse.json({ success: true, department });
}

export async function PUT(req: Request) {
  await connectToDatabase();
  const body = await req.json();
  const { id, ...updateData } = body;
  const department = await Department.findByIdAndUpdate(id, updateData, { new: true });
  return NextResponse.json({ success: true, department });
}

export async function DELETE(req: Request) {
  await connectToDatabase();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  await Department.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: 'Deleted successfully' });
}
