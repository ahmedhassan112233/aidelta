import Link from 'next/link';
import { Home, BookOpen, Users, MessageSquare, User, Brain, Bell } from 'lucide-react';

export default function Navbar() {
  return (
    <>
      {/* Desktop Navigation Header */}
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-2 font-black text-xl text-sky-400">
              <Brain className="w-7 h-7 text-sky-400" />
              <span>UniMind</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/dashboard" className="hover:text-sky-400 transition flex items-center gap-1.5">
              <Home className="w-4 h-4" />
              <span>الرئيسية</span>
            </Link>
            <Link href="/study-room" className="hover:text-sky-400 transition flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>غرفة المذاكرة AI</span>
            </Link>
            <Link href="/community" className="hover:text-sky-400 transition flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <span>مجتمع الكلية</span>
            </Link>
            <Link href="/chat" className="hover:text-sky-400 transition flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" />
              <span>الدردشة</span>
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/notifications" className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sky-500 rounded-full animate-ping" />
            </Link>
            <Link href="/profile" className="flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-sky-400 transition">
              <div className="w-8 h-8 rounded-full bg-sky-600 flex items-center justify-center text-white font-bold">
                أ
              </div>
              <span className="hidden sm:inline">أحمد</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation (Responsive Mobile First) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 text-slate-400 z-50 px-2 py-2">
        <div className="flex justify-around items-center">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-xs hover:text-sky-400 transition focus:text-sky-400">
            <Home className="w-5 h-5" />
            <span>الرئيسية</span>
          </Link>
          <Link href="/study-room" className="flex flex-col items-center gap-1 text-xs hover:text-sky-400 transition focus:text-sky-400">
            <BookOpen className="w-5 h-5" />
            <span>المذاكرة</span>
          </Link>
          <Link href="/community" className="flex flex-col items-center gap-1 text-xs hover:text-sky-400 transition focus:text-sky-400">
            <Users className="w-5 h-5" />
            <span>المجتمع</span>
          </Link>
          <Link href="/chat" className="flex flex-col items-center gap-1 text-xs hover:text-sky-400 transition focus:text-sky-400">
            <MessageSquare className="w-5 h-5" />
            <span>الدردشة</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center gap-1 text-xs hover:text-sky-400 transition focus:text-sky-400">
            <User className="w-5 h-5" />
            <span>الملف</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
