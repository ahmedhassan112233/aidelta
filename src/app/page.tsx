import Link from 'next/link';
import { BookOpen, Users, Brain, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-sky-600 text-white p-2 rounded-xl shadow-md">
              <Brain className="w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold text-slate-900">UniMind</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-slate-700 hover:text-sky-600 font-semibold transition"
            >
              تسجيل الدخول
            </Link>
            <Link
              href="/register"
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition"
            >
              إنشاء حساب
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center flex-1 flex flex-col justify-center items-center">
        <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
          <Brain className="w-4 h-4" />
          <span>منصة الذكاء الاصطناعي الجامعية الأولى</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
          طريقك الذكي نحو <span className="text-sky-600">التميز الأكاديمي</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mb-10 leading-relaxed">
          UniMind تجمع بين الدراسة الذكية بالذكاء الاصطناعي، والتفاعل الاجتماعي بين الطلاب والدكاترة، وتنظيم الملخصات والاختبارات في مكان واحد.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/register"
            className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition"
          >
            ابدأ مجاناً الآن
          </Link>
          <Link
            href="/login"
            className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-lg px-8 py-4 rounded-2xl transition"
          >
            تسجيل الدخول
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 text-right w-full">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center mb-4">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900">مساعد ذكي للمذاكرة</h3>
            <p className="text-slate-600 text-sm">
              تحليل المحاضرات، إنشاء ملخصات تفاعلية، توليد أسئلة واختبارات بالذكاء الاصطناعي.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900">مجتمع جامعي متكامل</h3>
            <p className="text-slate-600 text-sm">
              تواصل مع زملائك في الكلية والجامعة، شارك المنشورات، واطرح الأسئلة الأكاديمية.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900">مكتبة وملفات شاملة</h3>
            <p className="text-slate-600 text-sm">
              تنظيم وتخزين الكتب والسلايدات والملخصات الخاصة بالمواد الدراسية بكل سهولة.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-slate-500 text-sm">
        <p>© 2026 UniMind. جميع الحقوق محفوظة.</p>
      </footer>
    </main>
  );
}
