'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ThumbsUp, ThumbsDown, CheckCircle, Sparkles, MessageSquare, 
  Send, HelpCircle, ArrowRight, Award, ShieldCheck, Share2, Tag 
} from 'lucide-react';

export default function QuestionDetailPage({ params }: { params: { id: string } }) {
  const [upvotes, setUpvotes] = useState(28);
  const [userVoted, setUserVoted] = useState<'up' | 'down' | null>(null);
  const [showAiAnswer, setShowAiAnswer] = useState(true);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [newAnswer, setNewAnswer] = useState('');

  const QUESTION = {
    id: params.id || 'q1',
    title: 'مش فاهم مفهوم الـ Recursion وكيف نحدد القاعدة الأساسية (Base Case) في مادة Programming؟',
    author: 'محمد علي',
    university: 'جامعة القاهرة - كلية الحاسبات والذكاء الاصطناعي',
    tag: 'Programming',
    createdAt: 'منذ ساعتين',
    content: 'أنا بدرس مادة Data Structures والـ Recursion عامل لي مشكلة. بكتب الكود وبيدخل في Infinite Loop لأن القاعدة الأساسية (Base Case) مش بتكون صح. حد يقدر يشرحلي المفهوم بأمثلة بسيطة خطوة بخطوة؟'
  };

  const AI_ANSWER = {
    author: 'المعلم الذكي (UniMind AI Tutor)',
    badge: 'إجابة مولدة بالذكاء الاصطناعي',
    content: 'أهلاً بك! الـ Recursion (الاستدعاء الذاتي) ببساطة هو أن الدالة (Function) تقوم باستدعاء نفسها لحل مشكلة أصغر من المشكلة الأصلية.

لكي تعمل الدالة بدون دخول في Infinite Loop، يجب أن تحتوي على شقين رئيسيين:

1. Base Case (شرط التوقف): وهو أبسط سيناريو للمشكلة ترجع فيه الدالة قيمة مباشرة دون استدعاء نفسها.
2. Recursive Step (الخطوة التكرارية): وهو استدعاء الدالة لنفسها بقيمة تقترب تدريجياً من Base Case.

مثال بلغة C++ لحساب الفاكتوريال (Factorial):
```cpp
int factorial(int n) {
    if (n <= 1) return 1; // Base Case
    return n * factorial(n - 1); // Recursive Step
}
```
لاحظ أننا مع كل استدعاء ننقص قيمة n بمقدار 1 حتى نصل إلى n <= 1 فيتوقف التكرار.'
  };

  const STUDENT_ANSWERS = [
    {
      id: 'ans_1',
      author: 'أحمد حسن سالم',
      avatar: '👨‍💻',
      university: 'جامعة المنصورة',
      time: 'منذ ساعة واحدة',
      upvotes: 18,
      isAccepted: true,
      content: 'شرح المفهوم بأسلوب عملي: تخيل إنك واقف في طابور وبتقول للشخص اللي قدامك "فاضل كام واحد؟"، فهو بيسأل اللي قدامه، وهكذا لحد ما السؤال يوصل لأول واحد في الطابور (Base Case)، فيقول "أنا رقم 1"، وتبدأ الإجابة ترجع لورا لحد ما توصلك!'
    },
    {
      id: 'ans_2',
      author: 'سارة محمود',
      avatar: '👩‍🎓',
      university: 'جامعة عين شمس',
      time: 'منذ 30 دقيقة',
      upvotes: 5,
      isAccepted: false,
      content: 'أهم نصيحة دايماً اكتب الـ Base Case في أول سطر جوة الدالة قبل أي حسابات عشان تتفادى الـ Stack Overflow.'
    }
  ];

  const RELATED_QUESTIONS = [
    { id: 'q_rel_1', title: 'ما الفرق بين Iteration و Recursion من حيث استهلاك الذاكرة؟' },
    { id: 'q_rel_2', title: 'كيف نمنع الـ Stack Overflow في الدوال التكرارية المتقدمة؟' },
    { id: 'q_rel_3', title: 'شرح الترتيب الزمني Time Complexity لـ Binary Search التكراري.' }
  ];

  const handleVote = (type: 'up' | 'down') => {
    if (userVoted === type) {
      setUserVoted(null);
      setUpvotes(type === 'up' ? upvotes - 1 : upvotes + 1);
    } else {
      const diff = userVoted ? 2 : 1;
      setUserVoted(type);
      setUpvotes(type === 'up' ? upvotes + diff : upvotes - diff);
    }
  };

  const handleGenerateAiHelp = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      setIsGeneratingAi(false);
      setShowAiAnswer(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 dir-rtl" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Back Link */}
        <Link href="/questions" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-xs font-bold transition">
          <ArrowRight className="w-4 h-4" /> العودة إلى قائمة الأسئلة
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Question & Answers Section */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Question Card */}
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-6">
              <div className="flex justify-between items-start">
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3.5 py-1 rounded-full font-bold">
                  #{QUESTION.tag}
                </span>
                <span className="text-xs text-slate-500">{QUESTION.createdAt}</span>
              </div>

              <h1 className="text-xl md:text-2xl font-black text-white leading-snug">{QUESTION.title}</h1>

              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{QUESTION.content}</p>

              {/* Author & Vote Bar */}
              <div className="flex flex-wrap justify-between items-center pt-4 border-t border-slate-800/80 gap-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl bg-slate-950 p-2 rounded-2xl border border-slate-800">👨‍🎓</div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{QUESTION.author}</h4>
                    <p className="text-[10px] text-slate-400">{QUESTION.university}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-2xl p-1">
                    <button 
                      onClick={() => handleVote('up')}
                      className={`p-2 rounded-xl transition ${userVoted === 'up' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-emerald-400'}`}
                    >
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-extrabold px-2 text-white">{upvotes}</span>
                    <button 
                      onClick={() => handleVote('down')}
                      className={`p-2 rounded-xl transition ${userVoted === 'down' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-rose-400'}`}
                    >
                      <ThumbsDown className="w-4 h-4" />
                    </button>
                  </div>

                  {/* AI Help Trigger */}
                  <button 
                    onClick={handleGenerateAiHelp}
                    disabled={isGeneratingAi}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-1.5 transition"
                  >
                    <Sparkles className="w-4 h-4 animate-spin-slow" />
                    <span>{isGeneratingAi ? 'جاري الاستعانة بـ AI...' : 'مساعدة AI فوري'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* SEPARATED AI ANSWER SECTION */}
            {showAiAnswer && (
              <div className="bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 border-2 border-indigo-500/50 p-6 rounded-3xl space-y-4 shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-center border-b border-indigo-500/20 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 text-white p-2 rounded-xl shadow">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{AI_ANSWER.author}</h3>
                      <span className="text-[10px] text-indigo-300 font-semibold">{AI_ANSWER.badge}</span>
                    </div>
                  </div>
                  <span className="bg-indigo-500/20 text-indigo-300 text-[10px] px-2.5 py-1 rounded-full font-bold border border-indigo-500/30">
                    AI Answer — إجابة ذكية
                  </span>
                </div>

                <div className="text-xs text-slate-200 leading-relaxed font-mono whitespace-pre-line bg-slate-950/80 p-4 rounded-2xl border border-indigo-500/20">
                  {AI_ANSWER.content}
                </div>
              </div>
            )}

            {/* STUDENT ANSWERS SECTION */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>إجابات الطلاب ({STUDENT_ANSWERS.length})</span>
              </h3>

              {STUDENT_ANSWERS.map(ans => (
                <div 
                  key={ans.id} 
                  className={`bg-slate-900 border p-6 rounded-3xl space-y-4 transition ${
                    ans.isAccepted ? 'border-teal-500/60 bg-teal-950/10' : 'border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl bg-slate-950 p-2 rounded-2xl border border-slate-800">{ans.avatar}</div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{ans.author}</h4>
                        <p className="text-[10px] text-slate-400">{ans.university}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {ans.isAccepted && (
                        <span className="bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[11px] px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>إجابة مقبولة ومضمونة (+50 XP)</span>
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500">{ans.time}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed">{ans.content}</p>

                  <div className="flex justify-between items-center pt-3 border-t border-slate-800/60 text-xs text-slate-400">
                    <button className="flex items-center gap-1 text-slate-400 hover:text-emerald-400 font-semibold">
                      <ThumbsUp className="w-3.5 h-3.5" /> {ans.upvotes} مفيدة
                    </button>
                    {!ans.isAccepted && (
                      <button className="text-teal-400 hover:text-teal-300 font-bold text-[11px] flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> اعتماده كـ إجابة أفضل
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Answer Input Box */}
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl space-y-3">
              <h4 className="text-xs font-bold text-slate-300">إضافة إجابتك للزملاء:</h4>
              <textarea
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                placeholder="اكتب إجابتك الشاملة هنا وساعد زملائك في فهم الدرس بكفاءة..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none h-24"
              />
              <div className="flex justify-end">
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow">
                  <Send className="w-3.5 h-3.5" /> نشر الإجابة
                </button>
              </div>
            </div>

          </div>

          {/* Sidebar — Related Questions */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <HelpCircle className="w-4 h-4 text-sky-400" />
                <span>أسئلة ذات صلة (Related Questions)</span>
              </h3>

              <div className="space-y-3">
                {RELATED_QUESTIONS.map(rel => (
                  <Link key={rel.id} href={`/questions/${rel.id}`} className="block p-3 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-sky-500/50 transition group">
                    <p className="text-xs text-slate-300 group-hover:text-sky-400 font-medium leading-snug">{rel.title}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-sky-950/40 border border-slate-800 p-6 rounded-3xl text-center space-y-3">
              <Award className="w-8 h-8 text-amber-400 mx-auto" />
              <h4 className="text-sm font-bold text-white">كسب نقاط XP باحترافية</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                كل إجابة مفيدة تنشرها لزملائك تمنحك +20 XP، وعند اعتماد إجابتك تحصل على +50 XP لرفع رتبتك الأكاديمية!
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
