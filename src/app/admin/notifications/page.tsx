'use client';
import React, { useState } from 'react';
export default function NotificationsPage() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">الإشعارات الموجهة (Push Notifications) 🔔</h1>
      <form onSubmit={(e) => { e.preventDefault(); alert('تم إرسال الإشعار لجميع الطلاب بنجاح! 🎉'); setTitle(''); setMessage(''); }} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-4">
        <div>
          <label className="block text-xs font-bold mb-1">عنوان الإشعار</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثال: تنبيه بخصوص الجدول الدراسي الجديد" className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">نص الرسالة</label>
          <textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="اكتب التفاصيل هنا..." className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs" />
        </div>
        <button type="submit" className="px-6 py-2.5 bg-sky-600 text-white font-bold text-xs rounded-xl shadow">إرسال الإشعار الآن 🚀</button>
      </form>
    </div>
  );
}
