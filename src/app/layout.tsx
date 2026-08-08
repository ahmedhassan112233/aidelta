import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'UniMind - المنصة الذكية للطلاب الجامعيين',
  description: 'منصة تعليمة وتفاعلية شاملة للطلاب الجامعيين والدكاترة',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
