'use client';

import React from 'react';
import Link from 'next/link';

export default function StudentDashboard() {
  return (
    <div className="space-y-8" dir="rtl">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-indigo-950 p-6 md:p-8 rounded-3xl border border-sky-800/50 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="px-3 py-1 bg-sky-500/20 text-sky-300 text-xs font-bold rounded-full border border-sky-500/30">
            جامعة المنصورة • حاسبات ومعلومات • Level 2
          </span>
          <h1 className="text-3xl font-black text-white mt-2">صباح الخير يا أحمد 👋</h1>
          <p className="text-slate-300 text-sm mt-1">جاهز لمواصلة المذاكرة اليوم؟ لديك 3 محاضرات جديدة لم تراجعها.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/study-room" className="px-5 py-3 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-2xl text-sm shadow-lg shadow-sky-600/30 transition-all">
            دخول الـ AI Study Room 🧠
          </Link>
          <Link href="/quizzes/generate" className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-2xl text-sm border border-slate-700">
            عمل كويز جديد 🧪
          </Link>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">📊 تقدمك الدراسي الإجمالي</span>
          <h3 className="text-3xl font-black text-sky-400">68%</h3>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-sky-500 h-full w-[68%] rounded-full"></div>
          </div>
          <p className="text-xs text-slate-500">4 مواد مسجلة هذا الترم</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">🔥 حماس المذاكرة (Streak)</span>
          <h3 className="text-3xl font-black text-amber-400">7 أيام</h3>
          <p className="text-xs text-slate-400">واصل المذاكرة يومياً لحفظ الـ Streak!</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">🧪 الكويزات المتاحة</span>
          <h3 className="text-3xl font-black text-emerald-400">2 Quiz</h3>
          <p className="text-xs text-slate-400">في Data Structures & AI</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">📁 ملفات الدفعة الجديدة</span>
          <h3 className="text-3xl font-black text-purple-400">5 ملفات</h3>
          <p className="text-xs text-slate-400">مرفوعة من زملائك حديثاً</p>
        </div>
      </div>

      {/* Main Grid: Subjects & Realtime Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 cols: Enrolled Subjects */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">📚 موادك الدراسية (Term 1)</h2>
            <Link href="/subjects" className="text-xs text-sky-400 font-bold hover:underline">عرض كل المواد</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'Data Structures & Algorithms', code: 'CS201', doc: 'د. أحمد سالم', progress: 75, color: 'from-blue-600 to-sky-600' },
              { name: 'Artificial Intelligence', code: 'AI301', doc: 'د. محمود حسن', progress: 60, color: 'from-purple-600 to-indigo-600' },
              { name: 'Calculus & Linear Algebra', code: 'MATH101', doc: 'د. سارة خليل', progress: 82, color: 'from-emerald-600 to-teal-600' },
              { name: 'Object Oriented Programming', code: 'CS202', doc: 'د. خالد عصام', progress: 55, color: 'from-amber-600 to-orange-600' }
            ].map((s) => (
              <div key={s.code} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 hover:border-sky-500/50 transition-all space-y-3">
                <div className={`w-full h-2 rounded-full bg-gradient-to-r ${s.color}`}></div>
                <div>
                  <span className="text-xs font-mono font-bold text-sky-400">{s.code}</span>
                  <h3 className="font-bold text-lg text-white mt-0.5">{s.name}</h3>
                  <p className="text-xs text-slate-400">{s.doc}</p>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span>الإنجاز: {s.progress}%</span>
                  <Link href={`/subjects/${s.code.toLowerCase()}`} className="font-bold text-sky-400 hover:underline">دخول المادة ←</Link>
                </div>
              </div>
            ))}
          </div>

          {/* AI Weak Topics Alert */}
          <div className="p-5 bg-slate-900 border border-red-500/30 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
              <span>🧠 تحليل الـ AI للتحصيل الدراسي:</span>
            </div>
            <p className="text-slate-300 text-xs">
              أنت ضعيف في موضوع <strong className="text-red-400">Linked Lists (42%)</strong> بمادة Data Structures. ننصحك بفتح Lecture 3 وتوليد Quiz مخصص من 10 أسئلة.
            </p>
          </div>
        </div>

        {/* Right 1 col: Live Class Activity */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              🔥 نشاط الدفعة Live
            </h2>
            <span className="text-xs text-slate-500">Real-Time</span>
          </div>

          <div className="space-y-4 text-xs">
            {[
              { user: 'أحمد حسن', action: 'رفع ملف ملخص Data Structure', time: 'منذ دقيقة' },
              { user: 'محمد علي', action: 'بدأ Quiz في الذكاء الاصطناعي', time: 'منذ 5 دقائق' },
              { user: 'سارة خليل', action: 'أجابت على سؤال في Calculus', time: 'منذ 12 دقيقة' },
              { user: 'محمود السيد', action: 'نشر ملخص Lecture 3', time: 'منذ 20 دقيقة' }
            ].map((act, i) => (
              <div key={i} className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 space-y-1">
                <div className="flex justify-between font-bold text-slate-200">
                  <span>{act.user}</span>
                  <span className="text-slate-500 font-normal">{act.time}</span>
                </div>
                <p className="text-slate-400">{act.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}