'use client';

import React, { useState, useEffect } from 'react';
import { 
  Cpu, Activity, Zap, AlertTriangle, ShieldCheck, RefreshCw, 
  ArrowUp, ArrowDown, Power, Play, CheckCircle2, XCircle, Clock, Key
} from 'lucide-react';

interface AIProviderStats {
  totalRequests: number;
  successCount: number;
  rateLimit429Count: number;
  failureCount: number;
  avgLatencyMs: number;
  lastSuccessAt?: string;
  lastFailureAt?: string;
  cooldownUntil?: string;
  healthStatus: 'Active' | 'Healthy' | 'Rate Limited' | 'Temporarily Failed' | 'Disabled' | 'Unknown';
  lastErrorMsg?: string;
}

interface AIProviderInfo {
  id: string;
  name: string;
  envVarName: string;
  keyMasked: string;
  priority: number;
  isEnabled: boolean;
  stats: AIProviderStats;
}

interface ProbeResult {
  success: boolean;
  providerId: string;
  envVarName: string;
  latencyMs: number;
  responseText?: string;
  statusCode?: number;
  error?: string;
}

export default function AdminAIProvidersPage() {
  const [providers, setProviders] = useState<AIProviderInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [testingId, setTestingId] = useState<string | null>(null);
  const [probeResult, setProbeResult] = useState<ProbeResult | null>(null);

  const fetchProviders = async () => {
    try {
      setRefreshing(true);
      const res = await fetch('/api/admin/ai/providers');
      const data = await res.json();
      if (data.success) {
        setProviders(data.providers || []);
      }
    } catch (err) {
      console.error('Failed to fetch AI providers:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProviders();
    const interval = setInterval(fetchProviders, 10000); // Auto refresh stats every 10s
    return () => clearInterval(interval);
  }, []);

  const handleToggleEnable = async (providerId: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/admin/ai/providers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerId,
          isEnabled: !currentStatus,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setProviders(data.providers);
      }
    } catch (err) {
      console.error('Failed to update provider status:', err);
    }
  };

  const handleResetHealth = async (providerId: string) => {
    try {
      const res = await fetch('/api/admin/ai/providers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerId,
          resetHealth: true,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setProviders(data.providers);
      }
    } catch (err) {
      console.error('Failed to reset health status:', err);
    }
  };

  const handlePriorityChange = async (providerId: string, newPriority: number) => {
    try {
      const res = await fetch('/api/admin/ai/providers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerId,
          priority: Math.max(1, newPriority),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setProviders(data.providers);
      }
    } catch (err) {
      console.error('Failed to change priority:', err);
    }
  };

  const handleTestProbe = async (providerId: string) => {
    try {
      setTestingId(providerId);
      setProbeResult(null);
      const res = await fetch('/api/admin/ai/providers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'test',
          providerId,
        }),
      });
      const data = await res.json();
      if (data.success && data.probe) {
        setProbeResult(data.probe);
        if (data.providers) {
          setProviders(data.providers);
        }
      } else {
        setProbeResult({
          success: false,
          providerId,
          envVarName: providerId,
          latencyMs: 0,
          error: data.error || 'Failed probe test.',
        });
      }
    } catch (err: any) {
      setProbeResult({
        success: false,
        providerId,
        envVarName: providerId,
        latencyMs: 0,
        error: err?.message || 'Network error during probe.',
      });
    } finally {
      setTestingId(null);
    }
  };

  const getHealthBadge = (status: AIProviderStats['healthStatus'], isEnabled: boolean) => {
    if (!isEnabled) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700">
          <Power className="w-3.5 h-3.5 text-slate-500" />
          <span>معطل (Disabled)</span>
        </span>
      );
    }

    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 shadow-sm">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>نشط الآن (Active)</span>
          </span>
        );
      case 'Healthy':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/80 text-blue-400 border border-blue-500/30">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>مستقر (Healthy)</span>
          </span>
        );
      case 'Rate Limited':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-950/80 text-amber-400 border border-amber-500/30">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>تجاوز المعدل (429 Rate Limited)</span>
          </span>
        );
      case 'Temporarily Failed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-950/80 text-rose-400 border border-rose-500/30">
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>خطأ مؤقت (Failed)</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>غير معروف</span>
          </span>
        );
    }
  };

  const totalDetected = providers.length;
  const activeCount = providers.filter(p => p.isEnabled && (p.stats.healthStatus === 'Healthy' || p.stats.healthStatus === 'Active')).length;
  const cooldownCount = providers.filter(p => p.stats.healthStatus === 'Rate Limited' || p.stats.healthStatus === 'Temporarily Failed').length;
  const totalRequests = providers.reduce((acc, p) => acc + (p.stats.totalRequests || 0), 0);
  const totalRateLimits = providers.reduce((acc, p) => acc + (p.stats.rateLimit429Count || 0), 0);
  const avgLatency = Math.round(
    providers.reduce((acc, p) => acc + (p.stats.avgLatencyMs || 0), 0) / (providers.length || 1)
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans dir-rtl" dir="rtl">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 bg-sky-950/80 border border-sky-500/30 text-sky-400 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <Cpu className="w-4 h-4" />
            <span>نظام التناوب التلقائي ومنع الانقطاع (Auto-Failover Engine)</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            موزع مفاتيح ومزودي الذكاء الاصطناعي
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            اكتشاف وتوزيع وإدارة مفاتيح Gemini API مع تحويل الطلبات تلقائياً (Failover) عند تجاوز معدل الاستخدام (429 Rate Limit).
          </p>
        </div>

        <button
          onClick={fetchProviders}
          disabled={refreshing}
          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2.5 rounded-xl font-bold text-sm transition shadow-sm self-start md:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-sky-400' : ''}`} />
          <span>تحديث الحالة</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">المفاتيح المكتشفة بالبيئة</span>
            <Key className="w-5 h-5 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-white">{totalDetected}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">GEMINI_API_KEY_1..10 + Fallback</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">المفاتيح المستقرة للخدمة</span>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{activeCount}</div>
          <span className="text-[11px] text-emerald-500/80 mt-1 block">جاهزة لتلبية طلبات الطلاب بدون حدود</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">مفاتيح بالهدنة المؤقتة (429)</span>
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">{cooldownCount}</div>
          <span className="text-[11px] text-amber-500/80 mt-1 block">هدنة 60 ثانية ثم العودة للخدمة</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">إجمالي الطلبات / متوسط الاستجابة</span>
            <Zap className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">{totalRequests} <span className="text-xs text-slate-400 font-normal">طلب</span></div>
          <span className="text-[11px] text-indigo-400 mt-1 block">متوسط الزمن: {avgLatency} ms | 429 Hits: {totalRateLimits}</span>
        </div>
      </div>

      {/* Test Probe Modal / Result Alert */}
      {probeResult && (
        <div className={`mb-8 p-5 rounded-2xl border flex flex-col gap-3 shadow-lg ${
          probeResult.success 
            ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200' 
            : 'bg-rose-950/40 border-rose-500/30 text-rose-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-sm">
              {probeResult.success ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-400" />
              )}
              <span>نتيجة الفحص البرمجي لـ {probeResult.envVarName}</span>
            </div>
            <button 
              onClick={() => setProbeResult(null)}
              className="text-xs text-slate-400 hover:text-white underline"
            >
              إغلاق
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div>
              <span className="text-slate-400 block">زمن الاستجابة:</span>
              <span className="font-bold text-white">{probeResult.latencyMs} ms</span>
            </div>
            <div>
              <span className="text-slate-400 block">كود الحالة (Status):</span>
              <span className="font-bold text-white">{probeResult.statusCode || 200}</span>
            </div>
            <div>
              <span className="text-slate-400 block">حالة الاتصال:</span>
              <span className={probeResult.success ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                {probeResult.success ? 'متصل بنجاح 🟢' : 'فشل الاتصال 🔴'}
              </span>
            </div>
          </div>

          {probeResult.responseText && (
            <div className="text-xs bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-slate-300 font-mono">
              <span className="text-slate-400 block mb-1 font-sans">استجابة النموذج التجريبية:</span>
              <span>"{probeResult.responseText}"</span>
            </div>
          )}

          {probeResult.error && (
            <div className="text-xs bg-rose-950/80 p-3 rounded-xl border border-rose-900/80 text-rose-300 font-mono">
              <span className="text-rose-400 block mb-1 font-sans">تفاصيل الخطأ:</span>
              <span>{probeResult.error}</span>
            </div>
          )}
        </div>
      )}

      {/* Providers Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-sky-400" />
            <span>جدول أولوية وصحة مفاتيح المزودين</span>
          </h2>
          <span className="text-xs text-slate-400">يتم اختبار المزودين وتدويرهم تلقائياً لضمان استمرارية الخدمة</span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
            <RefreshCw className="w-8 h-8 text-sky-400 animate-spin" />
            <span>جاري استكشاف وفحص مفاتيح الذكاء الاصطناعي...</span>
          </div>
        ) : providers.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <span>لم يتم العثور على أي مفاتيح بالمتغيرات البيئية.</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm text-slate-300">
              <thead className="bg-slate-950 text-slate-400 text-xs font-bold border-b border-slate-800">
                <tr>
                  <th className="py-4 px-5">الأولوية</th>
                  <th className="py-4 px-5">اسم المفتاح والبيئة</th>
                  <th className="py-4 px-5">المفتاح المخفي (Masked)</th>
                  <th className="py-4 px-5">الحالة الصحية</th>
                  <th className="py-4 px-5">الطلبات / 429</th>
                  <th className="py-4 px-5">متوسط الزمن</th>
                  <th className="py-4 px-5">آخر استجابة ناجحة</th>
                  <th className="py-4 px-5 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {providers.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition">
                    
                    {/* Priority Controls */}
                    <td className="py-4 px-5 font-bold">
                      <div className="flex items-center gap-2">
                        <span className="bg-slate-800 text-sky-400 border border-slate-700 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold">
                          #{p.priority}
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <button
                            onClick={() => handlePriorityChange(p.id, p.priority - 1)}
                            className="text-slate-400 hover:text-sky-400 transition p-0.5"
                            title="رفع الأولوية"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handlePriorityChange(p.id, p.priority + 1)}
                            className="text-slate-400 hover:text-sky-400 transition p-0.5"
                            title="خفض الأولوية"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Name & Env Var */}
                    <td className="py-4 px-5 font-medium">
                      <span className="block text-white font-bold">{p.name}</span>
                      <span className="text-xs text-sky-400 font-mono">{p.envVarName}</span>
                    </td>

                    {/* Masked Key */}
                    <td className="py-4 px-5 font-mono text-xs text-slate-400">
                      {p.keyMasked}
                    </td>

                    {/* Health Status */}
                    <td className="py-4 px-5">
                      {getHealthBadge(p.stats.healthStatus, p.isEnabled)}
                    </td>

                    {/* Stats */}
                    <td className="py-4 px-5 text-xs">
                      <span className="block font-bold text-white">{p.stats.totalRequests} طلب</span>
                      <span className="text-amber-400">{p.stats.rateLimit429Count} 429 Hits</span>
                    </td>

                    {/* Latency */}
                    <td className="py-4 px-5 font-mono text-xs text-slate-300">
                      {p.stats.avgLatencyMs ? `${p.stats.avgLatencyMs} ms` : '-'}
                    </td>

                    {/* Last Success */}
                    <td className="py-4 px-5 text-xs text-slate-400">
                      {p.stats.lastSuccessAt 
                        ? new Date(p.stats.lastSuccessAt).toLocaleTimeString('ar-EG') 
                        : 'لم يتم الاستخدام بعد'}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        
                        {/* Server-Side Probe Button */}
                        <button
                          onClick={() => handleTestProbe(p.id)}
                          disabled={testingId === p.id}
                          className="bg-sky-950 hover:bg-sky-900 border border-sky-500/30 text-sky-300 px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm disabled:opacity-50"
                          title="اختبار الاتصال بالسيرفر"
                        >
                          {testingId === p.id ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-400" />
                          ) : (
                            <Play className="w-3.5 h-3.5 text-sky-400" />
                          )}
                          <span>اختبار (Probe)</span>
                        </button>

                        {/* Reset Cooldown / Health */}
                        <button
                          onClick={() => handleResetHealth(p.id)}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-xl text-xs font-semibold transition border border-slate-700"
                          title="إعادة ضبط حالة الاستقرار وإلغاء الهدنة"
                        >
                          تصفير الهدنة
                        </button>

                        {/* Enable / Disable Toggle */}
                        <button
                          onClick={() => handleToggleEnable(p.id, p.isEnabled)}
                          className={`p-1.5 rounded-xl border transition ${
                            p.isEnabled
                              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400 hover:bg-rose-950 hover:text-rose-400 hover:border-rose-500/40'
                              : 'bg-slate-800 border-slate-700 text-slate-500 hover:bg-emerald-950 hover:text-emerald-400'
                          }`}
                          title={p.isEnabled ? 'تعطيل المفتاح' : 'تفعيل المفتاح'}
                        >
                          <Power className="w-4 h-4" />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
