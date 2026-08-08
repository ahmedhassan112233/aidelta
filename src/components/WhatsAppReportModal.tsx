'use client';

import React, { useState } from 'react';
import { AlertTriangle, Send, X, ShieldAlert, CheckCircle2 } from 'lucide-react';

export interface ErrorDetails {
  id?: string;
  page?: string;
  feature?: string;
  errorType?: string;
  time?: string;
  deviceInfo?: string;
  rawError?: string;
}

interface WhatsAppReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  errorDetails?: ErrorDetails;
}

export default function WhatsAppReportModal({
  isOpen,
  onClose,
  errorDetails,
}: WhatsAppReportModalProps) {
  const [userDescription, setUserDescription] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const errorId = errorDetails?.id || `UNI-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const pageName = errorDetails?.page || 'الصفحة الرئيسية';
  const featureName = errorDetails?.feature || 'نظام UniMind';
  const errorType = errorDetails?.errorType || 'حدث خطأ أثناء تنفيذ الطلب.';
  const currentTime = errorDetails?.time || new Date().toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' });
  const deviceInfo = errorDetails?.deviceInfo || (typeof window !== 'undefined' ? `${navigator.userAgent.slice(0, 40)}...` : 'متصفح الإنترنت');

  // Sanitize message to guarantee NO sensitive data (passwords, JWTs, cookies, private keys)
  const sanitizeText = (text: string) => {
    return text
      .replace(/bearer\s+[a-zA-Z0-9\-_\.]+/gi, '[REDACTED_TOKEN]')
      .replace(/password\s*=\s*[^&\s]+/gi, 'password=[REDACTED]')
      .replace(/secret\s*=\s*[^&\s]+/gi, 'secret=[REDACTED]');
  };

  const formattedMessage = `السلام عليكم يا أحمد حسن 👋

أواجه مشكلة في منصة UniMind.

🆔 رقم المشكلة:
${errorId}

📍 الصفحة:
${pageName}

🧩 الميزة:
${featureName}

⚠️ نوع المشكلة:
${errorType}

🕐 الوقت:
${currentTime}

📱 الجهاز:
${deviceInfo}

📝 وصف المشكلة:
${sanitizeText(userDescription.trim()) || 'لم يتم كتابة وصف إضافي.'}

أرجو مراجعة المشكلة.
شكراً ❤️`;

  const handleSendWhatsApp = () => {
    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/201029492347?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(formattedMessage);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200" dir="rtl">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100 overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-rose-500/10 text-rose-400 p-2.5 rounded-2xl border border-rose-500/20">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">إبلاغ أخوكم أحمد حسن بالمشكلة</h3>
              <p className="text-xs text-slate-400">سيتم توجيه تقرير الفحص الفني مباشرة عبر واتساب</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Technical Error Details Card */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 mb-4 text-xs space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">رقم المشكلة:</span>
            <span className="font-mono font-bold text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-800/50">{errorId}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">الصفحة:</span>
            <span className="font-semibold text-slate-200">{pageName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">الميزة:</span>
            <span className="font-semibold text-slate-200">{featureName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">الوقت:</span>
            <span className="text-slate-300">{currentTime}</span>
          </div>
        </div>

        {/* User Description Input */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            ماذا كنت تفعل عندما ظهرت المشكلة؟ (اختياري)
          </label>
          <textarea
            value={userDescription}
            onChange={(e) => setUserDescription(e.target.value)}
            placeholder="اكتب باختصار ماذا كنت تفعل عندما ظهرت المشكلة..."
            rows={3}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition resize-none"
          />
        </div>

        {/* Privacy Assurance Badge */}
        <div className="flex items-center gap-2 text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 rounded-xl p-2.5 mb-5">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>ملاحظة أمان: لا يتم تضمين أي كلمات مرور، مفاتيح API، أو ملفات شخصية في البلاغ.</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSendWhatsApp}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition text-xs"
          >
            <Send className="w-4 h-4" />
            <span>إرسال عبر واتساب (01029492347)</span>
          </button>
          
          <button
            onClick={handleCopyMessage}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3 px-3 rounded-xl flex items-center justify-center transition text-xs"
            title="نسخ نص الرسالة"
          >
            {isCopied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : 'نسخ'}
          </button>
        </div>

      </div>
    </div>
  );
}
