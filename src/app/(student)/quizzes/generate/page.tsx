'use client';

import React, { useState } from 'react';

export default function AIQuizGenerator() {
  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState('Medium');
  const [type, setType] = useState('MCQ');
  const [generated, setGenerated] = useState(false);

  return (
    <div className="max-w-3xl mx-auto space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">🧪 مولد الاختبارات الذكي (AI Quiz Generator)</h1>
        <p className="text-sm text-slate-400">ولد اختبارات مخصصة فورية من محاضراتك وملفاتك لمراجعة مستواك</p>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">عدد الأسئلة</label>
          <div className="flex gap-3">
            {[5, 10, 20, 50].map((n) => (
              <button
                key={n}
                onClick={() => setNumQuestions(n)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                  numQuestions === n ? 'bg-sky-600 text-white border-sky-500' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {n} أسئلة
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">مستوى الصعوبة</label>
          <div className="flex gap-3">
            {['Easy', 'Medium', 'Hard'].map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                  difficulty === d ? 'bg-sky-600 text-white border-sky-500' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {d === 'Easy' ? 'سهل 🟢' : d === 'Medium' ? 'متوسط 🟡' : 'صعب 🔴'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">نوع الأسئلة</label>
          <div className="flex gap-3">
            {['MCQ', 'True / False', 'Short Answer', 'Mixed'].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                  type === t ? 'bg-sky-600 text-white border-sky-500' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setGenerated(true)}
          className="w-full py-3 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl shadow-lg shadow-sky-600/30"
        >
          توليد كويز الـ AI الآن 🚀
        </button>
      </div>

      {generated && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-lg text-white">السؤال 1 من {numQuestions}: ما هي الخاصية الأساسية للـ Linked List؟</h3>
          <div className="space-y-2 text-sm">
            {['حجم ثابت بالذاكرة', 'توزيع غير متجاور بالذاكرة وتوسيع ديناميكي', 'الوصول للعناصر بستخدام الـ Index مباشرة', 'لا يمكن حذف العناصر'].map((opt, idx) => (
              <label key={idx} className="flex items-center gap-3 p-3 bg-slate-800 hover:bg-slate-700 rounded-xl cursor-pointer">
                <input type="radio" name="q1" className="accent-sky-500" />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}