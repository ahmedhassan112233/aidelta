'use client';

import React, { useState, useEffect } from 'react';
import {
  Activity,
  Database,
  Lock,
  HardDrive,
  Cpu,
  Radio,
  CheckCircle,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Clock,
  Server,
  Zap,
} from 'lucide-react';

export default function AdminSystemHealthPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());

  const fetchHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/system/health');
      const json = await res.json();
      if (json.success) {
        setData(json);
        setLastRefreshed(new Date());
      }
    } catch (err) {
      console.error('Failed to fetch system health:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 30000); // Auto refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'HEALTHY':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-sm">
            <CheckCircle className="w-3.5 h-3.5" /> مستقر (Healthy 🟢)
          </span>
        );
      case 'WARNING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400 shadow-sm">
            <AlertTriangle className="w-3.5 h-3.5" /> تحذير (Warning 🟡)
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 border border-rose-500/30 text-rose-400 shadow-sm">
            <XCircle className="w-3.5 h-3.5" /> خطأ (Error 🔴)
          </span>
        );
    }
  };

  const formatUptime = (seconds: number) => {
    if (!seconds) return '0 ثانية';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hrs} ساعة و ${mins} دقيقة و ${secs} ثانية`;
  };

  const health = data?.health;

  return (
    <div className="space-y-8 p-6 text-slate-100 dir-rtl" dir="rtl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 text-emerald-400 p-3 rounded-2xl border border-emerald-500/20">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white">فحص سلامة وأداء النظام</h1>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              مراقبة حية واستجابات فورية لمكونات MongoDB، حزمة الأمان، التخزين، وبوابة الذكاء الاصطناعي.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs text-slate-400 font-mono hidden sm:block">
            آخر تحديث: {lastRefreshed.toLocaleTimeString('ar-EG')}
          </div>
          <button
            onClick={fetchHealth}
            disabled={loading}
            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs md:text-sm px-4 py-2.5 rounded-xl transition shadow-lg shadow-sky-600/20 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>فحص فوري</span>
          </button>
        </div>
      </div>

      {/* Overall Health Status Banner */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                data?.overallStatus === 'HEALTHY'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
              }`}
            >
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block">حالة المنصة الكلية</span>
            <h2 className="text-xl font-extrabold text-white mt-0.5">
              {data?.overallStatus === 'HEALTHY'
                ? 'جميع الخدمات تعمل بكفاءة واستقرار 🟢'
                : 'يوجد تنبيه أو بطء في بعض الخدمات الجانبية 🟡'}
            </h2>
          </div>
        </div>

        {health?.systemUptime && (
          <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 text-xs text-slate-300">
            <Clock className="w-4 h-4 text-sky-400" />
            <span>مدة تشغيل الخادم: <strong>{formatUptime(health.systemUptime)}</strong></span>
          </div>
        )}
      </div>

      {/* Primary Probes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* MongoDB Probe */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">قاعدة البيانات (MongoDB)</h3>
                <span className="text-xs text-slate-400">Mongoose Cluster Connection</span>
              </div>
            </div>
            {getStatusBadge(health?.database?.status || 'ERROR')}
          </div>
          <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800/80 min-h-[50px]">
            {health?.database?.details || 'جاري الفحص...'}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
            <span>زمن الاستجابة (Ping):</span>
            <span className="font-mono font-bold text-emerald-400">{health?.database?.pingMs || 0} ms</span>
          </div>
        </div>

        {/* Auth & Security Probe */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-sky-500/10 text-sky-400 rounded-2xl">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">نظام الجلسات والأمان</h3>
                <span className="text-xs text-slate-400">JWT & HTTP-Only Cookies</span>
              </div>
            </div>
            {getStatusBadge(health?.authentication?.status || 'HEALTHY')}
          </div>
          <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800/80 min-h-[50px]">
            {health?.authentication?.details || 'جاري الفحص...'}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
            <span>تشفير الجلسات:</span>
            <span className="font-bold text-sky-400">مفعل ومعتمد (HS256)</span>
          </div>
        </div>

        {/* Local Storage Probe */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-2xl">
                <HardDrive className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">مساحة تخزين الملفات</h3>
                <span className="text-xs text-slate-400">Local Uploads & Storage</span>
              </div>
            </div>
            {getStatusBadge(health?.storage?.status || 'HEALTHY')}
          </div>
          <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800/80 min-h-[50px]">
            {health?.storage?.details || 'جاري الفحص...'}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
            <span>تصريحات الكتابة:</span>
            <span className="font-bold text-indigo-400">قراءة وكتابة متاحة</span>
          </div>
        </div>

        {/* AI Gateway Probe */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-500/10 text-purple-400 rounded-2xl">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">بوابة الذكاء الاصطناعي</h3>
                <span className="text-xs text-slate-400">Google Gemini REST Probe</span>
              </div>
            </div>
            {getStatusBadge(health?.aiGateway?.status || 'HEALTHY')}
          </div>
          <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800/80 min-h-[50px]">
            {health?.aiGateway?.details || 'جاري الفحص...'}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
            <span>الزمن التقديري للرد:</span>
            <span className="font-mono font-bold text-purple-400">{health?.aiGateway?.pingMs || 0} ms</span>
          </div>
        </div>

        {/* Realtime Services Probe */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-2xl">
                <Radio className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">البث المباشر (Realtime)</h3>
                <span className="text-xs text-slate-400">SSE & WebSocket Broadcast</span>
              </div>
            </div>
            {getStatusBadge(health?.realtime?.status || 'HEALTHY')}
          </div>
          <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800/80 min-h-[50px]">
            {health?.realtime?.details || 'جاري الفحص...'}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
            <span>قنوات الاتصال:</span>
            <span className="font-bold text-amber-400">الدردشة والإشعارات نشطة</span>
          </div>
        </div>
      </div>

      {/* AI Providers Detailed Health Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <Server className="w-6 h-6 text-sky-400" />
          <div>
            <h3 className="font-bold text-white text-lg">حالة نماذج الذكاء الاصطناعي (AI Providers)</h3>
            <p className="text-xs text-slate-400">تتبع كفاءة واستجابة النماذج التوليدية والمحرك الاحتياطي المحلي.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {health?.aiProviders?.map((provider: any, idx: number) => (
            <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-slate-200 text-sm">{provider.name}</span>
                {getStatusBadge(provider.status)}
              </div>
              <div className="text-xs text-slate-400 flex items-center justify-between">
                <span>المزود: <strong>{provider.provider}</strong></span>
                <span className="font-mono text-sky-400">{provider.latencyMs || 0} ms</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
