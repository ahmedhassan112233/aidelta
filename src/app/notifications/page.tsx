'use client';

import React, { useState } from 'react';
import { 
  Bell, Check, Flame, Calendar, Sparkles, MessageSquare, 
  FileText, Award, ShieldAlert, Filter, CheckCircle2 
} from 'lucide-react';

export default function NotificationCenterPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [notifs, setNotifs] = useState([
    { id: 'n1', category: 'Social', title: 'إعجاب جديد على منشورك', text: 'قام أحمد حسن بسلسلة الإعجاب على منشورك في مجتمع الكلية.', time: 'منذ 10 دقائق', isRead: false },
    { id: 'n2', category: 'Study', title: '🔥 تذكير الحفاظ على الـ Study Streak', text: 'بقيت لك ساعة واحدة لاستكمال جلسة المذاكرة اليومية والحفاظ على سلسلة 7 أيام متتالية!', time: 'منذ ساعتين', isRead: false },
    { id: 'n3', category: 'AI', title: 'إجابة جديدة من المعلم الذكي', text: 'قام الذكاء الاصطناعي بتوليد إجابة مفصلة واستشهاد مصادري لسؤالك في مادة Recursion.', time: 'منذ 3 ساعات', isRead: true },
    { id: 'n4', category: 'Quiz', title: 'نتيجة كويز ممتازة!', text: 'حصلت على 92% في اختبار Data Structures وكسبت +30 XP.', time: 'منذ يوم واحد', isRead: true }
  ]);

  const CATEGORIES = ['All', 'Social', 'Study', 'Quiz', 'AI', 'Files', 'Messages', 'System'];

  const filteredNotifs = activeCategory === 'All' 
    ? notifs 
    : notifs.filter(n => n.category === activeCategory);

  const markAllRead = () => {
    setNotifs(notifs.map(n => ({ ...n, isRead: true })));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 dir-rtl" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <div className="flex items-center gap-3">
            <div className="bg-sky-500/10 text-sky-400 p-2.5 rounded-2xl border border-sky-500/20">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">مركز التنبيهات المباشرة 🔔</h1>
              <p className="text-xs text-slate-400">تابع التفاعلات الأكاديمية والتذكيرات الذكية أولاً بأول</p>
            </div>
          </div>

          <button 
            onClick={markAllRead}
            className="text-xs text-sky-400 hover:text-sky-300 font-bold bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl transition flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" /> تحديد الكل كـ مقروء
          </button>
        </div>

        {/* SMART STUDY REMINDERS BANNER */}
        <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-amber-950/40 border-2 border-amber-500/40 p-6 rounded-3xl space-y-3 shadow-xl relative overflow-hidden">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <Flame className="w-5 h-5 animate-pulse text-amber-500 fill-amber-500" />
            <span>تذكير استبدال واستكمال المذاكرة الذكي (Smart Study Reminder)</span>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed">
            تبين من خطتك الدراسية أن <strong>امتحان الميدتيرم لمادة Data Structures</strong> متبقٍ عليه 4 أيام فقط! موصى به الآن: مراجعة ملخص الأشجار Trees واختبار نفسك بكويز 15 سؤالاً.
          </p>

          <div className="flex gap-3 pt-1">
            <a href="/study-room" className="bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow">
              ابدأ المراجعة الكويز الآن 🚀
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeCategory === cat 
                  ? 'bg-sky-600 text-white shadow-md' 
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {cat === 'All' ? 'الكل' : cat}
            </button>
          ))}
        </div>

        {/* Notifications Feed */}
        <div className="space-y-3">
          {filteredNotifs.map(n => (
            <div 
              key={n.id} 
              className={`p-5 rounded-2xl border transition flex justify-between items-start gap-4 ${
                !n.isRead ? 'bg-slate-900 border-sky-500/40 shadow-md' : 'bg-slate-900/50 border-slate-800/80 opacity-80'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-sky-500/10 text-sky-400 border border-sky-500/20 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                    {n.category}
                  </span>
                  <h3 className="text-xs font-bold text-white">{n.title}</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{n.text}</p>
              </div>

              <span className="text-[10px] text-slate-500 whitespace-nowrap">{n.time}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
