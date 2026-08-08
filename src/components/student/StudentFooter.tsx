import { Brain, Heart } from 'lucide-react';

export default function StudentFooter() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-8 text-center text-slate-500 text-sm mb-16 md:mb-0">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 text-white font-bold text-base">
          <Brain className="w-5 h-5 text-sky-400" />
          <span>UniMind Platform</span>
        </div>
        <div className="text-slate-400 text-xs md:text-sm flex flex-wrap justify-center items-center gap-2">
          <span>تم تطوير المنصة بواسطة أخوكم <strong>أحمد حسن سالم</strong> ♥️ 😍</span>
          <span className="text-sky-400 font-bold">01029492347</span>
          <a
            href="https://wa.me/201029492347"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 font-semibold underline"
          >
            (واتساب مباشر)
          </a>
        </div>
        <p className="text-xs text-slate-600">جميع الحقوق محفوظة © {new Date().getFullYear()} UniMind</p>
      </div>
    </footer>
  );
}
