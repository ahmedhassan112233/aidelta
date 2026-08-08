
import { NextResponse } from 'next/server';

export interface ApiErrorOptions {
  status?: number;
  code?: string;
  details?: any;
  errorId?: string;
}

export function createErrorResponse(message: string, options: ApiErrorOptions = {}) {
  const status = options.status || 500;
  const code = options.code || 'INTERNAL_ERROR';
  const errorId = options.errorId || `UNI-${Math.floor(100000 + Math.random() * 900000)}`;

  return NextResponse.json(
    {
      success: false,
      error: {
        message,
        code,
        errorId,
        details: options.details || null,
        timestamp: new Date().toISOString(),
      },
    },
    { status }
  );
}

export function formatWhatsAppReportUrl(errorId: string, message: string, route?: string) {
  const phone = '201029492347';
  // Sanitize message to strip keys or passwords
  const sanitizedMsg = message
    .replace(/(password|jwt|secret|key)=[^&\s]+/gi, '$1=[REDACTED]')
    .replace(/(bearer\s+)[a-zA-Z0-9._-]+/gi, '$1[REDACTED]');
  
  const text = `طلب دعم أخطاء UniMind\nرمز الخطأ: ${errorId}\nالرسالة: ${sanitizedMsg}${route ? `\nالمسار: ${route}` : ''}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
