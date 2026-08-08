'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function SubjectDetailsPage() {
  const [activeTab, setActiveTab] = useState<'lectures' | 'files' | 'notes' | 'qa' | 'quizzes' | 'students'>('lectures');

  const subject = {
    id: '1',
    name: 'البرمجة والتطبيقات (Programming)',
    code: 'CS201',
    instructor: 'د. محمد علي',
    university: 'جامعة المنصورة',
    faculty: 'كلية الحاسبات والذكاء الاصطناعي',
    level: 'المستوى الثالث',
    progress: 82,
    totalLectures: 15,
    completedLectures: 12,
    enrolledCount: 340,
    description: 'تهدف المادة إلى إتقان البرمجة الكائنية (OOP)، وهياكل البيانات (Data Structures)، وتصميم الخوارزميات الفعالة بلغة C++ مع ممارسة عملية مكثفة.',
  };

  const lectures = [
    { id: 1, title: 'المحاضرة 1: مقدمة في الـ Object-Oriented Programming', duration: '45 دقيقة', isCompleted: true, pdfUrl: '#' },
    { id: 2, title: 'المحاضرة 2: Classes, Objects & Constructors', duration: '50 دقيقة', isCompleted: true, pdfUrl: '#' },
    { id: 3, title: 'المحاضرة 3: Inheritance & Polymorphism', duration: '60 دقيقة', isCompleted: true, pdfUrl: '#' },
    { id: 4, title: 'المحاضرة 4: Pointers & Memory Management', duration: '55 دقيقة', isCompleted: true, pdfUrl: '#' },
    { id: 5, title: 'المحاضرة 5: Linked Lists & Dynamic Data Structures', duration: '65 دقيقة', isCompleted: false, pdfUrl: '#' },
  ];

  const files = [
    { id: 1, title: 'ملخص خوارزميات الترتيب والبحث.pdf', size: '3.4 ميجابايت', downloads: 180, author: 'أحمد حسن سالم' },
    { id: 2, title: 'شيت التكليفات العملي - الإجابات النموذجية.pdf', size: '1.8 ميجابايت', downloads: 210, author: 'د. محمد علي' },
  ];

  const quizzes = [
    { id: 1, title: 'كويز أسبوعي 1: الـ OOP الأساسيات', questionsCount: 10, timeLimit: '15 دقيقة', score: '10/10' },
    { id: 2, title: 'كويز أسبوعي 2: الـ Pointers والذاكرة', questionsCount: 15, timeLimit: '20 دقيقة', score: '14/15' },
  ];

  const students = [
    { id: 1, name: 'أحمد حسن سالم', rank: '#1 في المادة', xp: '850 XP' },
    { id: 2, name: 'سارة خالد', rank: '#2 في المادة', xp: '790 XP' },
    { id: 3, name: 'محمود السيد', rank: '#3 في المادة', xp: '720 XP' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Top Navbar */}
      <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-black text-white text-lg">
                U
              </div>
              <span className="font-black text-xl text-white">UniMind</span>
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm text-slate-300 mr-6">
              <Link href="/dashboard" className="hover:text-white transition-colors">لوحة التحكم</Link>
              <Link href="/community" className="hover:text-white transition-colors">مجتمع الكلية</Link>
              <Link href="/questions" className="hover:text-white transition-colors">بنك الأسئلة</Link>
              <Link href="/subjects" className="text-indigo-400 font-bold border-b-2 border-indigo-500 pb-1">المواد الدراسية</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Subject Header Banner */}
        <div className="bg-gradient-to-r from-indigo-900/50 via-purple-900/50 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-indigo-300 bg-indigo-950 border border-indigo-800 px-3 py-1 rounded-full">
              كود المادة: {subject.code}
            </span>
            <span className="text-xs font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
              👥 {subject.enrolledCount} طالب مسجل
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">{subject.name}</h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">{subject.instructor} • {subject.faculty} • {subject.university}</p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-4">
            {subject.description}
          </p>

          {/* Study Progress Bar */}
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-300">نسبة الإنجاز والمذاكرة</span>
              <span className="text-indigo-400">{subject.progress}% ({subject.completedLectures} من {subject.totalLectures} محاضرة)</span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${subject.progress}%` }}></div>
            </div>
          </div>
        </div>

        {/* AdSense Subject Banner Placeholder */}
        <div className="w-full bg-slate-900/40 border border-dashed border-slate-800 rounded-xl p-3 text-center text-xs text-slate-500 flex flex-col items-center justify-center gap-1 min-h-[60px]">
          <span className="uppercase tracking-widest text-[10px] text-slate-600 font-semibold">إعلان AdSense Subject Page Banner</span>
          <span>مساحة إعلانية مخصصة لأدوات المذاكرة والبرمجة</span>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
          <div className="flex border-b border-slate-800 overflow-x-auto gap-2 pb-3 scrollbar-none">
            {[
              { id: 'lectures', label: 'المحاضرات (15) 📚' },
              { id: 'files', label: 'الملخصات والـ PDF 📄' },
              { id: 'notes', label: 'ملاحظاتي الشخصية ✏️' },
              { id: 'qa', label: 'الأسئلة والأجوبة ❓' },
              { id: 'quizzes', label: 'الكويزات 🧠' },
              { id: 'students', label: 'الطلاب المسجلون 👥' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className="space-y-4">
            {activeTab === 'lectures' && (
              <div className="space-y-3">
                {lectures.map((lec) => (
                  <div
                    key={lec.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4 hover:border-slate-700 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-3 h-3 rounded-full ${lec.isCompleted ? 'bg-emerald-400' : 'bg-slate-700'}`}></span>
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm text-white">{lec.title}</h4>
                        <span className="text-[11px] text-slate-400">{lec.duration} • {lec.isCompleted ? 'مكتملة ✓' : 'لم تبدأ بعد'}</span>
                      </div>
                    </div>

                    <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">
                      مشاهدة / تلخيص 🤖
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'files' && (
              <div className="space-y-3">
                {files.map((f) => (
                  <div key={f.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📄</span>
                      <div>
                        <h4 className="font-bold text-xs text-white">{f.title}</h4>
                        <span className="text-[11px] text-slate-400">بواسطة: {f.author} • {f.size} • {f.downloads} تحميل</span>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">
                      تحميل الملف 📥
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="font-bold text-sm text-white">ملاحظاتك الخاصة بمادة البرمجة ✏️</h4>
                <textarea
                  rows={4}
                  placeholder="اكتب ملاحظاتك وتنبيهات الدكتور في المحاضرة هنا..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  defaultValue="تأكيد من الدكتور على أهمية جزئية الـ Dynamic Memory Allocation في الامتحان النصفي!"
                ></textarea>
                <button
                  onClick={() => alert('تم حفظ الملاحظات بنجاح')}
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs"
                >
                  حفظ الملاحظات
                </button>
              </div>
            )}

            {activeTab === 'qa' && (
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-xs text-white">ما الفرق بين Heap و Stack في إدارة ذاكرة C++؟</h4>
                    <span className="text-[11px] text-emerald-400 font-bold">5 إجابات • تم الحل ✓</span>
                  </div>
                  <Link href="/questions/1" className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold">
                    عرض ➔
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'quizzes' && (
              <div className="space-y-3">
                {quizzes.map((q) => (
                  <div key={q.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-white">{q.title}</h4>
                      <span className="text-[11px] text-slate-400">{q.questionsCount} سؤال • {q.timeLimit} • النتيجة: <strong className="text-emerald-400">{q.score}</strong></span>
                    </div>
                    <button className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs">
                      إعادة الكويز 🧠
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'students' && (
              <div className="space-y-3">
                {students.map((s) => (
                  <div key={s.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-xs">
                        {s.name[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-white">{s.name}</h4>
                        <span className="text-[11px] text-amber-400 font-bold">{s.rank}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-indigo-300 bg-indigo-950 px-3 py-1 rounded-full">{s.xp}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
