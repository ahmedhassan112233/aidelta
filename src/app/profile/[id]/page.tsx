'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function StudentProfilePage() {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'questions' | 'answers' | 'files' | 'quizzes' | 'sessions'>('posts');
  const [showActionModal, setShowActionModal] = useState<string | null>(null);

  const student = {
    name: 'أحمد حسن سالم',
    handle: '@ahmed_hassan',
    university: 'جامعة المنصورة',
    faculty: 'كلية الحاسبات والذكاء الاصطناعي',
    level: 'المستوى الثالث (قسم علوم الحاسب)',
    bio: 'طالب ومطور برمجيات مهتم بالذكاء الاصطناعي وتطوير منصات التعلم الذكي. يسعدني دائماً مساعدة زملائي وتلخيص المحاضرات.',
    xpPoints: 1480,
    rank: 'عضو ماسي 💎 (الترتيب #3 في الكلية)',
    streakDays: 7,
    followersCount: 342,
    followingCount: 128,
  };

  const achievements = [
    { id: 1, title: 'شعلة الاستمرارية 🔥', desc: 'مذاكرة 7 أيام متتالية دون انقطاع', icon: '🔥' },
    { id: 2, title: 'مساعد الدفعة 🧠', desc: 'تقديم 20 إجابة مقبولة في بنك الأسئلة', icon: '⭐' },
    { id: 3, title: 'ناشر المعرفة 📚', desc: 'رفع أكثر من 15 ملخصاً معتمداً', icon: '📄' },
    { id: 4, title: 'خبير الكويزات 🏆', desc: 'الحصول على العلامة الكاملة في 10 كويزات', icon: '🎯' },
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
              <Link href="/subjects" className="hover:text-white transition-colors">المواد الدراسية</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Header Banner */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden relative shadow-2xl">
          {/* Cover Gradient */}
          <div className="h-40 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative">
            <div className="absolute top-4 left-4 bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-amber-300 border border-amber-500/40">
              {student.rank}
            </div>
          </div>

          <div className="p-6 sm:p-8 pt-0 relative">
            {/* Avatar & Action buttons */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 mb-6">
              <div className="flex items-end gap-4">
                <div className="w-28 h-28 rounded-3xl bg-slate-950 p-1 border-4 border-slate-900 shadow-xl">
                  <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-3xl font-black text-white">
                    أح
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">{student.name}</h1>
                  <p className="text-xs text-indigo-400 font-mono">{student.handle}</p>
                </div>
              </div>

              {/* Action Buttons: Follow, Report, Block */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                    isFollowing
                      ? 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                      : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20'
                  }`}
                >
                  {isFollowing ? 'متابع ✓' : 'متابعة 👤➕'}
                </button>
                <a
                  href="https://wa.me/201029492347"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
                >
                  واتساب 💬
                </a>
                <button
                  onClick={() => setShowActionModal('report')}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                  title="إبلاغ عن الحساب"
                >
                  🚩
                </button>
                <button
                  onClick={() => setShowActionModal('block')}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-red-950/80 hover:text-red-400 text-slate-400 transition-colors"
                  title="حظر الطالب"
                >
                  🚫
                </button>
              </div>
            </div>

            {/* University & Bio details */}
            <div className="space-y-3 mb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300">
                <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60 font-semibold text-indigo-300">
                  🏫 {student.university}
                </span>
                <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60 font-semibold text-purple-300">
                  🎓 {student.faculty}
                </span>
                <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60 font-semibold text-slate-300">
                  📌 {student.level}
                </span>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
                {student.bio}
              </p>
            </div>

            {/* Stats Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
              <div>
                <span className="block text-2xl font-black text-indigo-400">{student.xpPoints}</span>
                <span className="text-[11px] text-slate-400">نقاط الخبرة (XP)</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-amber-400">🔥 {student.streakDays} أيام</span>
                <span className="text-[11px] text-slate-400">سلسلة المذاكرة</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-white">{student.followersCount}</span>
                <span className="text-[11px] text-slate-400">متابعون</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-white">{student.followingCount}</span>
                <span className="text-[11px] text-slate-400">يتابع</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Modal (Report / Block placeholder) */}
        {showActionModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4">
              <h3 className="text-lg font-bold text-white">
                {showActionModal === 'report' ? 'إبلاغ عن الحساب 🚩' : 'حظر الطالب 🚫'}
              </h3>
              <p className="text-xs text-slate-400">
                {showActionModal === 'report'
                  ? 'هل تريد تقديم بلاغ عن هذا الحساب لإدارة المنصة؟ سيتم مراجعة المحتوى في أقرب وقت.'
                  : 'هل أنت تأكد من حظر هذا الطالب؟ لن تظهر لك منشوراته وإجاباته بعد الآن.'}
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowActionModal(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs hover:bg-slate-700"
                >
                  إلغاء
                </button>
                <button
                  onClick={() => {
                    alert(showActionModal === 'report' ? 'تم استلام البلاغ بنجاح' : 'تم حظر المستخدم');
                    setShowActionModal(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-500"
                >
                  تأكيد
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Student Achievements Badges */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">الأوسمة والإنجازات 🏆</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((ach) => (
              <div key={ach.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                <div className="text-3xl p-2 rounded-xl bg-slate-900 border border-slate-800">{ach.icon}</div>
                <div>
                  <h4 className="font-bold text-xs text-white">{ach.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Tabs */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <div className="flex border-b border-slate-800 overflow-x-auto gap-2 pb-3 mb-6 scrollbar-none">
            {[
              { id: 'posts', label: 'المنشورات 📝' },
              { id: 'questions', label: 'الأسئلة ❓' },
              { id: 'answers', label: 'الأجوبة ✅' },
              { id: 'files', label: 'الملفات المرفوعة 📄' },
              { id: 'quizzes', label: 'الكويزات 🧠' },
              { id: 'sessions', label: 'جلسات المذاكرة ⏱️' },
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
            {activeTab === 'posts' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>تم النشر في مجتمع حاسبات المنصورة</span>
                  <span>منذ يومين</span>
                </div>
                <p className="text-sm text-slate-200">
                  تم الانتهاء من تلخيص المحاضرة الرابعة في مادة هيكلة الحاسب (Computer Architecture). الملف متاح الآن في قسم المواد! 🚀
                </p>
                <div className="flex gap-4 text-xs text-indigo-400 font-semibold pt-2">
                  <span>👍 28 إعجاب</span>
                  <span>💬 6 تعليقات</span>
                </div>
              </div>
            )}

            {activeTab === 'questions' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded">البرمجة الهيكلية</span>
                <h4 className="font-bold text-sm text-white">كيف يمكن تحسين الوقت في خوارزمية Binary Search Tree؟</h4>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                  <span>4 إجابات • تم الحل</span>
                  <span className="text-emerald-400 font-bold">+15 XP</span>
                </div>
              </div>
            )}

            {activeTab === 'answers' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">إجابة مقبولة ✓</span>
                <p className="text-xs text-slate-300">
                  فرق الأساس هو أن Merge Sort يحتاج إلى مساحة إضافية O(n) بينما Quick Sort يعمل في نفس المكان O(1) في المتوسط.
                </p>
              </div>
            )}

            {activeTab === 'files' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📄</span>
                  <div>
                    <h4 className="font-bold text-xs text-white">Summary_Lecture_4_Architecture.pdf</h4>
                    <span className="text-[10px] text-slate-400">2.4 ميجابايت • 142 تحميل</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">تحميل</button>
              </div>
            )}

            {activeTab === 'quizzes' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-white">اختبار الفيزياء الحديثة - الفصل الثاني</h4>
                  <span className="text-[10px] text-emerald-400 font-bold">النتيجة: 10/10 (العلامة الكاملة)</span>
                </div>
                <span className="text-xs text-slate-400">منذ 3 أيام</span>
              </div>
            )}

            {activeTab === 'sessions' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-white">جلسة مذاكرة بومودورو بالذكاء الاصطناعي</h4>
                  <span className="text-[10px] text-slate-400">مدة الجلسة: 120 دقيقة</span>
                </div>
                <span className="text-xs text-indigo-400 font-bold">اليوم 11:00 ص</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
