import crypto from 'crypto';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'super_admin' | 'admin' | 'moderator' | 'content_manager' | 'ai_manager' | 'support';
  university?: string;
  faculty?: string;
}

export function hashPassword(password: string): string {
  const salt = 'unimind_secure_salt_2026';
  return crypto.createHmac('sha256', salt).update(password).digest('hex');
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export function signToken(payload: UserSession): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + 86400000 })).toString('base64url');
  const secret = 'unimind_jwt_secret_key_2026';
  const signature = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
}

export function verifyToken(token: string): UserSession | null {
  try {
    const [header, body, signature] = token.split('.');
    const secret = 'unimind_jwt_secret_key_2026';
    const expectedSig = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
    if (signature !== expectedSig) return null;
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (parsed.exp < Date.now()) return null;
    return parsed as UserSession;
  } catch {
    return null;
  }
}

export const ADMIN_CREDENTIALS = {
  username: 'admin',
  passwordHash: hashPassword('Ahmed1962007##'),
  role: 'super_admin'
};
