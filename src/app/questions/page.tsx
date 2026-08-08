'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  HelpCircle, ThumbsUp, ThumbsDown, MessageSquare, CheckCircle, 
  Tag, Search, Sparkles, Plus, Award, ArrowUpRight 
} from 'lucide-react';

export default function QuestionsPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const TAGS = ['All', 'Programming', 'Math', 'Exam', 'Assignment', 'Help'];

  const QUESTIONS = [
    {
      id: 'q1',
      title: 'مش فاهم مفهوم الـ Recursion وكيف نحدد القاعدة الأساسية (Base Case) في مادة Programming؟',
      author: 'محمد علي',
      university: 'جامعة القاهرة',
      tag: 'Programming',
      upvotes: 28,
      answersCount: 5,
      hasAcceptedAnswer: true,
      aiAnswered: true,
      createdAt: 'منذ ساعتين'
    },
    {
      id: 'q2',
      title: 'كيف أحسب النسبة المئوية للتغير في Matrix Determinants في الرياضيات الهندسية؟',
      author: 'سارة خالد',
      university: 'جامعة عين شمس',
      tag: 'Math',
      upvotes: 14,
      answersCount: 2,
      hasAcceptedAnswer: false,
      aiAnswered: true,
      createdAt: 'منذ 5 ساعات'
    },
    {
      id: 'q3',
      title: 'ما هي أهم الأسئلة المتوقعة في امتحان الميدتيرم لمادة Data Structures؟',
      author: 'أحمد حسن سالم',
      university: 'جامعة المنصورة',
      tag: 'Exam',
      upvotes: 42,
      answersCount: 9,
      hasAcceptedAnswer: true,
      aiAnswered: true,
      createdAt: 'منذ يوم واحد'
    }
  ];

  const filteredQuestions = QUESTIONS.filter(q => {
    const matchesTag = selectedTag === 'All' || q.tag === selectedTag;
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 dir-rtl" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>منصة الأسئلة والأجوبة الأكاديمية</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white">أسئلة وأجوبة الطلاب (Q&A) 💡</h1>
            <p className="text-slate-400 text-sm mt-1">
              اطرح سؤالك الأكاديمي واحصل على إجابات موثوقة من زملائك والمعلم الذكي مدعوماً بنقاط الـ XP.
            </p>
          </div>

          <button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 transition">
            <Plus className="w-5 h-5" />
            <span>اطرح سؤالاً الآن</span>
          </button>
        </div>

        {/* Search and Tags Filter */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-500 absolute right-3 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن سؤال، مفهوم، أو مادة..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1">
            {TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedTag === tag 
                    ? 'bg-emerald-600 text-white shadow-md' 
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {tag === 'All' ? 'الكل' : tag}
              </button>
            ))}
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map(q => (
            <Link key={q.id} href={`/questions/${q.id}`} className="block">
              <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-6 rounded-3xl transition space-y-4 group">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3 py-1 rounded-full font-bold">
                      #{q.tag}
                    </span>
                    {q.hasAcceptedAnswer && (
                      <span className="bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>إجابة معتمدة</span>
                      </span>
                    )}
                    {q.aiAnswered && (
                      <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>إجابة AI مدعومة</span>
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-slate-500">{q.createdAt}</span>
                </div>

                <h2 className="text-lg font-bold text-white group-hover:text-emerald-400 transition flex items-center justify-between">
                  <span>{q.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition opacity-0 group-hover:opacity-100" />
                </h2>

                <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-800/60">
                  <span className="text-slate-400">بواسطة: {q.author} ({q.university})</span>
                  
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                      <ThumbsUp className="w-3.5 h-3.5" /> {q.upvotes} تصويت
                    </span>
                    <span className="flex items-center gap-1 text-slate-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                      <MessageSquare className="w-3.5 h-3.5 text-sky-400" /> {q.answersCount} إجابات
                    </span>
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
