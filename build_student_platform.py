import os

def write_file(rel_path, content):
    full_path = os.path.join('/working_dir/c_2dc39e76906556b1/unimind', rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content.strip())
    print(f"Wrote {rel_path}")

# 1. Student Top Navigation / Layout Header & Footer
write_file('src/components/student/Navbar.tsx', '''
'use client';

import React from 'react';
import Link from 'next/link';

export function StudentNavbar() {
  return (
    <nav className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 px-6 py-3 shadow-md" dir="rtl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-lg shadow-sky-600/30">
              U
            </div>
            <span className="font-bold text-xl tracking-tight text-white">UniMind</span>
          </Link>

          <div className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-300">
            <Link href="/dashboard" className="hover:text-sky-400 transition-colors">الرئيسية 🏠</Link>
            <Link href="/subjects" className="hover:text-sky-400 transition-colors">موادي 📚</Link>
            <Link href="/study-room" className="hover:text-sky-400 transition-colors font-bold text-sky-400">AI Study Room 🧠</Link>
            <Link href="/notebook" className="hover:text-sky-400 transition-colors">NotebookLM 📓</Link>
            <Link href="/quizzes/generate" className="hover:text-sky-400 transition-colors">مولد الكويزات 🧪</Link>
            <Link href="/community" className="hover:text-sky-400 transition-colors">المجتمع والأسئلة 💬</Link>
            <Link href="/leaderboard" className="hover:text-sky-400 transition-colors">الترتيب 🏆</Link>
            <Link href="/chat" className="hover:text-sky-400 transition-colors">الدردشة 🗨️</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full text-xs font-bold">
            🔥 7 أيام Streak
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-full text-xs font-bold">
            ⭐ 2,450 XP
          </div>

          <Link href="/profile" className="w-9 h-9 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-sm shadow-md">
            أ
          </Link>
        </div>
      </div>
    </nav>
  );
}
''')

# 2. Student Footer with Required Developer Attribution
write_file('src/components/student/StudentFooter.tsx', '''
'use client';

import React from 'react';

export function StudentFooter() {
  return (
    <footer className="mt-16 bg-slate-900 border-t border-slate-800 py-8 text-center text-slate-400 text-sm" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 space-y-3">
        {/* Ad Placement Container */}
        <div className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl max-w-2xl mx-auto text-xs text-slate-500">
          📢 مساحة إعلانية تعليمية غير مزعجة (Sponsors / Internships / Recruitment)
        </div>

        <p className="font-bold text-sky-400 text-base">
          تم تطوير الموقع بواسطة أخوكم أحمد حسن سالم ♥️😍 01029492347
        </p>

        <p className="text-xs text-slate-500">
          © 2026 UniMind Social Learning Platform — جميع الحقوق محفوظة لجميع طلاب الجامعات المصرية
        </p>
      </div>
    </footer>
  );
}
''')

# 3. Student Main Layout
write_file('src/app/(student)/layout.tsx', '''
import React from 'react';
import { StudentNavbar } from '@/components/student/Navbar';
import { StudentFooter } from '@/components/student/StudentFooter';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased" dir="rtl">
      <StudentNavbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {children}
      </main>
      <StudentFooter />
    </div>
  );
}
''')

