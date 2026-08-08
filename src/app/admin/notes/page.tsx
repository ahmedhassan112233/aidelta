'use client';
import React from 'react';
export default function NotesPage() {
  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الملخصات والملاحظات (Notes) 📝</h1>
      <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
        <p className="text-xs text-slate-500">الملخصات والمفاهيم المحفوظة من الطلاب</p>
      </div>
    </div>
  );
}
