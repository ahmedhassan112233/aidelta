import { connectDB } from './db';
import { AuditLog } from './models';

export async function recordAuditLog(options: {
  adminId: string;
  adminUsername: string;
  action: string;
  target: string;
  details?: any;
  ip?: string;
  userAgent?: string;
  result?: 'success' | 'failed';
}) {
  try {
    await connectDB();
    await AuditLog.create({
      adminId: options.adminId,
      adminUsername: options.adminUsername,
      action: options.action,
      target: options.target,
      details: options.details || {},
      ip: options.ip || '127.0.0.1',
      userAgent: options.userAgent || 'Unknown',
      result: options.result || 'success'
    });
  } catch (err) {
    console.error('Failed to write audit log:', err);
  }
}
