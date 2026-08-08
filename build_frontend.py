import os

def write_file(rel_path, content):
    full_path = os.path.join('/working_dir/c_2dc39e76906556b1/unimind', rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content.strip())
    print(f"Wrote {rel_path}")

# 1. UI Components (Modal, StatCard, Toast, Footer)
write_file('src/components/admin/UIComponents.tsx', '''
'use client';

import React from 'react';

export function StatCard({ title, value, subtext, icon, color = 'blue' }: {
  title: string;
  value: string | number;
  subtext?: string;
  icon?: string;
  color?: string;
}) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    green: 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400',
    purple: 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
    red: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</h3>
          {subtext && <p className="text-xs text-slate-400 mt-1">{subtext}</p>}
        </div>
        <div className={`p-3 rounded-lg text-xl ${colorMap[color] || colorMap.blue}`}>
          {icon || '📊'}
        </div>
      </div>
    </div>
  );
}

export function Modal({ isOpen, onClose, title, children }: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl font-bold">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 py-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
      <p className="font-semibold text-sky-600 dark:text-sky-400 mb-1">
        تم تطوير الموقع بواسطة أخوكم أحمد حسن سالم ♥️😍 01029492347
      </p>
      <p>© 2026 UniMind Admin Platform — جميع الحقوق محفوظة</p>
    </footer>
  );
}
''')

# 2. Sidebar Component
write_file('src/components/admin/Sidebar.tsx', '''
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { title: 'الرئيسية', href: '/admin/dashboard', icon: '🏠' },
    { title: 'المستخدمين', href: '/admin/users', icon: '👥' },
    { title: 'المسؤولين والصلاحيات', href: '/admin/admins', icon: '🔑' },
    { title: 'الجامعات', href: '/admin/universities', icon: '🏛️' },
    { title: 'الكليات', href: '/admin/faculties', icon: '🏫' },
    { title: 'المستويات الدراسية', href: '/admin/levels', icon: '📊' },
    { title: 'المواد والدروس', href: '/admin/subjects', icon: '📚' },
    { title: 'إدارة الملفات', href: '/admin/files', icon: '📁' },
    { title: 'المجتمع والمنشورات', href: '/admin/community', icon: '💬' },
    { title: 'الرقابة والبلاغات', href: '/admin/moderation', icon: '🛡️' },
    { title: 'المحادثات والدردشة', href: '/admin/chat', icon: '🗨️' },
    { title: 'إدارة الذكاء الاصطناعي', href: '/admin/ai', icon: '🤖' },
    { title: 'البرومبتات والنظام', href: '/admin/ai/prompts', icon: '📜' },
    { title: 'الاختبارات والكويزات', href: '/admin/quizzes', icon: '🧪' },
    { title: 'إحصائيات المذاكرة', href: '/admin/analytics', icon: '📈' },
    { title: 'الإشعارات الموجهة', href: '/admin/notifications', icon: '🔔' },
    { title: 'الإعلانات', href: '/admin/announcements', icon: '📢' },
    { title: 'إعدادات الموقع', href: '/admin/settings', icon: '⚙️' },
    { title: 'مركز الأمان', href: '/admin/security', icon: '🔒' },
    { title: 'سجل العمليات Audit Logs', href: '/admin/audit-logs', icon: '📋' },
    { title: 'صحة النظام والنسخ الاحتياطي', href: '/admin/system', icon: '🖥️' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col h-screen sticky top-0 border-l border-slate-800 shadow-xl overflow-y-auto">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-sky-500/30">
            U
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-white">UniMind</h1>
            <p className="text-xs text-sky-400 font-medium">لوحة الإدارة الفائقة</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        نسخة النظام v2.5.0 RTL
      </div>
    </aside>
  );
}
''')

# 3. Header Component
write_file('src/components/admin/Header.tsx', '''
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function Header({ user }: { user?: any }) {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="بحث شامل في لوحة الإدارة..."
            className="w-72 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm rounded-xl pr-10 pl-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <span className="absolute right-3 top-2.5 text-slate-400">🔍</span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          النظام متصل Live
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          title="تبديل الوضع الليلي"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        <div className="flex items-center gap-3 pl-2 border-r border-slate-200 dark:border-slate-700">
          <div className="w-9 h-9 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-sm shadow-md">
            {user?.username?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="hidden md:block text-right">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{user?.username || 'المسؤول'}</p>
            <p className="text-xs text-sky-600 dark:text-sky-400 font-medium">{user?.role || 'Super Admin'}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 transition-colors"
        >
          خروج 🚪
        </button>
      </div>
    </header>
  );
}
''')

# 4. Admin Layout
write_file('src/app/admin/layout.tsx', '''
import React from 'react';
import { Sidebar } from '@/components/admin/Sidebar';
import { Header } from '@/components/admin/Header';
import { Footer } from '@/components/admin/UIComponents';

export const metadata = {
  title: 'UniMind Admin Dashboard — لوحة الإدارة',
  description: 'لوحة الإدارة الاحترافية لمنصة UniMind للتعليم الاجتماعي للطلاب',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-screen flex font-sans antialiased">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Header user={{ username: 'admin', role: 'Super Admin' }} />
          <main className="p-6 flex-1 max-w-7xl w-full mx-auto">
            {children}
            <Footer />
          </main>
        </div>
      </body>
    </html>
  );
}
''')

# 5. Login Page
write_file('src/app/admin/login/page.tsx', '''
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'فشل تسجيل الدخول');
      }

      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-700/50">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-sky-600 rounded-2xl mx-auto flex items-center justify-center text-white font-black text-3xl shadow-xl shadow-sky-600/30 mb-3">
            U
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">تسجيل دخول الإدارة</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">لوحة تحكم منصة UniMind للتعليم الاجتماعي</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 border border-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">اسم المستخدم</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">كلمة المرور</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-sky-600/30 transition-all disabled:opacity-50"
          >
            {loading ? 'جاري التحقق...' : 'دخول لوحة التحكم 🚀'}
          </button>
        </form>

        <p className="text-xs text-center text-slate-400 mt-6">
          تطوير أخوكم أحمد حسن سالم — 01029492347
        </p>
      </div>
    </div>
  );
}
''')

print("Part 1 of frontend files written.")
