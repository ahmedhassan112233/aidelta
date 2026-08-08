import React from 'react';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center" dir="rtl">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="w-16 h-16 bg-amber-500/10 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl font-bold">
          ⚙️
        </div>
        <h1 className="text-2xl font-black mb-3 text-white">وضع الصيانة المؤقت</h1>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          المنصة حالياً قيد التحديث والصيانة الدورية لتوفير تجربة أفضل لجميع الطلاب. سنعود للعمل قريباً جداً!
        </p>
        <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs text-slate-400">
          إذا كنت مشرفاً أو إدارياً، يمكنك تسجيل الدخول للوصول إلى النظام.
        </div>
      </div>
    </div>
  );
}
