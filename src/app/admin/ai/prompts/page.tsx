'use client';

import React, { useState } from 'react';
import { FileCode, Save, History, RotateCcw, Check, Sparkles } from 'lucide-react';

export default function AdminAiPromptsPage() {
  const [activePromptKey, setActivePromptKey] = useState('tutor');
  const [prompts, setPrompts] = useState({
    tutor: 'أنت المعلم الذكي الأكاديمي لمنصة UniMind. صياغتك ودودة وواضحة وتشرح المفاهيم بأسلوب جامعي دقيق مع الأمثلة الكافية.',
    explain: 'اشرح الدرس والتخصص بأسلوب مبسط يتناسب مع مستوى الطالب واذكر الأمثلة والتطبيقات البرمجية.',
    quiz: 'أنت مسؤول عن توليد كويز أكاديمي دقيق بنظام خيارات متعددة صواب وخطأ مع الشرح التفصيلي بعد كل سؤال.',
    summary: 'أنت خبير تلخيص المحاضرات الأكاديمية. أنشئ ملخصاً متكاملاً مع المصطلحات الرئيسية والأسئلة المتوقعة.'
  });

  const [version, setVersion] = useState('v2.1');

  const handleSave = () => {
    alert('تم حفظ وترقية نسخة الـ System Prompt بنجاح إلى ' + version);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 dir-rtl" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-3 rounded-2xl shadow">
              <FileCode className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">مدير التعليمات البرمجية للـ AI (Prompt Manager)</h1>
              <p className="text-xs text-slate-400">تعديل الـ System Prompts وإدارة النسخ التاريخية والتأكيد الأكاديمي</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-indigo-500/10 text-indigo-300 text-xs px-3 py-1.5 rounded-full font-bold border border-indigo-500/20">
              النسخة الحالية: {version}
            </span>
            <button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-6 py-2.5 rounded-2xl flex items-center gap-2 transition shadow">
              <Save className="w-4 h-4" /> حفظ وترقية النسخة
            </button>
          </div>
        </div>

        {/* Prompts Tabs & Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Prompt Categories */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl space-y-2">
            <h3 className="text-xs font-bold text-slate-400 px-2 mb-2">أنواع التعليمات:</h3>
            {[
              { id: 'tutor', name: 'المعلم الذكي (AI Tutor)' },
              { id: 'explain', name: 'الشرح والتبسيط (Explain)' },
              { id: 'quiz', name: 'مولد الكويزات (Quiz Generator)' },
              { id: 'summary', name: 'الملخصات (Summarizer)' }
            ].map(p => (
              <button
                key={p.id}
                onClick={() => setActivePromptKey(p.id)}
                className={`w-full text-right p-3 rounded-2xl text-xs font-bold transition flex justify-between items-center ${
                  activePromptKey === p.id ? 'bg-indigo-600 text-white shadow' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <span>{p.name}</span>
              </button>
            ))}
          </div>

          {/* Prompt Text Editor */}
          <div className="lg:col-span-3 bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase">تعديل {activePromptKey} Prompt</h3>
              <button className="text-xs text-slate-400 hover:text-indigo-400 flex items-center gap-1">
                <RotateCcw className="w-3.5 h-3.5" /> استعادة النسخة السابقة v2.0
              </button>
            </div>

            <textarea
              value={prompts[activePromptKey as keyof typeof prompts]}
              onChange={(e) => setPrompts({ ...prompts, [activePromptKey]: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 h-64 resize-none leading-relaxed"
            />

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              <span>ملاحظة: هذا النص يوجه سلوك المعلم الذكي مباشرة أثناء حوار الطالب وتحليل محتوى الملفات.</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
