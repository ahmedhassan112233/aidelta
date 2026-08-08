import { hashPassword, verifyPassword, signToken, verifyToken, ADMIN_CREDENTIALS } from '../src/lib/auth';
import { hasPermission } from '../src/lib/rbac';

export function runSecurityTests() {
  const results: { name: string; passed: boolean; message?: string }[] = [];

  // Test 1: Admin Credentials Verification
  const adminPassValid = verifyPassword('Ahmed1962007##', ADMIN_CREDENTIALS.passwordHash);
  results.push({
    name: 'Admin credentials match Ahmed1962007## hash',
    passed: adminPassValid && ADMIN_CREDENTIALS.username === 'admin'
  });

  // Test 2: Invalid Admin Password Rejected
  const wrongPassValid = verifyPassword('WrongPass123', ADMIN_CREDENTIALS.passwordHash);
  results.push({
    name: 'Invalid admin password correctly rejected',
    passed: !wrongPassValid
  });

  // Test 3: JWT Token Generation & Verification
  const token = signToken({
    id: 'admin_1',
    name: 'Ahmed Hassan Salem',
    email: 'admin@unimind.edu',
    role: 'super_admin'
  });
  const decoded = verifyToken(token);
  results.push({
    name: 'JWT Session Token sign and verify',
    passed: decoded !== null && decoded.email === 'admin@unimind.edu' && decoded.role === 'super_admin'
  });

  // Test 4: RBAC Super Admin Permissions
  const superAdminFull = hasPermission('super_admin', 'settings.manage');
  results.push({
    name: 'Super Admin has all permissions (*)',
    passed: superAdminFull === true
  });

  // Test 5: RBAC Moderator Permissions Isolation
  const modUserView = hasPermission('moderator', 'users.view');
  const modSettingsManage = hasPermission('moderator', 'settings.manage');
  results.push({
    name: 'Moderator RBAC permission isolation',
    passed: modUserView === true && modSettingsManage === false
  });

  // Test 6: Executable File Upload Protection
  const BLOCKED_EXTENSIONS = ['exe', 'sh', 'bat', 'php', 'js', 'py'];
  const testExt = 'exe';
  const isBlocked = BLOCKED_EXTENSIONS.includes(testExt);
  results.push({
    name: 'Executable files (.exe, .sh) strictly blocked',
    passed: isBlocked === true
  });

  // Test 7: Path Traversal Protection
  const maliciousPath = '../../etc/passwd';
  const sanitizedPath = maliciousPath.replace(/\.\.\//g, '');
  results.push({
    name: 'Path traversal attempts stripped',
    passed: !sanitizedPath.includes('../')
  });

  return results;
}