# 4. Student Dashboard Page (/dashboard)
write_file('src/app/(student)/dashboard/page.tsx', '''
'use client';

import React from 'react';
import Link from 'next/link';

export default function StudentDashboard() {
  return (
    <div className="space-y-8" dir="rtl">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-indigo-950 p-6 md:p-8 rounded-3xl border border-sky-800/50 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="px-3 py-1 bg-sky-500/20 text-sky-300 text-xs font-bold rounded-full border border-sky-500/30">
            جامعة المنصورة • حاسبات ومعلومات • Level 2
          </span>
          <h1 className="text-3xl font-black text-white mt-2">صباح الخير يا أحمد 👋</h1>
          <p className="text-slate-300 text-sm mt-1">جاهز لمواصلة المذاكرة اليوم؟ لديك 3 محاضرات جديدة لم تراجعها.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/study-room" className="px-5 py-3 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-2xl text-sm shadow-lg shadow-sky-600/30 transition-all">
            دخول الـ AI Study Room 🧠
          </Link>
          <Link href="/quizzes/generate" className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-2xl text-sm border border-slate-700">
            عمل كويز جديد 🧪
          </Link>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">📊 تقدمك الدراسي الإجمالي</span>
          <h3 className="text-3xl font-black text-sky-400">68%</h3>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-sky-500 h-full w-[68%] rounded-full"></div>
          </div>
          <p className="text-xs text-slate-500">4 مواد مسجلة هذا الترم</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">🔥 حماس المذاكرة (Streak)</span>
          <h3 className="text-3xl font-black text-amber-400">7 أيام</h3>
          <p className="text-xs text-slate-400">واصل المذاكرة يومياً لحفظ الـ Streak!</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">🧪 الكويزات المتاحة</span>
          <h3 className="text-3xl font-black text-emerald-400">2 Quiz</h3>
          <p className="text-xs text-slate-400">في Data Structures & AI</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-medium">📁 ملفات الدفعة الجديدة</span>
          <h3 className="text-3xl font-black text-purple-400">5 ملفات</h3>
          <p className="text-xs text-slate-400">مرفوعة من زملائك حديثاً</p>
        </div>
      </div>

      {/* Main Grid: Subjects & Realtime Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 cols: Enrolled Subjects */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">📚 موادك الدراسية (Term 1)</h2>
            <Link href="/subjects" className="text-xs text-sky-400 font-bold hover:underline">عرض كل المواد</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'Data Structures & Algorithms', code: 'CS201', doc: 'د. أحمد سالم', progress: 75, color: 'from-blue-600 to-sky-600' },
              { name: 'Artificial Intelligence', code: 'AI301', doc: 'د. محمود حسن', progress: 60, color: 'from-purple-600 to-indigo-600' },
              { name: 'Calculus & Linear Algebra', code: 'MATH101', doc: 'د. سارة خليل', progress: 82, color: 'from-emerald-600 to-teal-600' },
              { name: 'Object Oriented Programming', code: 'CS202', doc: 'د. خالد عصام', progress: 55, color: 'from-amber-600 to-orange-600' }
            ].map((s) => (
              <div key={s.code} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 hover:border-sky-500/50 transition-all space-y-3">
                <div className={`w-full h-2 rounded-full bg-gradient-to-r ${s.color}`}></div>
                <div>
                  <span className="text-xs font-mono font-bold text-sky-400">{s.code}</span>
                  <h3 className="font-bold text-lg text-white mt-0.5">{s.name}</h3>
                  <p className="text-xs text-slate-400">{s.doc}</p>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span>الإنجاز: {s.progress}%</span>
                  <Link href={`/subjects/${s.code.toLowerCase()}`} className="font-bold text-sky-400 hover:underline">دخول المادة ←</Link>
                </div>
              </div>
            ))}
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
        </div>

        {/* Right 1 col: Live Class Activity */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              🔥 نشاط الدفعة Live
            </h2>
            <span className="text-xs text-slate-500">Real-Time</span>
          </div>

          <div className="space-y-4 text-xs">
            {[
              { user: 'أحمد حسن', action: 'رفع ملف ملخص Data Structure', time: 'منذ دقيقة' },
              { user: 'محمد علي', action: 'بدأ Quiz في الذكاء الاصطناعي', time: 'منذ 5 دقائق' },
              { user: 'سارة خليل', action: 'أجابت على سؤال في Calculus', time: 'منذ 12 دقيقة' },
              { user: 'محمود السيد', action: 'نشر ملخص Lecture 3', time: 'منذ 20 دقيقة' }
            ].map((act, i) => (
              <div key={i} className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 space-y-1">
                <div className="flex justify-between font-bold text-slate-200">
                  <span>{act.user}</span>
                  <span className="text-slate-500 font-normal">{act.time}</span>
                </div>
                <p className="text-slate-400">{act.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
''')

