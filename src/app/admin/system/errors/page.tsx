'use client';

import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, ShieldAlert, CheckCircle2, RefreshCw, 
  Trash2, Filter, Bug, Server, ShieldX 
} from 'lucide-react';

interface MetricsState {
  totalErrors: number;
  unresolvedErrors: number;
  rateLimitErrors: number;
  authErrors: number;
  serverErrors: number;
}

interface ErrorLogItem {
  id: string;
  feature: string;
  model: string;
  statusCode: number;
  errorMessage: string;
  rawError?: string;
  status: 'unresolved' | 'resolved';
  userName: string;
  userEmail: string;
  createdAt: string;
}

export default function AdminErrorMonitoringPage() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'unresolved' | 'resolved'>('unresolved');
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<MetricsState>({
    totalErrors: 0,
    unresolvedErrors: 0,
    rateLimitErrors: 0,
    authErrors: 0,
    serverErrors: 0,
  });
  const [logs, setLogs] = useState<ErrorLogItem[]>([]);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchErrorLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/system/errors?status=${filterStatus}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setMetrics(data.metrics);
        setLogs(data.logs || []);
      }
    } catch (err) {
      console.error('Failed to fetch error logs', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchErrorLogs();
  }, [filterStatus]);

  const handleResolve = async (id: string) => {
    setActionLoading(true);
    try {
      const res = await fetch('/api/admin/system/errors', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logId: id }),
      });
      if (res.ok) {
        fetchErrorLogs();
      }
    } catch (err) {
      console.error('Failed to resolve log', err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleResolveAll = async () => {
    if (!confirm('هل أنت تأكد من علم جميع الأخطاء كـ محلولة؟')) return;
    setActionLoading(true);
    try {
      const res = await fetch('/api/admin/system/errors', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolveAll: true }),
      });
      if (res.ok) {
        fetchErrorLogs();
      }
    } catch (err) {
      console.error('Failed to resolve all', err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleClearResolved = async () => {
    if (!confirm('هل تريد حذف السجلات المحلولة نهائياً؟')) return;
    setActionLoading(true);
    try {
      const res = await fetch('/api/admin/system/errors', { method: 'DELETE' });
      if (res.ok) {
        fetchErrorLogs();
      }
    } catch (err) {
      console.error('Failed to clear resolved logs', err);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-8 dir-rtl font-sans text-slate-100" dir="rtl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
        <div>
          <div className="inline-flex items-center gap-2 bg-rose-500/10 text-rose-400 px-3.5 py-1.5 rounded-full text-xs font-bold mb-2">
            <Bug className="w-4 h-4" />
            <span>مراقبة الأخطاء والاستثناءات الحية</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white">سجل أخطاء الذكاء الاصطناعي والنظام</h1>
          <p className="text-slate-400 text-sm mt-1">
            تسجيل حقيقي ومباشر لأي فشل في طلبات Gemini API مع تصنيف الأكواد والرسائل الأمنية.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleResolveAll}
            disabled={actionLoading || metrics.unresolvedErrors === 0}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs px-4 py-2.5 rounded-2xl shadow-lg transition flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>حل الجميع</span>
          </button>

          <button
            onClick={handleClearResolved}
            disabled={actionLoading}
            className="bg-slate-800 hover:bg-slate-700 text-rose-400 border border-slate-700 font-bold text-xs px-4 py-2.5 rounded-2xl transition flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>حذف المحلولة</span>
          </button>

          <button
            onClick={fetchErrorLogs}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2.5 rounded-2xl border border-slate-700 transition"
            title="تحديث البيانات"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-sky-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Metric Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">إجمالي الأخطاء</span>
            <div className="p-2 rounded-xl bg-slate-800 text-slate-300">
              <Bug className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-white">{metrics.totalErrors}</span>
          <span className="block text-[11px] text-slate-500 mt-1">سجل مسجل</span>
        </div>

        <div className="bg-slate-900/80 border border-rose-500/20 bg-rose-950/10 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-rose-300">أخطاء قيد المتابعة</span>
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-rose-400">{metrics.unresolvedErrors}</span>
          <span className="block text-[11px] text-rose-300/60 mt-1">تحتاج معالجة</span>
        </div>

        <div className="bg-slate-900/80 border border-amber-500/20 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-amber-400">تجاوز الحدود (429)</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-amber-400">{metrics.rateLimitErrors}</span>
          <span className="block text-[11px] text-slate-500 mt-1">Rate Limit Exhausted</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">أخطاء المصادقة (401)</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <ShieldX className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-white">{metrics.authErrors}</span>
          <span className="block text-[11px] text-slate-500 mt-1">Invalid Key / Session</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">أخطاء الخادم (500)</span>
            <div className="p-2 rounded-xl bg-red-500/10 text-red-400">
              <Server className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-red-400">{metrics.serverErrors}</span>
          <span className="block text-[11px] text-slate-500 mt-1">Internal Exception</span>
        </div>
      </div>

      {/* Logs Table with Filters */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bug className="w-5 h-5 text-rose-400" />
            <h2 className="text-lg font-bold text-white">تفاصيل الأخطاء المسجلة</h2>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <Filter className="w-4 h-4 text-slate-500 mr-2" />
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filterStatus === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setFilterStatus('unresolved')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filterStatus === 'unresolved' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              قيد المتابعة
            </button>
            <button
              onClick={() => setFilterStatus('resolved')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filterStatus === 'resolved' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              المحلولة
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-950/60 text-slate-400 text-xs font-bold uppercase border-b border-slate-800">
              <tr>
                <th className="py-4 px-6">الوقت</th>
                <th className="py-4 px-6">الميزة / النمط</th>
                <th className="py-4 px-6">الرمز</th>
                <th className="py-4 px-6">رسالة الخطأ الامنة</th>
                <th className="py-4 px-6">المستخدم</th>
                <th className="py-4 px-6">الحالة</th>
                <th className="py-4 px-6">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 text-sm">
                    جاري تحميل سجلات الأخطاء...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 text-sm">
                    لا توجد أخطاء مسجلة تتماشى مع الفلتر الحالي.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 text-xs text-slate-400 font-mono">
                      {new Date(log.createdAt).toLocaleString('ar-EG')}
                    </td>
                    <td className="py-4 px-6 font-bold text-white">
                      <span className="bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 text-xs">
                        {log.feature}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-mono">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        log.statusCode === 429 ? 'bg-amber-500/10 text-amber-400' :
                        log.statusCode === 401 ? 'bg-purple-500/10 text-purple-400' : 'bg-rose-500/10 text-rose-400'
                      }`}>
                        {log.statusCode}
                      </span>
                    </td>
                    <td className="py-4 px-6 max-w-md font-sans text-xs text-rose-300 leading-relaxed truncate">
                      {log.errorMessage}
                    </td>
                    <td className="py-4 px-6 text-xs">
                      <span className="block font-semibold text-white">{log.userName}</span>
                      <span className="block text-slate-500">{log.userEmail}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                        log.status === 'resolved' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {log.status === 'resolved' ? 'محلول' : 'قيد المتابعة'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      {log.status === 'unresolved' ? (
                        <button
                          onClick={() => handleResolve(log.id)}
                          disabled={actionLoading}
                          className="bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition"
                        >
                          تعديل إلى محلول
                        </button>
                      ) : (
                        <span className="text-xs text-slate-500">تم الحل</span>
                      )}
                    </td>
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
