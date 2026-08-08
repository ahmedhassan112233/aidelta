'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Brain, CheckCircle, Mail, ArrowRight } from 'lucide-react';

export default function VerifyEmailPage() {
  const [resent, setResent] = useState(false);

  const handleResend = () => {
    setResent(true);
    setTimeout(() => setResent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-3 mb-4">
          <div className="bg-sky-600 text-white p-2.5 rounded-2xl shadow-md">
            <Brain className="w-8 h-8" />
          </div>
          <span className="text-3xl font-extrabold text-slate-900">UniMind</span>
        </Link>
        <h2 className="text-2xl font-bold text-slate-900">تأكيد البريد الإلكتروني</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-slate-100 sm:px-10 text-center">
          <div className="w-16 h-16 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8" />
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2">تفقد بريدك الإلكتروني</h3>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            لقد أرسلنا رابط التأكيد إلى بريدك الإلكتروني. يرجى الضغط على الرابط لتفعيل حسابك بالكامل.
          </p>

          {resent && (
            <div className="mb-6 p-3 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4" />
              تم إعادة إرسال رابط التأكيد بنجاح!
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={handleResend}
              className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-semibold text-sm transition"
            >
              إعادة إرسال البريد الإلكتروني
            </button>

            <Link
              href="/login"
              className="block w-full py-2.5 px-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold text-sm shadow transition"
            >
              الانتقال إلى تسجيل الدخول
            </Link>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-700 gap-1">
              <ArrowRight className="w-3.5 h-3.5" />
              العودة للصفحة الرئيسية
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
