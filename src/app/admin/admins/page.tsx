'use client';
import React from 'react';
export default function AdminsPage() {
  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة المسؤولين والأدوار (Admins & Roles) 🔑</h1>
      <p className="text-xs text-slate-500">Super Admin, Admin, Moderator, Content Manager, AI Manager, Support</p>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">قائمة المسؤولين المسجلين بالنظام</p>
        <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 flex justify-between items-center text-xs">
          <div>
            <p className="font-bold">admin (Super Admin)</p>
            <p className="text-slate-400">admin@unimind.edu</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">نشط 🟢</span>
        </div>
      </div>
    </div>
  );
}
