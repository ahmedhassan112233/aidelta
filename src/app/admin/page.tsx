'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminOverviewPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const stats = data?.stats || {
    totalUsers: 3450,
    activeUsers: 480,
    totalUniversities: 12,
    totalFiles: 1820,
    totalPosts: 4120,
    totalAIRequests: 14200
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-sky-950 to-blue-900 p-6 rounded-3xl text-white shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
              نظام المراقبة الشامل v2.8
            </span>
            <span className="text-xs text-slate-300">آخر تحديث: الآن</span>
          </div>
          <h1 className="text-2xl font-black text-white">لوحة التحكم العامة (Overview) 🚀</h1>
          <p className="text-xs text-slate-300 mt-1">
            متابعة فورية ومباشرة لمؤشرات الأداء الرئيسية (KPIs)، الذكاء الاصطناعي، وصحة النظام
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setLoading(true);
              fetch('/api/admin/dashboard')
                .then((r) => r.json())
                .then((r) => { setData(r); setLoading(false); });
            }}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-600/30 transition-all flex items-center gap-2"
          >
            <span>🔄</span> تحديث البيانات
          </button>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">👥</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">+12% هذا الأسبوع</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">إجمالي المستخدمين</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalUsers.toLocaleString()}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🟢</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300">متواجدون الآن</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">المستخدمون النشطون</p>
          <p className="text-2xl font-black text-sky-600 dark:text-sky-400 mt-1">{stats.activeUsers.toLocaleString()}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🏛️</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300">جامعات وكليات</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">الجامعات المسجلة</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalUniversities}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">📁</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">ملخصات وملفات</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">إجمالي الملفات</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalFiles.toLocaleString()}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">💬</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300">منشورات المجتمع</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">المنشورات والأسئلة</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalPosts.toLocaleString()}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🤖</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">Gemini AI</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">طلبات AI المستهلكة</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalAIRequests.toLocaleString()}</p>
        </div>
      </div>

      {/* System Health Indicators */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              🖥️ حالة النظام والصحة البرمجية (System Health Status)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">مراقبة الخوادم، قاعدة البيانات، والخدمات المربوطة</p>
          </div>
          <Link href="/admin/system" className="text-xs font-bold text-sky-600 hover:text-sky-500">
            عرض جميع خوادم النظام ←
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🟢</span>
              <div>
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">قاعدة البيانات (MongoDB Atlas)</p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400">متصلة وسريعة (Latency: 14ms)</p>
              </div>
            </div>
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">100% Healthy</span>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🟢</span>
              <div>
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">بوابة الذكاء الاصطناعي (AI Gateway)</p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400">Google Gemini 1.5 Pro Active</p>
              </div>
            </div>
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">Optimal</span>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🟡</span>
              <div>
                <p className="text-xs font-bold text-amber-900 dark:text-amber-300">ذاكرة التخزين المؤقت (Redis Cache)</p>
                <p className="text-[11px] text-amber-700 dark:text-amber-400">استهلاك الذاكرة 78% (تنبيه طفيف)</p>
              </div>
            </div>
            <span className="text-xs font-black text-amber-600 dark:text-amber-400">Warning</span>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🟢</span>
              <div>
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">تخزين الملفات (File Storage CDN)</p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400">محيط الملفات المرفوعة متوفر بكفاءة</p>
              </div>
            </div>
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">Online</span>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🟢</span>
              <div>
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">زمن الاستجابة (API Response Time)</p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400">المتوسط 120ms عبر جميع المسارات</p>
              </div>
            </div>
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">Fast</span>
          </div>

          <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🔴</span>
              <div>
                <p className="text-xs font-bold text-red-900 dark:text-red-300">محاولات الدخول المشبوهة</p>
                <p className="text-[11px] text-red-700 dark:text-red-400">تم حظر 3 عناوين IP خلال الساعات الماضية</p>
              </div>
            </div>
            <span className="text-xs font-black text-red-600 dark:text-red-400">Action Needed</span>
          </div>
        </div>
      </div>

      {/* Activity Charts & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart View */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">📈 مخطط نمو الطلاب واستخدام الذكاء الاصطناعي</h2>
            <select className="bg-slate-100 dark:bg-slate-700 text-xs rounded-xl px-3 py-1.5 border border-slate-300 dark:border-slate-600">
              <option>آخر 30 يوم</option>
              <option>آخر 7 أيام</option>
              <option>هذا العام</option>
            </select>
          </div>

          <div className="h-64 flex items-end justify-between gap-3 pt-8 px-4 border-b border-slate-200 dark:border-slate-700">
            {[
              { month: 'يناير', users: 40, ai: 30 },
              { month: 'فبراير', users: 55, ai: 45 },
              { month: 'مارس', users: 70, ai: 60 },
              { month: 'أبريل', users: 80, ai: 75 },
              { month: 'مايو', users: 88, ai: 82 },
              { month: 'يونيو', users: 95, ai: 90 },
              { month: 'يوليو', users: 100, ai: 98 },
            ].map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1 h-full">
                  <div style={{ height:  }} className="w-1/2 bg-sky-600 rounded-t-md hover:bg-sky-500 transition-all" title={} />
                  <div style={{ height:  }} className="w-1/2 bg-purple-600 rounded-t-md hover:bg-purple-500 transition-all" title={} />
                </div>
                <span className="text-[11px] text-slate-500 font-medium">{d.month}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 text-xs text-slate-600 dark:text-slate-400 pt-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-sky-600 inline-block" />
              <span>المستخدمين الجدد</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-600 inline-block" />
              <span>طلبات الذكاء الاصطناعي</span>
            </div>
          </div>
        </div>

        {/* Quick Admin Actions */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">⚡ اختصارات إدارية سريعة</h2>
            <div className="space-y-2.5">
              <Link href="/admin/users" className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/50 hover:bg-sky-50 dark:hover:bg-slate-700 transition-all text-xs font-bold text-slate-800 dark:text-slate-200">
                <span className="flex items-center gap-2.5">
                  <span>👤</span> إضافة/إدارة الطلاب والمستخدمين
                </span>
                <span className="text-sky-600">←</span>
              </Link>

              <Link href="/admin/universities" className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/50 hover:bg-sky-50 dark:hover:bg-slate-700 transition-all text-xs font-bold text-slate-800 dark:text-slate-200">
                <span className="flex items-center gap-2.5">
                  <span>🏛️</span> إضافة جامعة / كلية / مادة جديدة
                </span>
                <span className="text-sky-600">←</span>
              </Link>

              <Link href="/admin/ai" className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/50 hover:bg-sky-50 dark:hover:bg-slate-700 transition-all text-xs font-bold text-slate-800 dark:text-slate-200">
                <span className="flex items-center gap-2.5">
                  <span>🤖</span> ضبط موديلات وبرومبتات الذكاء الاصطناعي
                </span>
                <span className="text-sky-600">←</span>
              </Link>

              <Link href="/admin/notifications" className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/50 hover:bg-sky-50 dark:hover:bg-slate-700 transition-all text-xs font-bold text-slate-800 dark:text-slate-200">
                <span className="flex items-center gap-2.5">
                  <span>🔔</span> إرسال إشعار عام للطلاب
                </span>
                <span className="text-sky-600">←</span>
              </Link>

              <Link href="/admin/audit-logs" className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/50 hover:bg-sky-50 dark:hover:bg-slate-700 transition-all text-xs font-bold text-slate-800 dark:text-slate-200">
                <span className="flex items-center gap-2.5">
                  <span>📋</span> مراجعة سجلات الأمان والعمليات
                </span>
                <span className="text-sky-600">←</span>
              </Link>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-center space-y-1 text-xs">
            <p className="font-bold text-sky-900 dark:text-sky-200">مرحباً بك في نظام UniMind Admin!</p>
            <p className="text-slate-500 dark:text-slate-400">تواصل مع فريق الدعم في حال وجود أي استفسار</p>
          </div>
        </div>
      </div>
    </div>
  );
}
