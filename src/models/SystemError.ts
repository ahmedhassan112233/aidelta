
export interface ISystemError {
  errorId: string;
  message: string;
  code: string;
  stack?: string;
  route?: string;
  method?: string;
  userId?: string;
  count: number;
  lastOccurredAt: Date;
  metadata?: Record<string, any>;
}

export function formatErrorId(num?: number): string {
  const val = num || Math.floor(100000 + Math.random() * 900000);
  return `UNI-${val}`;
}

export function sanitizePrivacyData(data: Record<string, any>): Record<string, any> {
  const sanitized = { ...data };
  const sensitiveKeys = ['password', 'secret', 'token', 'apiKey', 'authorization'];
  
  for (const key of Object.keys(sanitized)) {
    if (sensitiveKeys.some(k => key.toLowerCase().includes(k))) {
      sanitized[key] = '[REDACTED]';
    }
  }
  return sanitized;
}
