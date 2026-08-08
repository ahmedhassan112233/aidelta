"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  BookOpen, Brain, Plus, Search, Pin, Star, Layers, Sparkles, 
  FileText, Award, ChevronRight, Filter, BookMarked
} from 'lucide-react';

interface Notebook {
  id: string;
  title: string;
  subjectCode: string;
  level: string;
  color: string;
  icon: string;
  description: string;
  updatedAt: string;
  isPinned: boolean;
  isFavorite: boolean;
  sourcesCount: {
    notes: number;
    pdfs: number;
    slides: number;
    links: number;
    qna: number;
    aiChats: number;
  };
  tags: string[];
}

export default function NotebooksIndexPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState('الكل');

  const [notebooks] = useState<Notebook[]>([
    {
      id: 'nb-ai-401',
      title: 'الذكاء الاصطناعي وتعلم الآلة',
      subjectCode: 'AI401',
      level: 'المستوى الرابع - علوم الحاسب والذكاء الاصطناعي',
      color: 'from-blue-600 to-indigo-700',
      icon: '🧠',
      description: 'استوديو شامل يضم محاضرات الشبكات العصبية، خوارزميات البحث الذكي، والتعلم العميق مع توليد ملخصات وكويزات موحدة.',
      updatedAt: 'منذ ساعتين',
      isPinned: true,
      isFavorite: true,
      sourcesCount: { notes: 14, pdfs: 8, slides: 12, links: 6, qna: 25, aiChats: 9 },
      tags: ['شبكات عصبية', 'AI', 'Deep Learning', 'Backpropagation']
    },
    {
      id: 'nb-cs-201',
      title: 'هياكل البيانات والخوارزميات',
      subjectCode: 'CS201',
      level: 'المستوى الثاني - حاسبات',
      color: 'from-emerald-600 to-teal-700',
      icon: '🌳',
      description: 'دفتر مخصص لـ Linked Lists, Binary Trees, Graph Traversal, و Sorting Algorithms.',
      updatedAt: 'منذ أمس',
      isPinned: true,
      isFavorite: false,
      sourcesCount: { notes: 10, pdfs: 5, slides: 7, links: 3, qna: 18, aiChats: 4 },
      tags: ['Data Structures', 'Algorithms', 'Trees', 'Graphs']
    },
    {
      id: 'nb-math-302',
      title: 'الاحتمالات والإحصاء الهندسي',
      subjectCode: 'MATH302',
      level: 'المستوى الثالث - علوم وبحوث عمليات',
      color: 'from-amber-600 to-orange-700',
      icon: '📊',
      description: 'دفتر لمسائل التوزيع الطبيعي، نظرية بايز، والاختبارات الإحصائية.',
      updatedAt: 'منذ 3 أيام',
      isPinned: false,
      isFavorite: true,
      sourcesCount: { notes: 6, pdfs: 4, slides: 5, links: 2, qna: 12, aiChats: 3 },
      tags: ['Statistics', 'Probability', 'Bayes', 'Distribution']
    }
  ]);

  const filteredNotebooks = notebooks.filter(nb => {
    const matchesSearch = nb.title.includes(searchQuery) || nb.subjectCode.includes(searchQuery) || nb.tags.some(t => t.includes(searchQuery));
    const matchesLevel = filterLevel === 'الكل' || nb.level.includes(filterLevel);
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans dir-rtl" dir="rtl">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 sticky top-0 z-40 px-4 py-4 backdrop-blur">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-sky-500 to-blue-600 text-white p-2.5 rounded-2xl shadow-lg shadow-sky-500/20">
              <BookMarked className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span>دفاتر المواد الأكاديمية (UniMind Studio Workspaces)</span>
              </h1>
              <p className="text-xs text-slate-400">استوديو دراسي مخصص لكل مادة يجمع المحاضرات والـ PDFs والملاحظات مع أدوات الـ AI.</p>
            </div>
          </div>

          <Link
            href="/notebook/nb-ai-401"
            className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-2 shadow-lg shadow-sky-600/25"
          >
            <Plus className="w-4 h-4" />
            <span>فتح استوديو مادة جديدة</span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        
        {/* Search & Filter Bar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="البحث باسم الدفتر، المادة، أو الوسوم (مثل: الذكاء الاصطناعي، AI401)..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300"
            >
              <option value="الكل">جميع المستويات</option>
              <option value="المستوى الأول">المستوى الأول</option>
              <option value="المستوى الثاني">المستوى الثاني</option>
              <option value="المستوى الثالث">المستوى الثالث</option>
              <option value="المستوى الرابع">المستوى الرابع</option>
            </select>
          </div>
        </div>

        {/* Notebooks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotebooks.map(nb => (
            <div 
              key={nb.id}
              className="bg-slate-900 border border-slate-800 hover:border-sky-500/50 rounded-3xl p-5 space-y-4 transition flex flex-col justify-between shadow-xl group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-2 bg-slate-950 rounded-2xl border border-slate-800">{nb.icon}</span>
                    <div>
                      <h2 className="font-extrabold text-sm text-white group-hover:text-sky-400 transition">{nb.title}</h2>
                      <span className="text-[11px] text-sky-400 font-mono font-semibold">{nb.subjectCode} • {nb.level}</span>
                    </div>
                  </div>
                  {nb.isPinned && <Pin className="w-4 h-4 text-amber-400 fill-amber-400/20" />}
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{nb.description}</p>

                {/* Sources Count Stats */}
                <div className="grid grid-cols-3 gap-2 text-[10px] bg-slate-950 p-3 rounded-2xl border border-slate-800/80">
                  <div className="text-slate-300">📄 <strong className="text-white">{nb.sourcesCount.pdfs}</strong> PDFs</div>
                  <div className="text-slate-300">📝 <strong className="text-white">{nb.sourcesCount.notes}</strong> ملاحظات</div>
                  <div className="text-slate-300">🤖 <strong className="text-white">{nb.sourcesCount.aiChats}</strong> محادثات AI</div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[10px] text-slate-500">آخر تحديث: {nb.updatedAt}</span>
                <Link
                  href={`/notebook/${nb.id}`}
                  className="bg-sky-600/20 hover:bg-sky-600 text-sky-300 hover:text-white border border-sky-500/30 px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1"
                >
                  <span>فتح الاستوديو</span>
                  <ChevronRight className="w-3.5 h-3.5 rotate-180" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
