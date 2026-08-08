'use client';

import React, { useState, useEffect } from 'react';

export default function ReportsManagementPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = () => {
    setLoading(true);
    fetch('/api/admin/moderation?type=reports')
      .then((r) => r.json())
      .then((d) => {
        setReports(d.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleResolve = async (reportId: string, action: 'resolved' | 'dismissed') => {
    try {
      const res = await fetch('/api/admin/moderation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'reports', reportId, action })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      alert('تم تحديث حالة البلاغ');
      fetchReports();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">بلاغات المستخدمين (User Reports) 🚨</h1>
          <p className="text-xs text-slate-500">متابعة البلاغات المقدمة ضد منشورات أو مستخدمين أو ملفات ومراجعة أسبابها</p>
        </div>
        <button onClick={fetchReports} className="px-4 py-2 bg-sky-600 text-white text-xs font-bold rounded-xl shadow">
          تحديث البلاغات 🔄
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm space-y-4">
        {loading ? (
          <p className="text-center text-slate-400 p-8">جاري تحميل قائمة البلاغات... ⏳</p>
        ) : reports.length === 0 ? (
          <p className="text-center text-slate-400 p-8">لا توجد بلاغات معلقة حالياً! 💫</p>
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => (
              <div key={rep._id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 text-[10px] font-bold">
                      نوع الهدف: {rep.targetType}
                    </span>
                    <span className="text-xs text-slate-400">المبلغ: {rep.reporterId?.name || 'طالب'}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">السبب: {rep.reason}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => handleResolve(rep._id, 'resolved')} className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-xl">معالجة وإنهاء ✅</button>
                  <button onClick={() => handleResolve(rep._id, 'dismissed')} className="px-3 py-1.5 bg-slate-400 text-white text-xs font-bold rounded-xl">تجاهل البلاغ ❌</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