# 5. AI Study Room (/study-room)
write_file('src/app/(student)/study-room/page.tsx', '''
'use client';

import React, { useState } from 'react';

export default function AIStudyRoom() {
  const [messages, setMessages] = useState<any[]>([
    { sender: 'ai', text: 'أهلاً بك في AI Study Room 🧠! ارفع ملف المحاضرة (PDF / Word / صورة) وسأشرحه لك كأنني مدرسك الشخصي.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (preset?: string) => {
    const textToSend = preset || input;
    if (!textToSend) return;

    const newMsgs = [...messages, { sender: 'user', text: textToSend }];
    setMessages(newMsgs);
    setInput('');

    setTimeout(() => {
      setMessages([...newMsgs, {
        sender: 'ai',
        text: `بناءً على ملف المحاضرة: الـ Linked List هي هيكل بيانات يتكون من نودز (Nodes) متصلة بواسطة مؤشرات (Pointers). الفرق الرئيسي بينها وبين Array أن الحجم في Linked List ديناميكي وتوزيع الذاكرة غير متجاور.`
      }]);
    }, 1000);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">🧠 غرفة المذاكرة بالذكاء الاصطناعي (AI Study Room)</h1>
          <p className="text-sm text-slate-400">اقرأ المحاضرات، واطلب الشرح، التلخيص، والتعلم التفاعلي بالصوت والنص</p>
        </div>
        <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow-lg">
          🎙️ تفعيل الشرح الصوتي التفاعلي
        </button>
      </div>

      {/* Preset Action Buttons */}
      <div className="flex flex-wrap gap-2">
        {[
          'اشرحلي المحاضرة كأني مبتدئ 🎓',
          'اشرحلي الجزء ده بالتفصيل 📖',
          'اديني مثال عملي 💻',
          'اختبرني في اللي شرحته 🧪',
          'أهم نقطة للامتحان 📌',
          'عمل ملخص في صفحة واحدة 📝'
        ].map((btn) => (
          <button
            key={btn}
            onClick={() => handleSend(btn)}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-sky-400 rounded-xl transition-all"
          >
            {btn}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Left Column: Uploaded Document Reader */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between">
          <div className="border-2 border-dashed border-slate-700 rounded-xl p-6 text-center space-y-2">
            <span className="text-3xl">📄</span>
            <p className="font-bold text-sm text-slate-200">اسحب وافلت ملف المحاضرة هنا</p>
            <p className="text-xs text-slate-500">PDF, PowerPoint, Word, أو صورة</p>
            <button className="px-4 py-1.5 bg-sky-600 text-white rounded-lg text-xs font-bold mt-2">اختيار ملف</button>
          </div>

          <div className="mt-4 p-3 bg-slate-800/50 rounded-xl text-xs space-y-1">
            <p className="font-bold text-sky-400">الملف الحالي:</p>
            <p className="text-slate-300">Lecture_3_Data_Structures.pdf (2.4 MB)</p>
          </div>
        </div>

        {/* Right 2 Columns: AI Conversation Chat */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col h-full">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center text-xs">
            <span className="font-bold text-slate-200">المدرس الشخصي (Powered by Gemini AI)</span>
            <span className="text-emerald-400 font-bold">🟢 متصل ومستعد للأسئلة</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-xl p-4 rounded-2xl text-sm leading-relaxed ${
                  m.sender === 'user' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-200 border border-slate-700'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="اسأل AI أي سؤال حول المحاضرة..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button onClick={() => handleSend()} className="px-5 py-2.5 bg-sky-600 text-white font-bold rounded-xl text-sm">
              إرسال 🚀
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
''')

# 6. AI Quiz Generator (/quizzes/generate)
write_file('src/app/(student)/quizzes/generate/page.tsx', '''
'use client';

import React, { useState } from 'react';

export default function AIQuizGenerator() {
  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState('Medium');
  const [type, setType] = useState('MCQ');
  const [generated, setGenerated] = useState(false);

  return (
    <div className="max-w-3xl mx-auto space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">🧪 مولد الاختبارات الذكي (AI Quiz Generator)</h1>
        <p className="text-sm text-slate-400">ولد اختبارات مخصصة فورية من محاضراتك وملفاتك لمراجعة مستواك</p>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">عدد الأسئلة</label>
          <div className="flex gap-3">
            {[5, 10, 20, 50].map((n) => (
              <button
                key={n}
                onClick={() => setNumQuestions(n)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                  numQuestions === n ? 'bg-sky-600 text-white border-sky-500' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {n} أسئلة
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">مستوى الصعوبة</label>
          <div className="flex gap-3">
            {['Easy', 'Medium', 'Hard'].map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                  difficulty === d ? 'bg-sky-600 text-white border-sky-500' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {d === 'Easy' ? 'سهل 🟢' : d === 'Medium' ? 'متوسط 🟡' : 'صعب 🔴'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">نوع الأسئلة</label>
          <div className="flex gap-3">
            {['MCQ', 'True / False', 'Short Answer', 'Mixed'].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                  type === t ? 'bg-sky-600 text-white border-sky-500' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setGenerated(true)}
          className="w-full py-3 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl shadow-lg shadow-sky-600/30"
        >
          توليد كويز الـ AI الآن 🚀
        </button>
      </div>

      {generated && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-lg text-white">السؤال 1 من {numQuestions}: ما هي الخاصية الأساسية للـ Linked List؟</h3>
          <div className="space-y-2 text-sm">
            {['حجم ثابت بالذاكرة', 'توزيع غير متجاور بالذاكرة وتوسيع ديناميكي', 'الوصول للعناصر بستخدام الـ Index مباشرة', 'لا يمكن حذف العناصر'].map((opt, idx) => (
              <label key={idx} className="flex items-center gap-3 p-3 bg-slate-800 hover:bg-slate-700 rounded-xl cursor-pointer">
                <input type="radio" name="q1" className="accent-sky-500" />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
''')

