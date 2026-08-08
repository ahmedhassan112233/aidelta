import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Setting } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const settingsList = await Setting.find();
    const settingsMap: any = {};
    settingsList.forEach(s => {
      settingsMap[s.key] = s.value;
    });

    return NextResponse.json({ settings: settingsMap });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('settings.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح بتعديل الإعدادات' }, { status: 403 });
    }

    const body = await req.json();
    for (const [key, value] of Object.entries(body)) {
      await Setting.findOneAndUpdate({ key }, { value }, { upsert: true });
    }

    await recordAuditLog({
      adminId: admin.id,
      adminUsername: admin.username,
      action: 'settings.update',
      target: 'Site Settings'
    });

    return NextResponse.json({ success: true, message: 'تم حفظ إعدادات الموقع بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}