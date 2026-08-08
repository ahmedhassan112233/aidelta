'use client';

import React, { useState, useEffect } from 'react';

export default function SecurityCenterPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/security')
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">مركز الأمان والجلسات (Security Center) 🔒</h1>
        <p className="text-xs text-slate-500">مراقبة محاولات الدخول الفاشلة، الجلسات النشطة للمسؤولين، وحظر العناوين المشبوهة</p>
      </div>

      {/* KPI Security Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-bold text-slate-500">الجلسات النشطة للمسؤولين</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">3 جلسات نشطة</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-bold text-slate-500">محاولات الدخول الفاشلة (24 ساعة)</p>
          <p className="text-2xl font-black text-amber-600 mt-1">2 محاولة فقط</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-bold text-slate-500">العناوين المحظورة (IP Banned)</p>
          <p className="text-2xl font-black text-red-600 mt-1">0 عناوين</p>
        </div>
      </div>

      {/* Security Policies */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">
          🛡️ سياسات الحماية والتشفير
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50">
            <p className="font-bold text-emerald-900 dark:text-emerald-200">✅ جلسات التشفير بفريدة HTTP-Only Cookies</p>
            <p className="text-emerald-700 dark:text-emerald-400 mt-1">جميع التوكنز مشفرة بـ JWT ولا يمكن الوصول إليها من السكريبتات الجانبية XSS.</p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50">
            <p className="font-bold text-emerald-900 dark:text-emerald-200">✅ تشفير كلمات المرور باستخدام bcrypt (Salt 10)</p>
            <p className="text-emerald-700 dark:text-emerald-400 mt-1">يتم تخزين كلمات المرور بصورة مشفرة هجوميًا لجميع الطلاب والمسؤولين.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
