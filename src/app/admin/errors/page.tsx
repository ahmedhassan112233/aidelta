'use client';

import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  AlertCircle,
  Info,
  CheckCircle,
  Search,
  Filter,
  RefreshCw,
  Eye,
  Trash2,
  X,
  Server,
  Terminal,
  Activity,
  User,
  Clock,
  ExternalLink,
} from 'lucide-react';

interface ISystemError {
  _id: string;
  errorId: string;
  errorType: string;
  route: string;
  feature: string;
  message: string;
  timestamp: string;
  userId?: string;
  requestId?: string;
  browser?: string;
  os?: string;
  device?: string;
  httpStatus?: number;
  provider?: string;
  model?: string;
  severity: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
  status: 'Open' | 'Investigating' | 'Resolved' | 'Ignored';
  occurrences: number;
  lastSeenAt: string;
  stackTrace?: string;
}

export default function AdminErrorCenterPage() {
  const [errors, setErrors] = useState<ISystemError[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [metrics, setMetrics] = useState({
    criticalCount: 0,
    errorCount: 0,
    warningCount: 0,
    openCount: 0,
  });

  const [selectedError, setSelectedError] = useState<ISystemError | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchErrors = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        search,
        severity: severityFilter,
        status: statusFilter,
        page: String(page),
        limit: '15',
      });
      const res = await fetch(`/api/admin/errors?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setErrors(data.data || []);
        setTotalPages(data.pagination?.totalPages || 1);
        if (data.metrics) {
          setMetrics(data.metrics);
        }
      }
    } catch (err) {
      console.error('Failed to fetch errors:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchErrors();
  }, [search, severityFilter, statusFilter, page]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    try {
      const res = await fetch('/api/admin/errors', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchErrors();
        if (selectedError && selectedError._id === id) {
          setSelectedError({ ...selectedError, status: newStatus as any });
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteError = async (id: string) => {
    if (!confirm('هل أنت تأكد من إزالة هذا السجل؟')) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/admin/errors?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSelectedError(null);
        fetchErrors();
      }
    } catch (err) {
      console.error('Failed to delete error:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleResolveAll = async () => {
    if (!confirm('هل تريد علام جميع الأخطاء المفتوحة كـ محلولة؟')) return;
    try {
      const res = await fetch('/api/admin/errors?action=resolve_all', { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchErrors();
      }
    } catch (err) {
      console.error('Failed to resolve all:', err);
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-rose-500/10 border border-rose-500/30 text-rose-400">
            <ShieldAlert className="w-3.5 h-3.5" /> حرِج للغاية
          </span>
        );
      case 'ERROR':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5" /> خطأ نظام
          </span>
        );
      case 'WARNING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/10 border border-yellow-500/30 text-yellow-400">
            <AlertCircle className="w-3.5 h-3.5" /> تحذير
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/10 border border-sky-500/30 text-sky-400">
            <Info className="w-3.5 h-3.5" /> معلومات
          </span>
        );
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Open':
        return <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-500/20 text-rose-300">مفتوح</span>;
      case 'Investigating':
        return <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/20 text-amber-300">قيد التحقيق</span>;
      case 'Resolved':
        return <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300">محلول</span>;
      default:
        return <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-700 text-slate-300">تجربة</span>;
    }
  };

  return (
    <div className="space-y-8 p-6 text-slate-100 dir-rtl" dir="rtl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-rose-500/10 text-rose-400 p-3 rounded-2xl border border-rose-500/20">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white">مركز مراقبة أخطاء النظام</h1>
              <p className="text-xs md:text-sm text-slate-400 mt-1">
                رصد دقيق لكافة استثناءات الـ API، أخطاء الذكاء الاصطناعي، وثغرات الاستجابة.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchErrors}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl border border-slate-700 transition"
          >
            <RefreshCw className="w-4 h-4 text-sky-400" />
            <span>تحديث البيانات</span>
          </button>
          <button
            onClick={handleResolveAll}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-600/20 transition"
          >
            <CheckCircle className="w-4 h-4" />
            <span>حل جميع المفتوحة</span>
          </button>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-slate-900/80 border border-rose-500/30 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block mb-1">أخطاء حرجة (Critical)</span>
            <span className="text-3xl font-black text-rose-400">{metrics.criticalCount}</span>
          </div>
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-amber-500/30 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block mb-1">أخطاء الخادم (Errors)</span>
            <span className="text-3xl font-black text-amber-400">{metrics.errorCount}</span>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-yellow-500/30 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block mb-1">تحذيرات التنبيه (Warnings)</span>
            <span className="text-3xl font-black text-yellow-400">{metrics.warningCount}</span>
          </div>
          <div className="p-3 bg-yellow-500/10 text-yellow-400 rounded-xl">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-sky-500/30 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block mb-1">السجلات المفتوحة (Open)</span>
            <span className="text-3xl font-black text-sky-400">{metrics.openCount}</span>
          </div>
          <div className="p-3 bg-sky-500/10 text-sky-400 rounded-xl">
            <Activity className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بمعرف الخطأ (UNI-X)، المسار، أو النص..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-sm text-white focus:outline-none focus:border-sky-500 transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="">جميع الدرجات</option>
              <option value="CRITICAL">حرِج (CRITICAL)</option>
              <option value="ERROR">خطأ (ERROR)</option>
              <option value="WARNING">تحذير (WARNING)</option>
              <option value="INFO">معلومات (INFO)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="">جميع الحالات</option>
              <option value="Open">مفتوح (Open)</option>
              <option value="Investigating">قيد التحقيق (Investigating)</option>
              <option value="Resolved">محلول (Resolved)</option>
              <option value="Ignored">تجاهل (Ignored)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Errors Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs md:text-sm text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 font-bold border-b border-slate-800 text-xs">
              <tr>
                <th className="p-4">رمز الخطأ</th>
                <th className="p-4">النوع والخطورة</th>
                <th className="p-4">المسار والميزة</th>
                <th className="p-4">رسالة الخطأ</th>
                <th className="p-4 text-center">التكرار</th>
                <th className="p-4">الحالة</th>
                <th className="p-4">آخر ظهور</th>
                <th className="p-4 text-center">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-sky-400" />
                    <span>جاري تحميل سجلات الخطأ...</span>
                  </td>
                </tr>
              ) : errors.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    لا توجد سجلات أخطاء مطابقة للبحث.
                  </td>
                </tr>
              ) : (
                errors.map((err) => (
                  <tr key={err._id} className="hover:bg-slate-800/40 transition">
                    <td className="p-4 font-mono text-sky-400 font-bold">{err.errorId}</td>
                    <td className="p-4 space-y-1">
                      <div>{getSeverityBadge(err.severity)}</div>
                      <span className="text-[10px] text-slate-500 font-mono block">{err.errorType}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-slate-200 block dir-ltr text-right">{err.route}</span>
                      <span className="text-xs text-sky-400/80">{err.feature}</span>
                    </td>
                    <td className="p-4 max-w-xs truncate text-slate-300" title={err.message}>
                      {err.message}
                    </td>
                    <td className="p-4 text-center">
                      <span className="px-2.5 py-1 rounded-full text-xs font-black bg-slate-800 text-slate-200">
                        {err.occurrences}x
                      </span>
                    </td>
                    <td className="p-4">{getStatusBadge(err.status)}</td>
                    <td className="p-4 text-xs text-slate-400">
                      {new Date(err.lastSeenAt).toLocaleString('ar-EG', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => setSelectedError(err)}
                        className="bg-sky-600/20 hover:bg-sky-600 text-sky-300 hover:text-white p-2 rounded-xl border border-sky-500/30 transition"
                        title="عرض التفاصيل"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>الصفحة {page} من {totalPages}</span>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 disabled:opacity-40"
            >
              السابقة
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 disabled:opacity-40"
            >
              التالية
            </button>
          </div>
        </div>
      </div>

      {/* Error Details Modal */}
      {selectedError && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-3xl rounded-3xl p-6 space-y-6 shadow-2xl relative my-8">
            <button
              onClick={() => setSelectedError(null)}
              className="absolute top-6 left-6 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="p-3 bg-rose-500/10 text-rose-400 rounded-2xl">
                <Terminal className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">تفاصيل الخطأ: {selectedError.errorId}</h3>
                  {getSeverityBadge(selectedError.severity)}
                </div>
                <span className="text-xs text-slate-400 dir-ltr text-right block mt-0.5">
                  {selectedError.route} — {selectedError.feature}
                </span>
              </div>
            </div>

            {/* Grid Metadata */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-950 p-4 rounded-2xl text-xs">
              <div>
                <span className="text-slate-500 block mb-1">نوع الخطأ</span>
                <span className="font-mono font-bold text-sky-400">{selectedError.errorType}</span>
              </div>
              <div>
                <span className="text-slate-500 block mb-1">حالة الاستجابة</span>
                <span className="font-bold text-slate-200">{selectedError.httpStatus || 500}</span>
              </div>
              <div>
                <span className="text-slate-500 block mb-1">عدد التكرارات</span>
                <span className="font-bold text-amber-400">{selectedError.occurrences} مرات</span>
              </div>
              <div>
                <span className="text-slate-500 block mb-1">الحالة الحالية</span>
                {getStatusBadge(selectedError.status)}
              </div>
            </div>

            {/* AI Provider Details if applicable */}
            {selectedError.provider && (
              <div className="bg-sky-950/40 border border-sky-500/20 p-3 rounded-xl text-xs flex items-center justify-between text-sky-300">
                <span>مزود الذكاء الاصطناعي: <strong>{selectedError.provider}</strong> ({selectedError.model || 'Default'})</span>
                <Server className="w-4 h-4 text-sky-400" />
              </div>
            )}

            {/* Safe Message */}
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-bold block">رسالة الخطأ الآمنة:</label>
              <div className="bg-slate-950 p-4 rounded-xl text-sm font-mono text-rose-300 border border-slate-800 break-words dir-ltr text-left">
                {selectedError.message}
              </div>
            </div>

            {/* Safe Stack Trace */}
            {selectedError.stackTrace && (
              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-bold block">تتبع التكديس الفني (Safe Stack Trace):</label>
                <pre className="bg-slate-950 p-4 rounded-xl text-xs font-mono text-slate-300 border border-slate-800 max-h-48 overflow-y-auto dir-ltr text-left whitespace-pre-wrap">
                  {selectedError.stackTrace}
                </pre>
              </div>
            )}

            {/* User Agent Info */}
            <div className="bg-slate-950/60 p-3 rounded-xl text-xs text-slate-400 flex items-center justify-between">
              <span>المتصفح: {selectedError.browser} | النظام: {selectedError.os} | الجهاز: {selectedError.device}</span>
              <span className="text-[10px] text-slate-500">أول ظهور: {new Date(selectedError.timestamp).toLocaleString('ar-EG')}</span>
            </div>

            {/* Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  disabled={actionLoading}
                  onClick={() => handleUpdateStatus(selectedError._id, 'Investigating')}
                  className="bg-amber-600/20 hover:bg-amber-600 text-amber-300 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition border border-amber-500/30"
                >
                  قيد التحقيق
                </button>
                <button
                  disabled={actionLoading}
                  onClick={() => handleUpdateStatus(selectedError._id, 'Resolved')}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-md"
                >
                  تعليم كـ محلول
                </button>
                <button
                  disabled={actionLoading}
                  onClick={() => handleUpdateStatus(selectedError._id, 'Ignored')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold transition"
                >
                  تجاهل
                </button>
              </div>

              <button
                disabled={actionLoading}
                onClick={() => handleDeleteError(selectedError._id)}
                className="bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition border border-rose-500/30 flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> حذف السجل
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
