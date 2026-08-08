'use client';

import React, { useState, useEffect } from 'react';

export default function ContentModerationPage() {
  const [contentType, setContentType] = useState<'posts' | 'comments' | 'questions' | 'files'>('posts');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchContent = () => {
    setLoading(true);
    fetch(`/api/admin/moderation?type=${contentType}`)
      .then((r) => r.json())
      .then((d) => {
        setItems(d.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchContent();
  }, [contentType]);

  const handleAction = async (itemId: string, action: 'approve' | 'hide' | 'delete' | 'warn') => {
    try {
      const res = await fetch('/api/admin/moderation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: contentType, itemId, action })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      alert('تم تنفيذ الإجراء بنجاح');
      fetchContent();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الرقابة والمحتوى (Content Moderation) 🛡️</h1>
          <p className="text-xs text-slate-500">مراجعة المنشورات، التعليقات، الأسئلة، والملخصات المرفوعة لاتخاذ إجراءات الموافقة، الإخفاء، أو الحذف</p>
        </div>
        <button onClick={fetchContent} className="px-4 py-2 bg-sky-600 text-white text-xs font-bold rounded-xl shadow">
          تحديث المحتوى 🔄
        </button>
      </div>

      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        {[
          { id: 'posts', label: 'المنشورات (Posts)', icon: '💬' },
          { id: 'comments', label: 'التعليقات (Comments)', icon: '🗨️' },
          { id: 'questions', label: 'الأسئلة (Questions)', icon: '❓' },
          { id: 'files', label: 'الملفات (Files)', icon: '📁' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setContentType(t.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              contentType === t.id
                ? 'bg-sky-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm space-y-4">
        {loading ? (
          <p className="text-center text-slate-400 p-8">جاري تحميل المحتوى للمراجعة... ⏳</p>
        ) : items.length === 0 ? (
          <p className="text-center text-slate-400 p-8">لا يوجد محتوى يتطلب الإشراف حالياً 🎉</p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item._id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                      {item.authorId?.name || item.ownerId?.name || 'مستخدم'}
                    </span>
                    <span className="text-[10px] text-slate-400">• {new Date(item.createdAt).toLocaleString('ar-EG')}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                    {item.content || item.title || item.fileUrl}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button onClick={() => handleAction(item._id, 'approve')} className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-xl">موافقة ✅</button>
                  <button onClick={() => handleAction(item._id, 'hide')} className="px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-xl">إخفاء 👁️‍🗨️</button>
                  <button onClick={() => handleAction(item._id, 'warn')} className="px-3 py-1.5 bg-purple-600 text-white text-xs font-bold rounded-xl">إنذار ⚠️</button>
                  <button onClick={() => handleAction(item._id, 'delete')} className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-xl">حذف 🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
