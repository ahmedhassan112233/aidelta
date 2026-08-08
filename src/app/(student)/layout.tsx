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