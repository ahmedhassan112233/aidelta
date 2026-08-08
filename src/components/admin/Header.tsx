'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface HeaderProps {
  user?: any;
  onToggleMobileMenu?: () => void;
}

export function Header({ user, onToggleMobileMenu }: HeaderProps) {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
      await fetch('/api/admin/auth/logout', { method: 'POST' });
    } catch (e) {}
    router.push('/admin/login');
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-slate-200"
          aria-label="Open Menu"
        >
          ☰
        </button>

        <div className="relative hidden sm:block">
          <input
            type="text"
            placeholder="بحث شامل في لوحة الإدارة..."
            className="w-60 lg:w-80 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs rounded-xl pr-9 pl-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <span className="absolute right-3 top-2 text-slate-400 text-xs">🔍</span>
        </div>

        <span className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          النظام متصل Live
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors text-sm"
          title="تبديل الوضع الليلي"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        <div className="flex items-center gap-2.5 pl-2 border-r border-slate-200 dark:border-slate-700">
          <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-xs shadow-md">
            {user?.username?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{user?.username || 'admin'}</p>
            <p className="text-[10px] text-sky-600 dark:text-sky-400 font-medium">{user?.role || 'Super Admin'}</p>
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
