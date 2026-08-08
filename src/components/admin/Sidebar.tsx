'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface SidebarProps {
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ isOpenMobile = false, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();

  const categories = [
    {
      group: 'الرئيسية والمستخدمين',
      items: [
        { title: 'لوحة التحكم (Dashboard)', href: '/admin', icon: '📊' },
        { title: 'المستخدمين (Users)', href: '/admin/users', icon: '👥' },
        { title: 'المسؤولين والصلاحيات (Admins)', href: '/admin/admins', icon: '🔑' },
      ]
    },
    {
      group: 'الهيكل الأكاديمي',
      items: [
        { title: 'الجامعات (Universities)', href: '/admin/universities', icon: '🏛️' },
        { title: 'الكليات (Faculties)', href: '/admin/faculties', icon: '🏫' },
        { title: 'الأقسام (Departments)', href: '/admin/departments', icon: '📐' },
        { title: 'المستويات (Levels)', href: '/admin/levels', icon: '📈' },
        { title: 'الفصول (Semesters)', href: '/admin/semesters', icon: '🗓️' },
        { title: 'المواد (Subjects)', href: '/admin/subjects', icon: '📚' },
        { title: 'المحاضرات (Lectures)', href: '/admin/lectures', icon: '🎥' },
        { title: 'إدارة الملفات (Files)', href: '/admin/files', icon: '📁' },
      ]
    },
    {
      group: 'المجتمع والتفاعل',
      items: [
        { title: 'المجتمع والمنشورات (Community)', href: '/admin/community', icon: '💬' },
        { title: 'الرقابة والإشراف (Moderation)', href: '/admin/moderation', icon: '🛡️' },
        { title: 'الأسئلة الأكاديمية (Questions)', href: '/admin/questions', icon: '❓' },
        { title: 'الإجابات (Answers)', href: '/admin/answers', icon: '💡' },
        { title: 'الغرف والمحادثات (Chat)', href: '/admin/chat', icon: '🗨️' },
        { title: 'الاختبارات والكويزات (Quizzes)', href: '/admin/quizzes', icon: '🧪' },
        { title: 'الملاحظات والملخصات (Notes)', href: '/admin/notes', icon: '📝' },
      ]
    },
    {
      group: 'الذكاء الاصطناعي والإحصائيات',
      items: [
        { title: 'إعدادات AI Settings', href: '/admin/ai', icon: '🤖' },
        { title: 'البرومبتات والنظام (Prompts)', href: '/admin/ai/prompts', icon: '📜' },
        { title: 'استهلاك AI Usage', href: '/admin/ai/usage', icon: '⚡' },
        { title: 'مراقبة أخطاء AI (Errors)', href: '/admin/system/errors', icon: '🐛' },
        { title: 'التحليلات (Analytics)', href: '/admin/analytics', icon: '📈' },
      ]
    },
    {
      group: 'الإشعارات والتواصل',
      items: [
        { title: 'الإشعارات الموجهة (Notifications)', href: '/admin/notifications', icon: '🔔' },
        { title: 'التنويهات الإدارية (Announcements)', href: '/admin/announcements', icon: '📢' },
        { title: 'بلاغات المستخدمين (Reports)', href: '/admin/reports', icon: '🚨' },
      ]
    },
    {
      group: 'الأمان والنظام',
      items: [
        { title: 'مركز الأمان (Security)', href: '/admin/security', icon: '🔒' },
        { title: 'سجل العمليات (Audit Logs)', href: '/admin/audit-logs', icon: '📋' },
        { title: 'صحة النظام (System Health)', href: '/admin/system', icon: '🖥️' },
        { title: 'إعدادات الموقع (Settings)', href: '/admin/settings', icon: '⚙️' },
      ]
    }
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 border-l border-slate-800 shadow-2xl overflow-y-auto">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-sky-500/30">
            U
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-white">UniMind Admin</h1>
            <p className="text-xs text-sky-400 font-medium">لوحة التحكم الشاملة</p>
          </div>
        </div>
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            ✕
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 p-3 space-y-5">
        {categories.map((cat, idx) => (
          <div key={idx} className="space-y-1">
            <h2 className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
              {cat.group}
            </h2>
            {cat.items.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobile}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30 font-bold'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="truncate">{item.title}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer info */}
      <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500 text-center sticky bottom-0 bg-slate-900">
        إصدار النظام v3.0.0 RTL
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Permanent Sidebar */}
      <aside className="hidden md:block w-64 h-screen sticky top-0 flex-shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
