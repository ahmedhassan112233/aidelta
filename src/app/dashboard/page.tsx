'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'activity'>('overview');

  const courseProgress = [
    { id: 1, name: 'البرمجة والتطبيقات (Programming)', progress: 82, color: 'bg-indigo-500', lectures: '12/15', instructor: 'د. محمد علي' },
    { id: 2, name: 'الرياضيات الهندسية (Mathematics)', progress: 64, color: 'bg-purple-500', lectures: '9/14', instructor: 'د. سامح محمود' },
    { id: 3, name: 'الفيزياء الحديثة (Physics)', progress: 71, color: 'bg-pink-500', lectures: '10/14', instructor: 'د. إبراهيم خليل' },
    { id: 4, name: 'الإحصاء والاحتمالات (Statistics)', progress: 58, color: 'bg-amber-500', lectures: '7/12', instructor: 'د. فاطمة حسن' },
  ];

  const recommendedItems = [
    { id: 1, title: 'ملخص خوارزميات البحث الذكي', subject: 'البرمجة', type: 'ملف PDF', time: '15 دقيقة', icon: '📄' },
    { id: 2, title: 'كويز تفاعلي: قوانين نيوتن والفيزياء', subject: 'الفيزياء', type: 'اختبار 10 أسئلة', time: '10 دقائق', icon: '🧠' },
    { id: 3, title: 'غرفة مذاكرة مباشرة مع الذكاء الاصطناعي', subject: 'الرياضيات', type: 'غرفة تركيز', time: 'مباشر', icon: '🤖' },
  ];

  const recentActivities = [
    { id: 1, title: 'أكملت كويز الرياضيات بنجاح (9/10)', time: 'منذ 25 دقيقة', xp: '+45 XP', type: 'quiz' },
    { id: 2, title: 'حصلت إجابتك في قسم الأسئلة على شارة الإجابة المقبولة', time: 'منذ ساعتين', xp: '+25 XP', type: 'answer' },
    { id: 3, title: 'حافظت على الـ Study Streak لمدة 7 أيام متتالية 🔥', time: 'اليوم 09:00 ص', xp: '+100 XP', type: 'streak' },
    { id: 4, title: 'رفعت ملخص المحاضرة الرابعة في مادة البرمجة', time: 'أمس', xp: '+30 XP', type: 'upload' },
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
              <Link href="/dashboard" className="text-indigo-400 font-bold border-b-2 border-indigo-500 pb-1">لوحة التحكم</Link>
              <Link href="/community" className="hover:text-white transition-colors">مجتمع الكلية</Link>
              <Link href="/questions" className="hover:text-white transition-colors">بنك الأسئلة</Link>
              <Link href="/subjects" className="hover:text-white transition-colors">المواد الدراسية</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* XP Badge */}
            <div className="flex items-center gap-2 bg-indigo-950/80 border border-indigo-800/80 px-3 py-1.5 rounded-full text-xs font-bold text-indigo-300">
              <span>⭐</span>
              <span>1,480 XP</span>
            </div>

            {/* User Profile avatar Link */}
            <Link href="/profile/ahmed-hassan" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  أح
                </div>
              </div>
              <span className="hidden sm:inline text-sm font-bold text-slate-200">أحمد حسن</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Dashboard Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/40 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 relative z-10">
            <h1 className="text-3xl sm:text-4xl font-black text-white">أهلاً يا أحمد 👋</h1>
            <p className="text-slate-400 text-sm sm:text-base">
              كلية الحاسبات والذكاء الاصطناعي • المستوى الثالث • جامعة المنصورة
            </p>
          </div>

          {/* Quick Streak Counter Card */}
          <div className="bg-slate-900/90 border border-slate-700/80 px-6 py-4 rounded-2xl flex items-center gap-4 shadow-xl">
            <div className="text-4xl animate-bounce">🔥</div>
            <div>
              <div className="text-xs text-slate-400 font-semibold">سلسلة المذاكرة (Study Streak)</div>
              <div className="text-2xl font-black text-amber-400">7 أيام متتالية</div>
            </div>
          </div>
        </div>

        {/* AdSense Top Dashboard Banner Placeholder */}
        <div className="w-full bg-slate-900/40 border border-dashed border-slate-800 rounded-xl p-3 text-center text-xs text-slate-500 flex flex-col items-center justify-center gap-1 min-h-[60px]">
          <span className="uppercase tracking-widest text-[10px] text-slate-600 font-semibold">إعلان AdSense Dashboard Banner</span>
          <span>مساحة إعلانية مخصصة لأحدث الكورسات والخدمات الطلابية</span>
        </div>

        {/* Metrics Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-all">
            <div className="text-indigo-400 text-2xl mb-2">⏱️</div>
            <div className="text-2xl font-black text-white">28.5</div>
            <div className="text-xs text-slate-400 mt-1">ساعات المذاكرة هذا الأسبوع</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-all">
            <div className="text-purple-400 text-2xl mb-2">📚</div>
            <div className="text-2xl font-black text-white">4</div>
            <div className="text-xs text-slate-400 mt-1">محاضرات معلقة للرؤية</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-all">
            <div className="text-pink-400 text-2xl mb-2">🧠</div>
            <div className="text-2xl font-black text-white">18</div>
            <div className="text-xs text-slate-400 mt-1">كويز مكتمل</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-all">
            <div className="text-amber-400 text-2xl mb-2">📝</div>
            <div className="text-2xl font-black text-white">2</div>
            <div className="text-xs text-slate-400 mt-1">شيتات وتكليفات قادمة</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-all col-span-2 lg:col-span-1">
            <div className="text-emerald-400 text-2xl mb-2">🔥</div>
            <div className="text-2xl font-black text-amber-400">7 أيام</div>
            <div className="text-xs text-slate-400 mt-1">أعلى إنجاز استمرارية</div>
          </div>
        </div>

        {/* Quick Continue Studying Bar */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-indigo-500/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
              📖
            </div>
            <div>
              <span className="text-xs font-bold text-indigo-200 uppercase tracking-wider block">متابعة المذاكرة من حيث توقفت</span>
              <h3 className="text-lg font-bold">البرمجة: المحاضرة الخامسة (Data Structures)</h3>
            </div>
          </div>
          <Link
            href="/subjects/1"
            className="px-6 py-3 rounded-xl bg-white text-indigo-900 font-black text-sm hover:bg-slate-100 transition-all shadow shrink-0"
          >
            استئناف المذاكرة الآن ▶
          </Link>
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

        {/* Middle Section: Course Progress + Recommended & Live Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (2 cols wide): Courses Progress */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">نسبة التقدم في المواد الدراسية</h2>
                  <p className="text-xs text-slate-400 mt-1">متابعة إنجاز المحاضرات والشيتات لكل مادة</p>
                </div>
                <Link href="/subjects" className="text-xs font-bold text-indigo-400 hover:underline">
                  عرض كل المواد ←
                </Link>
              </div>

              <div className="space-y-6">
                {courseProgress.map((course) => (
                  <div key={course.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <Link href={`/subjects/${course.id}`} className="font-bold text-sm text-white hover:text-indigo-400 transition-colors">
                          {course.name}
                        </Link>
                        <span className="block text-xs text-slate-400 mt-0.5">{course.instructor} • المحاضرات: {course.lectures}</span>
                      </div>
                      <span className="text-sm font-black text-slate-200">{course.progress}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${course.color} transition-all duration-500 rounded-full`}
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Study Items */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">مقترحات المذاكرة لك اليوم 💡</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recommendedItems.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between hover:border-indigo-500/50 transition-all">
                    <div>
                      <span className="text-2xl mb-2 block">{item.icon}</span>
                      <span className="text-[10px] font-bold text-indigo-400 uppercase bg-indigo-950 px-2 py-0.5 rounded inline-block mb-2">
                        {item.subject}
                      </span>
                      <h4 className="font-bold text-xs text-white leading-snug mb-1">{item.title}</h4>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-4 pt-2 border-t border-slate-800">
                      <span>{item.type}</span>
                      <span className="text-emerald-400">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (1 col wide): Live Activity Widget */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white">النشاط المباشر والإنتاجية ⚡</h2>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>

              <div className="space-y-4">
                {recentActivities.map((act) => (
                  <div key={act.id} className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-xs">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-bold text-slate-200 leading-snug">{act.title}</p>
                      <span className="text-[10px] font-extrabold text-indigo-300 bg-indigo-950 border border-indigo-800/80 px-2 py-0.5 rounded-full shrink-0">
                        {act.xp}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Community / Question Trigger Widget */}
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 border border-indigo-800/60 rounded-3xl p-6 text-center space-y-4">
              <div className="text-3xl">❓</div>
              <h3 className="font-bold text-white text-base">لديك سؤال في أحد المحاضرات؟</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                اطرح سؤالك في بنك الأسئلة وافحص ردود الذكاء الاصطناعي وزملائك في الكلية.
              </p>
              <Link
                href="/questions"
                className="inline-block w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors shadow"
              >
                طرح سؤال جديد ➕
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