# 7. NotebookLM Study Notebook (/notebook)
write_file('src/app/(student)/notebook/page.tsx', '''
'use client';

import React from 'react';

export default function StudyNotebook() {
  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">📓 دفتر المذاكرة الموحد (My Study Notebook)</h1>
        <p className="text-sm text-slate-400">جمع المحاضرات، المستندات، والملاحظات في دفتر واحد للبحث والمقارنة بالذكاء الاصطناعي</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Sources */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-base text-white">📁 مصادرك المسجلة</h3>
          <div className="space-y-2 text-xs">
            {['Lecture 1 - Introduction.pdf', 'Lecture 2 - Arrays & Memory.pdf', 'Lecture 3 - Linked Lists.pdf'].map((s) => (
              <div key={s} className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 flex justify-between items-center">
                <span>📄 {s}</span>
                <input type="checkbox" defaultChecked className="accent-sky-500" />
              </div>
            ))}
          </div>
          <button className="w-full py-2 bg-slate-800 text-sky-400 rounded-xl text-xs font-bold border border-slate-700">
            إضافة مصدر جديد ➕
          </button>
        </div>

        {/* Right 2 columns: Multi-source Synthesis */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-base text-white">🧠 اسأل مصادرك (Ask Your Sources)</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              قارن بين المحاضرة 1 والمحاضرة 2 🔄
            </button>
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              استخرج أهم المصطلحات والمفاهيم 📌
            </button>
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              اعمل خريطة ذهنية للموضوع 🗺️
            </button>
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-right">
              ملخص شامل لكل المصادر 📝
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
''')

# 8. Peer Q&A & Community (/community)
write_file('src/app/(student)/community/page.tsx', '''
'use client';

import React from 'react';

export default function StudentCommunity() {
  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">💬 مجتمع الطلاب والأسئلة (Peer Q&A)</h1>
          <p className="text-sm text-slate-400">اطرح أسئلتك، ساعد زملاءك، احصل على الإجابة المقبولة 🏆 واكسب نقاط XP</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white font-bold text-sm rounded-xl shadow-md">
          طرح سؤال جديد ❓
        </button>
      </div>

      <div className="space-y-4">
        {[
          { title: 'مش فاهم الفرق بين Singly و Doubly Linked List في Calculus / DS؟', author: 'أحمد حسن', subject: 'Data Structures', answers: 4, accepted: true, xp: '+50 XP' },
          { title: 'إيه أفضل طريقة لحل أصل المسألة الأولى في امتحان الميدترم؟', author: 'محمد علي', subject: 'Mathematics', answers: 2, accepted: false, xp: '+30 XP' }
        ].map((q, idx) => (
          <div key={idx} className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-sky-400">{q.subject}</span>
              <span className="text-xs font-bold text-amber-400">{q.xp}</span>
            </div>
            <h3 className="font-bold text-base text-white">{q.title}</h3>
            <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span>بواسطة: {q.author}</span>
              <span>💬 {q.answers} إجابات {q.accepted && '• 🏆 تم اختيار الإجابة المقبولة'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
''')

