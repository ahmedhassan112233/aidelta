'use client';

import React, { useState, useEffect } from 'react';
import { 
  Brain, Zap, FileText, HelpCircle, DollarSign, Users, 
  Settings, RefreshCw, Calendar, CheckCircle2, ShieldAlert 
} from 'lucide-react';

interface MetricState {
  totalRequests: number;
  totalTokensUsed: number;
  costEstimate: number;
  filesAnalyzed: number;
  quizzesGenerated: number;
}

interface UserUsageItem {
  userId: string;
  userName: string;
  userEmail: string;
  avatar: string;
  status: string;
  requestsCount: number;
  tokensCount: number;
  filesCount: number;
  quizzesCount: number;
  estimatedCost: number;
}

interface LimitsState {
  dailyRequestsLimit: number;
  dailyTokensLimit: number;
  maxFilesPerDay: number;
  maxQuizzesPerDay: number;
}

export default function AIUsageDashboardPage() {
  const [period, setPeriod] = useState<'today' | 'this_week' | 'this_month'>('today');
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<MetricState>({
    totalRequests: 0,
    totalTokensUsed: 0,
    costEstimate: 0,
    filesAnalyzed: 0,
    quizzesGenerated: 0,
  });
  const [userUsageList, setUserUsageList] = useState<UserUsageItem[]>([]);
  const [limits, setLimits] = useState<LimitsState>({
    dailyRequestsLimit: 50,
    dailyTokensLimit: 100000,
    maxFilesPerDay: 10,
    maxQuizzesPerDay: 20,
  });

  const [isLimitsModalOpen, setIsLimitsModalOpen] = useState(false);
  const [savingLimits, setSavingLimits] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchUsageData = async (selectedPeriod: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/ai/usage?period=${selectedPeriod}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setMetrics(data.metrics);
        setUserUsageList(data.userUsageList || []);
        if (data.globalLimits) setLimits(data.globalLimits);
      }
    } catch (err) {
      console.error('Failed to load AI usage stats', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsageData(period);
  }, [period]);

  const handleSaveLimits = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingLimits(true);
    setSuccessMsg('');
    try {
      const res = await fetch('/api/admin/ai/usage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(limits),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccessMsg('تم حفظ حدود الاستهلاك اليومية بنجاح!');
        setTimeout(() => setIsLimitsModalOpen(false), 1500);
      }
    } catch (err) {
      console.error('Failed to save limits', err);
    } finally {
      setSavingLimits(false);
    }
  };

  return (
    <div className="p-6 space-y-8 dir-rtl font-sans text-slate-100" dir="rtl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
        <div>
          <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 px-3.5 py-1.5 rounded-full text-xs font-bold mb-2">
            <Brain className="w-4 h-4" />
            <span>لوحة المراقبة والتكلفة الفعالة</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white">استهلاك الذكاء الاصطناعي والتكاليف</h1>
          <p className="text-slate-400 text-sm mt-1">
            متابعة دقيقة لاستخدام الطلبات، التوكنات، الملفات المحللة، والتكلفة التقديرية لنماذج Gemini.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Period Selector */}
          <div className="bg-slate-950 p-1.5 rounded-2xl border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setPeriod('today')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                period === 'today' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              اليوم
            </button>
            <button
              onClick={() => setPeriod('this_week')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                period === 'this_week' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              هذا الأسبوع
            </button>
            <button
              onClick={() => setPeriod('this_month')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                period === 'this_month' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              هذا الشهر
            </button>
          </div>

          {/* Limits Modal Button */}
          <button
            onClick={() => setIsLimitsModalOpen(true)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-2 transition"
          >
            <Settings className="w-4 h-4 text-sky-400" />
            <span>حدود الاستهلاك</span>
          </button>

          <button
            onClick={() => fetchUsageData(period)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2.5 rounded-2xl border border-slate-700 transition"
            title="تحديث البيانات"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-sky-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">إجمالي الطلبات</span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-white">{loading ? '...' : metrics.totalRequests.toLocaleString('ar-EG')}</span>
          <span className="block text-[11px] text-slate-500 mt-1">طلب معالج بالـ AI</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">التوكنات المستهلكة</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Brain className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-white">{loading ? '...' : metrics.totalTokensUsed.toLocaleString('ar-EG')}</span>
          <span className="block text-[11px] text-slate-500 mt-1">Tokens (Prompt + Answer)</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">التكلفة التقديرية</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-emerald-400">${loading ? '...' : metrics.costEstimate.toFixed(4)}</span>
          <span className="block text-[11px] text-slate-500 mt-1">تقدير بناءً على التعريفات</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">ملفات مُحللة (PDF/RAG)</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-white">{loading ? '...' : metrics.filesAnalyzed.toLocaleString('ar-EG')}</span>
          <span className="block text-[11px] text-slate-500 mt-1">استخراج وتفريغ ذكي</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">كويزات مُولدة</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <HelpCircle className="w-5 h-5" />
            </div>
          </div>
          <span className="text-2xl font-black text-white">{loading ? '...' : metrics.quizzesGenerated.toLocaleString('ar-EG')}</span>
          <span className="block text-[11px] text-slate-500 mt-1">اختبارات AI</span>
        </div>
      </div>

      {/* User Usage Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-sky-400" />
            <h2 className="text-lg font-bold text-white">الأكثر استهلاكاً من الطلاب</h2>
          </div>
          <span className="text-xs text-slate-400">أعلى {userUsageList.length} مستخدم خلال الفترة</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-950/60 text-slate-400 text-xs font-bold uppercase border-b border-slate-800">
              <tr>
                <th className="py-4 px-6">الطالب</th>
                <th className="py-4 px-6">الطلبات</th>
                <th className="py-4 px-6">التوكنات</th>
                <th className="py-4 px-6">ملفات RAG</th>
                <th className="py-4 px-6">كويزات</th>
                <th className="py-4 px-6">التكلفة التقديرية</th>
                <th className="py-4 px-6">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 text-sm">
                    جاري تحميل سجلات الاستهلاك...
                  </td>
                </tr>
              ) : userUsageList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 text-sm">
                    لا توجد سجلات استهلاك خلال هذه الفترة.
                  </td>
                </tr>
              ) : (
                userUsageList.map((item) => (
                  <tr key={item.userId} className="hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 font-semibold text-white">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-sky-400 text-xs">
                          {item.userName.charAt(0)}
                        </div>
                        <div>
                          <span className="block">{item.userName}</span>
                          <span className="block text-xs font-normal text-slate-400">{item.userEmail}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-bold">{item.requestsCount.toLocaleString('ar-EG')}</td>
                    <td className="py-4 px-6 font-mono text-sky-400">{item.tokensCount.toLocaleString('ar-EG')}</td>
                    <td className="py-4 px-6 text-slate-300">{item.filesCount}</td>
                    <td className="py-4 px-6 text-slate-300">{item.quizzesCount}</td>
                    <td className="py-4 px-6 font-mono text-emerald-400">${item.estimatedCost.toFixed(4)}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {item.status === 'active' ? 'نشط' : 'محظور'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editable Limits Modal */}
      {isLimitsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 dir-rtl" dir="rtl">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold text-white">تعديل حدود الاستهلاك اليومية للطلاب</h3>
              </div>
              <button
                onClick={() => setIsLimitsModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {successMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-2xl text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveLimits} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  حد الطلبات اليومية لكل طالب
                </label>
                <input
                  type="number"
                  value={limits.dailyRequestsLimit}
                  onChange={(e) => setLimits({ ...limits, dailyRequestsLimit: Number(e.target.value) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  حد التوكنات اليومي لكل طالب
                </label>
                <input
                  type="number"
                  value={limits.dailyTokensLimit}
                  onChange={(e) => setLimits({ ...limits, dailyTokensLimit: Number(e.target.value) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  الحد الأقصى لرفع وتحليل الملفات يومياً
                </label>
                <input
                  type="number"
                  value={limits.maxFilesPerDay}
                  onChange={(e) => setLimits({ ...limits, maxFilesPerDay: Number(e.target.value) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  الحد الأقصى لتوليد الاختبارات يومياً
                </label>
                <input
                  type="number"
                  value={limits.maxQuizzesPerDay}
                  onChange={(e) => setLimits({ ...limits, maxQuizzesPerDay: Number(e.target.value) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsLimitsModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2 rounded-xl text-xs transition"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={savingLimits}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-5 py-2 rounded-xl text-xs shadow-lg transition flex items-center gap-1.5"
                >
                  {savingLimits ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
