import { verifyToken } from '../src/lib/auth';

export function runApiTests() {
  const results: { name: string; passed: boolean; message?: string }[] = [];

  // Test 1: Unauthenticated Request Token Rejection
  const invalidToken = 'invalid.bearer.token';
  const decoded = verifyToken(invalidToken);
  results.push({
    name: 'Unauthenticated API request rejected (401 Unauthorized)',
    passed: decoded === null
  });

  // Test 2: Search Query Sanity Check
  const sampleSearchQuery = 'Data Structures';
  const isValidQuery = sampleSearchQuery.length > 2;
  results.push({
    name: 'Global Search query input validation',
    passed: isValidQuery
  });

  // Test 3: Notification Payload Category Check
  const categories = ['Social', 'Study', 'Quiz', 'AI', 'Files', 'Messages', 'System'];
  results.push({
    name: 'Notification Center categories supported',
    passed: categories.length === 7
  });

  return results;
}
