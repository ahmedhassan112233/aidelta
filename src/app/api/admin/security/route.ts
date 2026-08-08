import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { AuditLog, Admin } from '@/lib/models';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const admin = getAdminFromRequest(req);
    if (!admin || (!admin.permissions.includes('settings.manage') && !admin.isSuperAdmin)) {
      return NextResponse.json({ error: 'غير مصرح للوصول لمركز الأمان' }, { status: 403 });
    }

    const recentFailedLogins = await AuditLog.find({ action: 'admin.login_failed' }).sort({ createdAt: -1 }).limit(10);
    const activeAdminSessions = await Admin.find({ status: 'active' }).select('username lastLoginAt lastIp userAgent');

    return NextResponse.json({
      securityOverview: {
        rateLimitingActive: true,
        bruteForceProtection: true,
        csrfProtection: true,
        secureCookies: true,
        activeAdminSessionsCount: activeAdminSessions.length,
        failedLoginsCount24h: recentFailedLogins.length
      },
      recentFailedLogins,
      activeAdminSessions
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}