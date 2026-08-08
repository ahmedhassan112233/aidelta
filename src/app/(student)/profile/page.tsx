'use client';

import React from 'react';

export default function StudentProfile() {
  return (
    <div className="max-w-2xl mx-auto space-y-6" dir="rtl">
      <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 text-center space-y-3">
        <div className="w-20 h-20 bg-sky-600 rounded-full mx-auto flex items-center justify-center font-black text-3xl text-white shadow-xl shadow-sky-600/30">
          أ
        </div>
        <h1 className="text-2xl font-bold text-white">أحمد حسن سالم</h1>
        <p className="text-xs text-sky-400 font-bold">جامعة المنصورة • كلية الحاسبات والمعلومات • Level 2</p>
        <div className="flex justify-center gap-4 text-xs font-bold pt-2">
          <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/30">⭐ 2,450 XP</span>
          <span className="px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/30">🔥 7 أيام Streak</span>
        </div>
      </div>
    </div>
  );
}