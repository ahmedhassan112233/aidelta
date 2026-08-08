'use client';

import React, { useState, useEffect } from 'react';

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = () => {
    setLoading(true);
    fetch('/api/admin/audit-logs')
      .then((r) => r.json())
      .then((d) => {
        setLogs(d.logs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">سجل إجراءات الإدارة (Audit Logs) 📋</h1>
          <p className="text-xs text-slate-500">تتبع دقيق وشامل لكافة تصرفات المسؤولين (اسم المسؤول، نوع الإجراء، الهدف، العنوان IP، والتاريخ)</p>
        </div>
        <button onClick={fetchLogs} className="px-4 py-2 bg-sky-600 text-white text-xs font-bold rounded-xl shadow">
          تحديث السجل 🔄
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3.5">المسؤول (Admin)</th>
                <th className="p-3.5">الإجراء المتخذ (Action)</th>
                <th className="p-3.5">الهدف (Target)</th>
                <th className="p-3.5">عنوان IP</th>
                <th className="p-3.5">النتيجة</th>
                <th className="p-3.5">التاريخ والوقت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-slate-800 dark:text-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">جاري تحميل سجلات الإدارة... ⏳</td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">لا توجد سجلات مسجلة حتى الآن</td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log._id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30">
                    <td className="p-3.5 font-bold text-sky-600 dark:text-sky-400">{log.adminUsername}</td>
                    <td className="p-3.5 font-semibold">{log.action}</td>
                    <td className="p-3.5 text-slate-500">{log.target}</td>
                    <td className="p-3.5 font-mono text-[11px] text-slate-400">{log.ip || '127.0.0.1'}</td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${log.result === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                        {log.result === 'success' ? 'نجاح ✅' : 'فشل ❌'}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-400 text-[11px]">{new Date(log.createdAt).toLocaleString('ar-EG')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
