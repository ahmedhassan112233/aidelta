'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, Filter, BookOpen, Users, HelpCircle, FileText, 
  GraduationCap, Award, Sparkles, ArrowUpRight 
} from 'lucide-react';

export default function GlobalSearchPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const CATEGORIES = [
    { id: 'All', label: 'الكل' },
    { id: 'Students', label: 'الطلاب' },
    { id: 'Posts', label: 'المنشورات' },
    { id: 'Questions', label: 'الأسئلة' },
    { id: 'Files', label: 'الملفات' },
    { id: 'Subjects', label: 'المواد' },
    { id: 'Universities', label: 'الجامعات' },
    { id: 'Notes', label: 'الملاحظات' },
    { id: 'Quizzes', label: 'الاختبارات' }
  ];

  const MOCK_SEARCH_DATA = [
    { id: 's1', title: 'أحمد حسن سالم', type: 'Students', desc: 'طالب في جامعة المنصورة - كليّة الذكاء الاصطناعي (المستوى الرابع)', link: '/profile/p1' },
    { id: 's2', title: 'Data Structures Lecture 4.pdf', type: 'Files', desc: 'ملف PDF ملخص للمحاضرة الرابعة في خوارزميات الأشجار Binary Trees', link: '/files/f1' },
    { id: 's3', title: 'شرح مفهوم الـ Recursion والقاعدة الأساسية Base Case', type: 'Questions', desc: 'سؤال برمدجي متداول وحاصل على إجابة موثوقة معتمدة وإجابة AI', link: '/questions/q1' },
    { id: 's4', title: 'كويز مادة البرمجة الهيكلية C++', type: 'Quizzes', desc: 'اختبار تدريبي مكون من 10 أسئلة اختيارات متعددة', link: '/quizzes/qz1' },
    { id: 's5', title: 'جامعة القاهرة - كلية الحاسبات والذكاء الاصطناعي', type: 'Universities', desc: 'مجتمع كلية الحاسبات والمعلومات بجامعة القاهرة', link: '/universities/u1' }
  ];

  const results = MOCK_SEARCH_DATA.filter(item => {
    const matchCat = activeCategory === 'All' || item.type === activeCategory;
    const matchQuery = !query || item.title.toLowerCase().includes(query.toLowerCase()) || item.desc.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 dir-rtl" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header Search Box */}
        <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="flex items-center gap-3 text-sky-400">
            <Search className="w-6 h-6" />
            <h1 className="text-xl md:text-2xl font-black text-white">البحث الشامل في UniMind 🔍</h1>
          </div>

          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن اسم طالب، مادة، ملف PDF، سؤال، جامعة، أو كويز..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl pr-12 pl-4 py-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 shadow-inner"
            />
            <Search className="w-5 h-5 text-slate-500 absolute right-4 top-4.5" />
          </div>

          {/* Categories Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 scrollbar-none">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  activeCategory === cat.id 
                    ? 'bg-sky-600 text-white shadow-md' 
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center text-xs text-slate-400 px-2">
          <span>تم العثور على <strong>{results.length}</strong> نتيجة بحث</span>
          {query && <span>كلمة البحث: &quot;{query}&quot;</span>}
        </div>

        {/* Results List */}
        <div className="space-y-3">
          {results.length > 0 ? (
            results.map(item => (
              <Link key={item.id} href={item.link} className="block">
                <div className="bg-slate-900 border border-slate-800 hover:border-sky-500/50 p-5 rounded-2xl transition space-y-2 group">
                  <div className="flex justify-between items-start">
                    <span className="bg-sky-500/10 text-sky-400 border border-sky-500/20 text-[11px] px-3 py-0.5 rounded-full font-bold">
                      {item.type}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition opacity-0 group-hover:opacity-100" />
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-sky-400 transition">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            ))
          ) : (
            <div className="bg-slate-900 border border-slate-800 p-12 rounded-3xl text-center space-y-3">
              <Search className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-base font-bold text-white">لم يتم العثور على نتائج</h3>
              <p className="text-xs text-slate-400">جرب استخدام كلمات بحث مختلفة أو حدد تصنيفاً آخر.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
