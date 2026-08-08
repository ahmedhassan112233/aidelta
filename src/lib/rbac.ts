export type Role = 'student' | 'super_admin' | 'admin' | 'moderator' | 'content_manager' | 'ai_manager' | 'support';

export const PERMISSIONS: Record<Role, string[]> = {
  super_admin: ['*'],
  admin: [
    'users.view', 'users.edit', 'users.ban', 'users.delete',
    'content.moderate', 'universities.manage', 'ai.manage',
    'settings.view', 'reports.view', 'reports.manage'
  ],
  moderator: [
    'users.view', 'content.moderate', 'reports.view', 'reports.manage'
  ],
  content_manager: [
    'content.moderate', 'universities.manage', 'files.manage'
  ],
  ai_manager: [
    'ai.manage', 'ai.prompts'
  ],
  support: [
    'users.view', 'reports.view'
  ],
  student: [
    'profile.edit', 'posts.create', 'questions.ask', 'answers.post', 'files.upload'
  ]
};

export function hasPermission(role: Role, permission: string): boolean {
  const rolePerms = PERMISSIONS[role] || [];
  if (rolePerms.includes('*')) return true;
  return rolePerms.includes(permission);
}
