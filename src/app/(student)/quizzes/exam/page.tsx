'use client';

import { useState, useEffect } from 'react';
import { 
  Clock, ShieldAlert, CheckCircle2, XCircle, AlertCircle, ArrowRight, 
  RotateCcw, Trophy, Brain, BarChart3, ChevronLeft, ChevronRight, CheckSquare 
} from 'lucide-react';
import Link from 'next/link';

export default function ExamSimulationPage() {
  const [examStarted, setExamStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);

  // Sample Exam Questions
  const questions = [
    {
      id: 'e1',
      questionText: 'ما هي التعقيدية الزمانية (Time Complexity) للوصول إلى عنصر محدد في القائمة المترابطة (Singly Linked List) بالدليل Index؟',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
      correctAnswer: 'O(n)',
      topic: 'القوائم المترابطة (Linked Lists)',
      explanation: 'للوصول لعنصر بالدليل يلزم التتبع العابر خطياً من رأس القائمة Head خطوة بخطوة حتى الوصول للعنصر.'
    },
    {
      id: 'e2',
      questionText: 'أي من هياكل البيانات التالية يعمل بمبدأ LIFO (Last-In, First-Out)؟',
      options: ['المكدس (Stack)', 'الطابور (Queue)', 'الشجرة (Tree)', 'الرسم البياني (Graph)'],
      correctAnswer: 'المكدس (Stack)',
      topic: 'المكدس والترتيب (Stack)',
      explanation: 'المكدس يتبع مبدأ الدخول الأخير الخروج أولاً LIFO بشكل صارم.'
    },
    {
      id: 'e3',
      questionText: 'تُستخدم الخوارزمية العودية (Recursion) دائماً بدون الحاجة إلى شرط توقف (Base Case).',
      options: ['صح', 'خطأ'],
      correctAnswer: 'خطأ',
      topic: 'الاستدعاء الذاتي (Recursion)',
      explanation: 'بدون شرط التوقف Base Case يحدث خطأ طفح المكدس Stack Overflow.'
    },
    {
      id: 'e4',
      questionText: 'في شجرة البحث الثنائية (BST)، العناصر في الفرع الأيسر تكون دائماً أكبر من العنصر الأب.',
      options: ['صح', 'خطأ'],
      correctAnswer: 'خطأ',
      topic: 'الأشجار (Trees)',
      explanation: 'في BST، الفرع الأيسر يحتوي عناصر أصغر، والفرع الأيمن يحتوي عناصر أكبر.'
    },
    {
      id: 'e5',
      questionText: 'ما هو الهيكل البيانات الأنسب لتطبيق ميزة Undo / Redo في محرر النصوص؟',
      options: ['المكدس (Stack)', 'المصفوفة (Array)', 'الطابور الدائري (Circular Queue)', 'الشجرة المتوازنة'],
      correctAnswer: 'المكدس (Stack)',
      topic: 'المكدس والترتيب (Stack)',
      explanation: 'يتم استخدام مكدسين Stack للعمليات السابقة واللاحقة لتنفيذ تراجع واستعادة التغييرات.'
    }
  ];

  // Timer countdown hook
  useEffect(() => {
    if (!examStarted || isSubmitted) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [examStarted, isSubmitted]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (qId: string, option: string) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) correct++;
    });
    return {
      correct,
      total: questions.length,
      percentage: Math.round((correct / questions.length) * 100)
    };
  };

  const getWeakTopics = () => {
    const wrongTopics: Record<string, number> = {};
    questions.forEach(q => {
      if (userAnswers[q.id] !== q.correctAnswer) {
        wrongTopics[q.topic] = (wrongTopics[q.topic] || 0) + 1;
      }
    });
    return Object.entries(wrongTopics);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 dir-rtl" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-rose-500/10 text-rose-400 p-3 rounded-2xl border border-rose-500/20">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">وضع المحاكاة الامتحانية (Exam Mode)</h1>
              <p className="text-xs text-slate-400">مؤقت صريح، أسئلة عشوائية، وبدون إظهار الإجابات أثناء الاختبار</p>
            </div>
          </div>
          <Link
            href="/study-room"
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>خروج لغرفة المذاكرة</span>
          </Link>
        </div>

        {!examStarted ? (
          /* Start Screen */
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 bg-rose-500/10 text-rose-400 rounded-2xl flex items-center justify-center mx-auto border border-rose-500/20">
              <Clock className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white mb-2">شروط وضوابط الامتحان التجريبي</h2>
              <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
                هذا الوضع يحاكي لجان الامتحانات الجامعية النهائية. لن تظهر لك الإجابات الصحيحة أو التفسيرات إلا بعد تسليم الكراسة بالكامل.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-xl mx-auto text-xs font-semibold">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="block text-slate-400 mb-1">مدة الامتحان</span>
                <span className="text-lg font-black text-white">30 دقيقة</span>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="block text-slate-400 mb-1">عدد الأسئلة</span>
                <span className="text-lg font-black text-white">{questions.length} أسئلة</span>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="block text-slate-400 mb-1">نوع التقييم</span>
                <span className="text-lg font-black text-rose-400">تحليل نقاط ضعف</span>
              </div>
            </div>

            <button
              onClick={() => setExamStarted(true)}
              className="px-8 py-4 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white font-extrabold rounded-2xl shadow-lg shadow-rose-500/25 transition text-base"
            >
              بدء مؤقت الامتحان الآن 🚀
            </button>
          </div>
        ) : !isSubmitted ? (
          /* Active Exam View */
          <div className="space-y-6">
            {/* Top Bar with Timer and Progress */}
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-rose-400 font-extrabold text-sm">
                <Clock className="w-5 h-5 animate-pulse" />
                <span>الزمن المتبقي: {formatTime(timeLeft)}</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                <span>تم إجابة {Object.keys(userAnswers).length} من {questions.length} أسئلة</span>
              </div>

              <button
                onClick={() => setConfirmModal(true)}
                className="bg-rose-600 hover:bg-rose-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition"
              >
                تسليم الامتحان النهائي
              </button>
            </div>

            {/* Current Question View */}
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-6 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                <span className="bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                  سؤال {currentIdx + 1} من {questions.length}
                </span>
                <span className="text-sky-400">الموضوع: {questions[currentIdx].topic}</span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white leading-relaxed">
                {questions[currentIdx].questionText}
              </h3>

              <div className="space-y-3">
                {questions[currentIdx].options.map((option, oIdx) => {
                  const isSelected = userAnswers[questions[currentIdx].id] === option;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(questions[currentIdx].id, option)}
                      className={`w-full p-4 rounded-2xl border text-sm text-right transition flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-rose-950/40 border-rose-500 text-white font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span>{option}</span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-rose-400 bg-rose-500/20' : 'border-slate-700'
                      }`}>
                        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Next / Previous Controls */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-800/80">
                <button
                  onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="bg-slate-950 disabled:opacity-40 hover:bg-slate-800 text-slate-300 text-xs px-4 py-2.5 rounded-xl border border-slate-800 font-bold transition flex items-center gap-2"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السؤال السابق</span>
                </button>

                <div className="flex gap-1.5">
                  {questions.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold border transition ${
                        currentIdx === idx
                          ? 'border-rose-500 bg-rose-950 text-white'
                          : userAnswers[q.id]
                          ? 'border-slate-700 bg-slate-800 text-slate-200'
                          : 'border-slate-800 bg-slate-950 text-slate-500'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1))}
                  disabled={currentIdx === questions.length - 1}
                  className="bg-slate-950 disabled:opacity-40 hover:bg-slate-800 text-slate-300 text-xs px-4 py-2.5 rounded-xl border border-slate-800 font-bold transition flex items-center gap-2"
                >
                  <span>السؤال التالي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Exam Final Results & Weakness Breakdown */
          <div className="space-y-6">
            {(() => {
              const score = calculateScore();
              const weakTopics = getWeakTopics();

              return (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl text-center">
                  <div className="w-16 h-16 bg-sky-500/10 text-sky-400 rounded-2xl flex items-center justify-center mx-auto border border-sky-500/20">
                    <Trophy className="w-8 h-8" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-black text-white mb-1">تقرير نتائج الامتحان التجريبي</h2>
                    <p className="text-xs text-slate-400">تحليل الأداء وشبكة الموضوعات التي تحتاج لمراجعة مكثفة</p>
                  </div>

                  <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 max-w-sm mx-auto space-y-2">
                    <span className="text-xs text-slate-400 block font-bold">الدرجة النهائية</span>
                    <span className="text-5xl font-black text-rose-400 block">{score.percentage}%</span>
                    <span className="text-xs text-slate-300 block">أجبت صح بـ {score.correct} من إجمالي {score.total} أسئلة</span>
                  </div>

                  {/* Weak Topics Analysis Box */}
                  {weakTopics.length > 0 && (
                    <div className="bg-rose-950/20 border border-rose-500/30 p-6 rounded-2xl text-right space-y-3">
                      <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                        <AlertCircle className="w-4 h-4" />
                        <span>تحليل الموضوعات ذات الأداء المتردي (Weak Topics Breakdown)</span>
                      </div>
                      <div className="space-y-2">
                        {weakTopics.map(([tName, count], idx) => (
                          <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                            <span className="text-slate-200 font-bold">{tName}</span>
                            <span className="text-rose-400 font-bold">عدد الأخطاء: {count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-center gap-4 pt-4">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setExamStarted(false);
                        setUserAnswers({});
                        setTimeLeft(1800);
                      }}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-6 py-3 rounded-xl font-bold transition flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>إعادة تقديم الامتحان</span>
                    </button>

                    <Link
                      href="/quizzes/generate"
                      className="bg-sky-600 hover:bg-sky-500 text-white text-xs px-6 py-3 rounded-xl font-bold transition flex items-center gap-2"
                    >
                      <Brain className="w-4 h-4" />
                      <span>إنشاء كويز موجه للموضوعات الضعيفة</span>
                    </Link>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Submit Confirmation Modal */}
        {confirmModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 dir-rtl">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-4 text-center shadow-2xl">
              <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">هل أنت أكتيد من تسليم الورقة الامتحانية؟</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                سيتم احتساب الدرجة النهائية بناءً على الأجابات المسجلة حالياً وتوليد التقرير التحليلي.
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setConfirmModal(false);
                    setIsSubmitted(true);
                  }}
                  className="flex-1 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition"
                >
                  نعم، سلم الكراسة
                </button>
                <button
                  onClick={() => setConfirmModal(false)}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition"
                >
                  إلغاء والعودة
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
