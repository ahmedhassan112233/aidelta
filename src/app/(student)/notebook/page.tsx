'use client';

import React from 'react';

export default function StudyNotebook() {
  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">📓 دفتر المذاكرة الموحد (My Study Notebook)</h1>
        <p className="text-sm text-slate-400">جمع المحاضرات، المستندات، والملاحظات في دفتر واحد للبحث والمقارنة بالذكاء الاصطناعي</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Sources */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-base text-white">📁 مصادرك المسجلة</h3>
          <div className="space-y-2 text-xs">
            {['Lecture 1 - Introduction.pdf', 'Lecture 2 - Arrays & Memory.pdf', 'Lecture 3 - Linked Lists.pdf'].map((s) => (
              <div key={s} className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 flex justify-between items-center">
                <span>📄 {s}</span>
                <input type="checkbox" defaultChecked className="accent-sky-500" />
              </div>
            ))}
          </div>
          <button className="w-full py-2 bg-slate-800 text-sky-400 rounded-xl text-xs font-bold border border-slate-700">
            إضافة مصدر جديد ➕
          </button>
        </div>

        {/* Right 2 columns: Multi-source Synthesis */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-base text-white">🧠 اسأل مصادرك (Ask Your Sources)</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              قارن بين المحاضرة 1 والمحاضرة 2 🔄
            </button>
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              استخرج أهم المصطلحات والمفاهيم 📌
            </button>
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              اعمل خريطة ذهنية للموضوع 🗺️
            </button>
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              ملخص شامل لكل المصادر 📝
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}