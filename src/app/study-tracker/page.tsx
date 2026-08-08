"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Flame, Award, Trophy, Clock, CheckCircle, AlertTriangle, Target, 
  TrendingUp, Calendar, Zap, BookOpen, ShieldCheck, Filter, Play, Plus,
  ChevronRight, RefreshCw, BarChart2, Star, Sparkles, UserCheck, Layers
} from 'lucide-react';

interface WeakTopic {
  subject: string;
  topic: string;
  score: number;
  recommendation: string;
  lectureRef: string;
}

interface LeaderboardUser {
  rank: number;
  id: string;
  name: string;
  university: string;
  faculty: string;
  level: string;
  xp: number;
  streak: number;
  avatar: string;
  isVerified: boolean;
  badge: string;
}

export default function StudyTrackerPage() {
  // Active Tab
  const [activeTab, setActiveTab] = useState<'tracker' | 'adaptive_plan' | 'leaderboard'>('tracker');

  // Streak State
  const [streakData] = useState({
    currentStreak: 12,
    longestStreak: 28,
    lastActiveDate: 'اليوم، 02:15 م',
    streakPreserved: true,
    activityToday: {
      studySession: true,
      quizCompleted: true,
      flashcardReviewed: false,
      noteCreated: true
    }
  });

  // Gamification XP & Level
  const [userLevel] = useState({
    levelNumber: 8,
    levelName: 'خبير الاستذكار الأكاديمي',
    currentXp: 3850,
    nextLevelXp: 5000,
    badges: ['🔥 12-Day Streak', '🧠 Quiz Master', '📚 Top Contributor', '🛡️ Verified Student']
  });

  // Study Goals Progress State
  const [goalsProgress, setGoalsProgress] = useState({
    dailyHours: { current: 3.5, target: 4.0, percentage: 87.5 },
    weeklyQuizzes: { current: 4, target: 5, percentage: 80.0 },
    examCoverage: { current: 78, target: 100, percentage: 78.0 }
  });

  // Weak Topics for Adaptive Learning
  const [weakTopics] = useState<WeakTopic[]>([
    {
      subject: 'الذكاء الاصطناعي (AI401)',
      topic: 'الانتشار الخلفي للخطأ (Backpropagation)',
      score: 52,
      recommendation: 'نوصي بمراجعة المحاضرة 4 بتركيز ثم حل كويز تجريبي من 10 أسئلة.',
      lectureRef: 'محاضرة 4 - صفحة 12'
    },
    {
      subject: 'خوارزميات وهياكل البيانات (CS201)',
      topic: 'الأشجار متوازنة الارتفاع (AVL Trees)',
      score: 61,
      recommendation: 'نوصي بحل 5 تمارين برمجية عملية وإعادة مراجعة تدوير العقد.',
      lectureRef: 'محاضرة 6 - صفحة 8'
    },
    {
      subject: 'الاحتمالات والإحصاء الهندسي (MATH302)',
      topic: 'التوزيع الطبيعي المعياري (Standard Normal Distribution)',
      score: 68,
      recommendation: 'مراجعة جدول Z-Table وحل اختبار قصير.',
      lectureRef: 'محاضرة 3 - صفحة 15'
    }
  ]);

  // Leaderboards Filter & State
  const [leaderboardFilter, setLeaderboardFilter] = useState({
    university: 'جميع الجامعات',
    faculty: 'جميع الكليات',
    level: 'جميع المستويات'
  });

  const [leaderboardUsers] = useState<LeaderboardUser[]>([
    {
      rank: 1,
      id: 'u-1',
      name: 'أحمد حسن سالم',
      university: 'جامعة القاهرة',
      faculty: 'كلية الذكاء الاصطناعي',
      level: 'المستوى الرابع',
      xp: 4920,
      streak: 18,
      avatar: '👨‍💻',
      isVerified: true,
      badge: '🏆 المركز الأول'
    },
    {
      rank: 2,
      id: 'u-2',
      name: 'سارة محمود علي',
      university: 'جامعة عين شمس',
      faculty: 'كلية الحاسبات والمعلومات',
      level: 'المستوى الثالث',
      xp: 4350,
      streak: 15,
      avatar: '👩‍🔬',
      isVerified: true,
      badge: '🥈 المركز الثاني'
    },
    {
      rank: 3,
      id: 'u-3',
      name: 'محمد عبد الرحمن',
      university: 'جامعة المنصورة',
      faculty: 'كلية الهندسة',
      level: 'المستوى الرابع',
      xp: 3980,
      streak: 12,
      avatar: '👨‍🎓',
      isVerified: true,
      badge: '🥉 المركز الثالث'
    },
    {
      rank: 4,
      id: 'u-4',
      name: 'نور الدين مصطفى',
      university: 'جامعة القاهرة',
      faculty: 'كلية الذكاء الاصطناعي',
      level: 'المستوى الثاني',
      xp: 3410,
      streak: 9,
      avatar: '👨‍🏫',
      isVerified: false,
      badge: '⭐ متميز'
    }
  ]);

  // Pomodoro / Active Session Timer Simulation State
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerMinutes] = useState(25 * 60);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans dir-rtl" dir="rtl">
      
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 sticky top-0 z-40 px-4 py-4 backdrop-blur">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-amber-500 to-rose-600 text-white p-2.5 rounded-2xl shadow-lg shadow-rose-500/20">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span>متتبع المذاكرة ونظام التحفيز (Study Tracker & Gamification)</span>
              </h1>
              <p className="text-xs text-slate-400">تابع السلسلة اليومية، خطتك التكيفية، وارتقِ في لوحة صدارة كلتيك.</p>
            </div>
          </div>

          {/* Quick Stats Badges */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 border border-amber-500/40 px-3.5 py-1.5 rounded-2xl flex items-center gap-2 text-xs">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>السلسلة الحالية: <strong className="text-amber-400 font-bold">{streakData.currentStreak} أيام 🔥</strong></span>
            </div>
            <div className="bg-slate-900 border border-sky-500/40 px-3.5 py-1.5 rounded-2xl flex items-center gap-2 text-xs">
              <Trophy className="w-4 h-4 text-sky-400" />
              <span>رصيد الـ XP: <strong className="text-sky-300 font-bold">{userLevel.currentXp} نقطة</strong></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-2xl flex items-center gap-2 max-w-md text-xs font-bold">
          <button
            onClick={() => setActiveTab('tracker')}
            className={`flex-1 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'tracker' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>متتبع المذاكرة والسلسلة</span>
          </button>

          <button
            onClick={() => setActiveTab('adaptive_plan')}
            className={`flex-1 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'adaptive_plan' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>الخطة التكيفية (Adaptive)</span>
          </button>

          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'leaderboard' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>لوحة الصدارة (Leaderboard)</span>
          </button>
        </div>

        {/* TAB 1: STUDY TRACKER & REAL STREAK SYSTEM */}
        {activeTab === 'tracker' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left 8 Cols: Streak & Daily Progress */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* 🔥 Real Streak Banner */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40 border border-amber-500/30 rounded-3xl p-6 shadow-xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <span className="bg-amber-500/20 text-amber-400 text-xs px-3 py-1 rounded-full font-bold inline-flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 fill-amber-400" />
                      <span>سلسلة المذاكرة الحقيقية النشطة</span>
                    </span>
                    <h2 className="text-3xl font-black text-white flex items-center gap-3">
                      <span>🔥 {streakData.currentStreak} يوماً متتالياً</span>
                    </h2>
                    <p className="text-xs text-slate-300">
                      آخر نشاط محتسب: <strong className="text-white">{streakData.lastActiveDate}</strong> • أطول سلسلة حققتها: <strong className="text-amber-400">{streakData.longestStreak} يوماً</strong>
                    </p>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl text-xs space-y-2 min-w-[200px]">
                    <span className="font-bold text-slate-300 block">مهام السلسلة اليومية:</span>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>• جلسة مذاكرة (25 دقيقة)</span>
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>• إكمال كويز</span>
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-center justify-between text-slate-500">
                        <span>• إنشاء ملاحظة أو تلخيص</span>
                        <span>معلق</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Study Goals Progress Cards */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl">
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-sky-400" />
                  <span>أهداف المذاكرة اليومية والأسبوعية</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  
                  {/* Daily Hours Goal */}
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-300">ساعات المذاكرة اليومية</span>
                      <span className="text-sky-400 font-bold">{goalsProgress.dailyHours.current} / {goalsProgress.dailyHours.target} ساعة</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-sky-500 h-full rounded-full" style={{ width: `${goalsProgress.dailyHours.percentage}%` }}></div>
                    </div>
                    <span className="text-[10px] text-slate-500 block text-left">{goalsProgress.dailyHours.percentage}% من الهدف</span>
                  </div>

                  {/* Weekly Quizzes Goal */}
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-300">الكويزات الأسبوعية</span>
                      <span className="text-amber-400 font-bold">{goalsProgress.weeklyQuizzes.current} / {goalsProgress.weeklyQuizzes.target} اختبارات</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${goalsProgress.weeklyQuizzes.percentage}%` }}></div>
                    </div>
                    <span className="text-[10px] text-slate-500 block text-left">{goalsProgress.weeklyQuizzes.percentage}% من الهدف</span>
                  </div>

                  {/* Exam Coverage Goal */}
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-300">تغطية منهج الامتحان</span>
                      <span className="text-emerald-400 font-bold">{goalsProgress.examCoverage.current}% مكتمل</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${goalsProgress.examCoverage.percentage}%` }}></div>
                    </div>
                    <span className="text-[10px] text-slate-500 block text-left">مستوى جاهزية ممتاز 🚀</span>
                  </div>

                </div>
              </div>

              {/* Pomodoro Focus Session Timer */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl text-center">
                <h3 className="font-extrabold text-sm text-white flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <span>جلسة التركيز المباشرة (Pomodoro Timer)</span>
                </h3>

                <div className="text-4xl font-black text-white font-mono tracking-widest my-2">
                  25:00
                </div>

                <div className="flex justify-center gap-3 text-xs font-bold">
                  <button 
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="bg-sky-600 hover:bg-sky-500 text-white px-6 py-2.5 rounded-xl transition flex items-center gap-2 shadow-lg shadow-sky-600/30"
                  >
                    <Play className="w-4 h-4" />
                    <span>{isTimerRunning ? 'إيقاف مؤقت' : 'ابدأ المذاكرة الان (+10 XP)'}</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right 4 Cols: XP Level & Badges */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl text-xs">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>المستوى والأوسمة الأكاديمية</span>
                  </h3>
                  <span className="bg-amber-500/20 text-amber-400 text-[10px] px-2 py-0.5 rounded font-bold">
                    Lvl {userLevel.levelNumber}
                  </span>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{userLevel.levelName}</span>
                    <span className="text-sky-400 font-mono font-bold">{userLevel.currentXp} / {userLevel.nextLevelXp} XP</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-sky-500 to-amber-500 h-full rounded-full" style={{ width: `${(userLevel.currentXp / userLevel.nextLevelXp) * 100}%` }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="font-semibold text-slate-400 block">الأوسمة والشارات المكتسبة:</span>
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    {userLevel.badges.map((b, i) => (
                      <span key={i} className="bg-slate-950 border border-slate-800 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: ADAPTIVE LEARNING & WEAKNESS RADAR */}
        {activeTab === 'adaptive_plan' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl text-xs">
            <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
              <div>
                <h2 className="font-black text-base text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>رادار المذاكرة التكيفية واكتشاف نقاط الضعف (Adaptive Learning Radar)</span>
                </h2>
                <p className="text-xs text-slate-400">تحليل الذكاء الاصطناعي لدرجات الاختبارات السابقة وتوجيه الخطة الدراسية نحو المواد والموضوعات الضعيفة.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-sm text-slate-300">الموضوعات التي تحتاج تحسيناً عاجلاً:</h3>
              <div className="space-y-3">
                {weakTopics.map((wt, i) => (
                  <div key={i} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{wt.subject}</span>
                        <span className="bg-rose-500/20 text-rose-300 text-[10px] px-2 py-0.5 rounded font-bold">
                          المستوى: {wt.score}%
                        </span>
                      </div>
                      <p className="text-sky-400 font-semibold">{wt.topic}</p>
                      <p className="text-slate-400 text-[11px]">{wt.recommendation}</p>
                    </div>

                    <Link 
                      href="/study-room"
                      className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span>ابدأ المراجعة الكويز</span>
                      <ChevronRight className="w-4 h-4 rotate-180" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FRAUD-RESISTANT GAMIFICATION LEADERBOARD */}
        {activeTab === 'leaderboard' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl text-xs">
            <div className="border-b border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-black text-base text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>لوحة الصدارة الأكاديمية التنافسية (Leaderboards)</span>
                </h2>
                <p className="text-xs text-slate-400">ترتيب الطلاب الحقيقي بناءً على النشاط المكتمل والاختبارات الموثقة 🛡️.</p>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-2">
                <select 
                  value={leaderboardFilter.university}
                  onChange={(e) => setLeaderboardFilter(p => ({ ...p, university: e.target.value }))}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200"
                >
                  <option>جميع الجامعات</option>
                  <option>جامعة القاهرة</option>
                  <option>جامعة عين شمس</option>
                  <option>جامعة المنصورة</option>
                </select>
              </div>
            </div>

            {/* Leaderboard Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold text-xs">
                    <th className="p-3">الترتيب</th>
                    <th className="p-3">الطالب</th>
                    <th className="p-3">الجامعة والكلية</th>
                    <th className="p-3">السلسلة 🔥</th>
                    <th className="p-3">نقاط الـ XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {leaderboardUsers.map(user => (
                    <tr key={user.id} className="hover:bg-slate-950/60 transition">
                      <td className="p-3 font-bold text-sm">
                        {user.rank === 1 ? '🥇 1' : user.rank === 2 ? '🥈 2' : user.rank === 3 ? '🥉 3' : `#${user.rank}`}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{user.avatar}</span>
                          <div>
                            <span className="font-bold text-white block flex items-center gap-1">
                              <span>{user.name}</span>
                              {user.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-sky-400 fill-sky-400/20" />}
                            </span>
                            <span className="text-[10px] text-slate-400">{user.level}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-slate-300">
                        <div>{user.university}</div>
                        <div className="text-[10px] text-slate-400">{user.faculty}</div>
                      </td>
                      <td className="p-3 font-bold text-amber-400">
                        {user.streak} أيام 🔥
                      </td>
                      <td className="p-3 font-mono font-bold text-sky-400">
                        {user.xp} XP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
