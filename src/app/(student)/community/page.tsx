'use client';

import React from 'react';

export default function StudentCommunity() {
  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">💬 مجتمع الطلاب والأسئلة (Peer Q&A)</h1>
          <p className="text-sm text-slate-400">اطرح أسئلتك، ساعد زملاءك، احصل على الإجابة المقبولة 🏆 واكسب نقاط XP</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white font-bold text-sm rounded-xl shadow-md">
          طرح سؤال جديد ❓
        </button>
      </div>

      <div className="space-y-4">
        {[
          { title: 'مش فاهم الفرق بين Singly و Doubly Linked List في Calculus / DS؟', author: 'أحمد حسن', subject: 'Data Structures', answers: 4, accepted: true, xp: '+50 XP' },
          { title: 'إيه أفضل طريقة لحل أصل المسألة الأولى في امتحان الميدترم؟', author: 'محمد علي', subject: 'Mathematics', answers: 2, accepted: false, xp: '+30 XP' }
        ].map((q, idx) => (
          <div key={idx} className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-sky-400">{q.subject}</span>
              <span className="text-xs font-bold text-amber-400">{q.xp}</span>
            </div>
            <h3 className="font-bold text-base text-white">{q.title}</h3>
            <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span>بواسطة: {q.author}</span>
              <span>💬 {q.answers} إجابات {q.accepted && '• 🏆 تم اختيار الإجابة المقبولة'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}