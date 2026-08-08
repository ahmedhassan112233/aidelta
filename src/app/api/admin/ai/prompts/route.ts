import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { AIPrompt } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('ai.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 });
    }

    const prompts = await AIPrompt.find().sort({ createdAt: 1 });
    return NextResponse.json({ prompts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('ai.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح لتعديل البرومبت' }, { status: 403 });
    }

    const { key, systemPrompt } = await req.json();
    const promptDoc = await AIPrompt.findOne({ key });

    if (!promptDoc) {
      return NextResponse.json({ error: 'البرومبت غير موجود' }, { status: 404 });
    }

    // Save history version
    promptDoc.history.push({
      version: promptDoc.version,
      systemPrompt: promptDoc.systemPrompt,
      updatedAt: new Date()
    });

    promptDoc.systemPrompt = systemPrompt;
    promptDoc.version += 1;
    await promptDoc.save();

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'ai.update_prompt',
      target: `Prompt: ${key}`
    });

    return NextResponse.json({ success: true, promptDoc });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}