# 9. Leaderboard (/leaderboard)
write_file('src/app/(student)/leaderboard/page.tsx', '''
'use client';

import React from 'react';

export default function LeaderboardPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6" dir="rtl">
      <div className="text-center">
        <h1 className="text-3xl font-black text-white">🏆 ترتيب الطلاب (Leaderboard)</h1>
        <p className="text-sm text-slate-400 mt-1">تنافس مع زملائك بالدفعة واجمع نقاط الـ XP من حل الكويزات والمساعدة</p>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-800/50 text-slate-400">
            <tr>
              <th className="p-4">الترتيب</th>
              <th className="p-4">اسم الطالب</th>
              <th className="p-4">النقاط (XP)</th>
              <th className="p-4">الـ Streak</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {[
              { rank: '🥇 1', name: 'أحمد حسن سالم', xp: '2,450 XP', streak: '7 أيام 🔥' },
              { rank: '🥈 2', name: 'محمد علي السيد', xp: '2,210 XP', streak: '5 أيام 🔥' },
              { rank: '🥉 3', name: 'سارة محمود خليل', xp: '1,980 XP', streak: '12 يوم 🔥' }
            ].map((u) => (
              <tr key={u.name} className="hover:bg-slate-800/40">
                <td className="p-4 font-black text-base text-amber-400">{u.rank}</td>
                <td className="p-4 font-bold text-white">{u.name}</td>
                <td className="p-4 font-bold text-purple-400">{u.xp}</td>
                <td className="p-4 font-bold text-amber-400">{u.streak}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
''')

# 10. Real-time Student Chat (/chat)
write_file('src/app/(student)/chat/page.tsx', '''
'use client';

import React from 'react';

export default function StudentChatPage() {
  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">🗨️ المحادثات والدردشة الدفعية (Student Chat)</h1>
        <p className="text-sm text-slate-400">دردشة مباشرة Real-Time بين الطلاب والمجموعات الدراسية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px]">
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
          <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2">المحادثات والمجموعات</h3>
          {[
            { name: 'جروب الدفعة — حاسبات Level 2', msg: 'أحمد: بكرة المحاضرة الساعة 9', active: true },
            { name: 'جروب مادة Data Structures', msg: 'محمد: ملخص اللينكد ليست جاهز', active: false }
          ].map((c, i) => (
            <div key={i} className={`p-3 rounded-xl cursor-pointer ${c.active ? 'bg-sky-600 text-white' : 'bg-slate-800/60 text-slate-300'}`}>
              <p className="font-bold text-xs">{c.name}</p>
              <p className="text-[11px] opacity-80 mt-0.5">{c.msg}</p>
            </div>
          ))}
        </div>

        <div className="md:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col h-full">
          <div className="p-4 border-b border-slate-800 font-bold text-sm text-white">
            جروب الدفعة — حاسبات ومعلومات Level 2 👥
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            <div className="bg-slate-800 p-3 rounded-xl max-w-sm">
              <span className="font-bold text-sky-400 block mb-1">أحمد حسن</span>
              <p className="text-slate-200">يا شباب بكرة المحاضرة متأخرة ساعة في المدرج المركزي.</p>
            </div>
          </div>
          <div className="p-3 border-t border-slate-800 flex gap-2">
            <input type="text" placeholder="اكتب رسالتك..." className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white" />
            <button className="px-4 py-2 bg-sky-600 text-white font-bold rounded-xl text-xs">إرسال 🚀</button>
          </div>
        </div>
      </div>
    </div>
  );
}
''')

# 11. Profile (/profile)
write_file('src/app/(student)/profile/page.tsx', '''
'use client';

import React from 'react';

export default function StudentProfile() {
  return (
    <div className="max-w-2xl mx-auto space-y-6" dir="rtl">
      <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 text-center space-y-3">
        <div className="w-20 h-20 bg-sky-600 rounded-full mx-auto flex items-center justify-center font-black text-3xl text-white shadow-xl shadow-sky-600/30">
          أ
        </div>
        <h1 className="text-2xl font-bold text-white">أحمد حسن سالم</h1>
        <p className="text-xs text-sky-400 font-bold">جامعة المنصورة • كلية الحاسبات والمعلومات • Level 2</p>
        <div className="flex justify-center gap-4 text-xs font-bold pt-2">
          <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/30">⭐ 2,450 XP</span>
          <span className="px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/30">🔥 7 أيام Streak</span>
        </div>
      </div>
    </div>
  );
}
''')

print("Student platform views generated successfully.")
