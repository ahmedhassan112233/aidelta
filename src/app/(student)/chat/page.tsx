'use client';

import React from 'react';

export default function StudentChatPage() {
  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">🗨️ المحادثات والدردشة الدفعية (Student Chat)</h1>
        <p className="text-sm text-slate-400">دردشة مباشرة Real-Time بين الطلاب والمجموعات الدراسية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px]">
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
          <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2">المحادثات والمجموعات</h3>
          {[
            { name: 'جروب الدفعة — حاسبات Level 2', msg: 'أحمد: بكرة المحاضرة الساعة 9', active: true },
            { name: 'جروب مادة Data Structures', msg: 'محمد: ملخص اللينكد ليست جاهز', active: false }
          ].map((c, i) => (
            <div key={i} className={`p-3 rounded-xl cursor-pointer ${c.active ? 'bg-sky-600 text-white' : 'bg-slate-800/60 text-slate-300'}`}>
              <p className="font-bold text-xs">{c.name}</p>
              <p className="text-[11px] opacity-80 mt-0.5">{c.msg}</p>
            </div>
          ))}
        </div>

        <div className="md:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col h-full">
          <div className="p-4 border-b border-slate-800 font-bold text-sm text-white">
            جروب الدفعة — حاسبات ومعلومات Level 2 👥
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            <div className="bg-slate-800 p-3 rounded-xl max-w-sm">
              <span className="font-bold text-sky-400 block mb-1">أحمد حسن</span>
              <p className="text-slate-200">يا شباب بكرة المحاضرة متأخرة ساعة في المدرج المركزي.</p>
            </div>
          </div>
          <div className="p-3 border-t border-slate-800 flex gap-2">
            <input type="text" placeholder="اكتب رسالتك..." className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white" />
            <button className="px-4 py-2 bg-sky-600 text-white font-bold rounded-xl text-xs">إرسال 🚀</button>
          </div>
        </div>
      </div>
    </div>
  );
}