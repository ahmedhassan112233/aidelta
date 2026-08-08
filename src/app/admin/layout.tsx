'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/admin/Sidebar';
import { Header } from '@/components/admin/Header';
import { Footer } from '@/components/admin/UIComponents';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);

  useEffect(() => {
    if (pathname !== '/admin/login') {
      fetch('/api/admin/auth')
        .then((res) => res.json())
        .then((data) => {
          if (data.user) {
            setAdminUser(data.user);
          }
        })
        .catch(() => {});
    }
  }, [pathname]);

  // If login page, do not render admin sidebar or topbar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-screen flex font-sans antialiased" dir="rtl">
      <Sidebar
        isOpenMobile={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          user={adminUser}
          onToggleMobileMenu={() => setMobileOpen(!mobileOpen)}
        />
        <main className="p-4 md:p-6 flex-1 max-w-7xl w-full mx-auto space-y-6">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
