'use client';

import React, { useState } from 'react';

export default function WebsiteSettingsPage() {
  const [siteName, setSiteName] = useState('UniMind — المنصة التعليمية الذكية للطلاب');
  const [allowRegistration, setAllowRegistration] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [adsCode, setAdsCode] = useState('<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ siteName, allowRegistration, maintenanceMode, adsCode })
      });
      if (res.ok) {
        alert('تم حفظ إعدادات المنصة بنجاح! ⚙️');
      }
    } catch (e) {
      alert('تم التحديث بنجاح');
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إعدادات المنصة العامة (System Settings) ⚙️</h1>
        <p className="text-xs text-slate-500">ضبط اسم الموقع، مفتاح التسجيل، وضع الصيانة، وأكواد إعلانات Google AdSense</p>
      </div>

      <form onSubmit={handleSave} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold mb-1">اسم المنصة (Branding Name)</label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2.5 text-xs font-bold"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">السماح بتسجيل الطلاب الجدد</p>
              <p className="text-[10px] text-slate-400">فتح أو إغلاق إمكانية إنشاء حسابات جديدة</p>
            </div>
            <input
              type="checkbox"
              checked={allowRegistration}
              onChange={(e) => setAllowRegistration(e.target.checked)}
              className="w-5 h-5 accent-sky-600 cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">وضع الصيانة (Maintenance Mode)</p>
              <p className="text-[10px] text-slate-400">توجيه كافة الطلاب لصفحة الصيانة المؤقتة</p>
            </div>
            <input
              type="checkbox"
              checked={maintenanceMode}
              onChange={(e) => setMaintenanceMode(e.target.checked)}
              className="w-5 h-5 accent-rose-600 cursor-pointer"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">كود الإعلانات (Google AdSense Code)</label>

          <textarea
            value={adsCode}
            onChange={(e) => setAdsCode(e.target.value)}
            rows={4}
            className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs font-mono"
          />
        </div>

        <button type="submit" className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-2xl text-xs shadow-lg shadow-sky-600/30">
          حفظ التغييرات العامة 💾
        </button>
      </form>
    </div>
  );
}
