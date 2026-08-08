'use client';

import React, { useState, useEffect } from 'react';

export default function UniversitiesManagementPage() {
  const [activeTab, setActiveTab] = useState<'universities' | 'faculties' | 'departments' | 'levels' | 'semesters' | 'subjects'>('universities');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [codeStr, setCodeStr] = useState('');

  const fetchItems = () => {
    setLoading(true);
    let endpoint = '/api/admin/universities';
    if (activeTab === 'faculties') endpoint = '/api/admin/faculties';
    if (activeTab === 'levels') endpoint = '/api/admin/levels';
    if (activeTab === 'subjects') endpoint = '/api/admin/subjects';

    fetch(endpoint)
      .then((r) => r.json())
      .then((d) => {
        setItems(d.universities || d.faculties || d.levels || d.subjects || d.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    let endpoint = '/api/admin/universities';
    if (activeTab === 'faculties') endpoint = '/api/admin/faculties';
    if (activeTab === 'levels') endpoint = '/api/admin/levels';
    if (activeTab === 'subjects') endpoint = '/api/admin/subjects';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, code: codeStr })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'فشل الحفظ');
      alert('تمت الإضافة بنجاح!');
      setShowAddModal(false);
      setName('');
      setDescription('');
      setCodeStr('');
      fetchItems();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Title & Navigation Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">الهيكل الأكاديمي الشامل (Universities & Academic Hierarchy) 🏛️</h1>
          <p className="text-xs text-slate-500">إدارة الجامعات، الكليات، الأقسام، المستويات، الفصول الدراسية، والمواد التعليمية</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2"
        >
          <span>➕</span> إضافة جديد
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-2 overflow-x-auto">
        {[
          { id: 'universities', label: 'الجامعات (Universities)', icon: '🏛️' },
          { id: 'faculties', label: 'الكليات (Faculties)', icon: '🏫' },
          { id: 'departments', label: 'الأقسام (Departments)', icon: '📐' },
          { id: 'levels', label: 'المستويات (Levels)', icon: '📈' },
          { id: 'semesters', label: 'الفصول (Semesters)', icon: '🗓️' },
          { id: 'subjects', label: 'المواد (Subjects)', icon: '📚' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Dynamic Content Grid/Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            قائمة {activeTab === 'universities' ? 'الجامعات' : activeTab === 'faculties' ? 'الكليات' : activeTab === 'departments' ? 'الأقسام' : activeTab === 'levels' ? 'المستويات' : activeTab === 'semesters' ? 'الفصول' : 'المواد'}
          </h2>
          <span className="text-xs text-slate-400 font-bold">إجمالي العناصر: {items.length}</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-400">جاري جلب البيانات الأكاديمية... ⏳</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-slate-400">لا توجد عناصر مسجلة حتى الآن في هذا القسم</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div key={item._id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{item.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">نشط</span>
                </div>
                {item.code && <p className="text-xs text-sky-600 font-semibold">رمز المادة: {item.code}</p>}
                {item.description && <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-600 flex justify-end gap-2">
                  <button className="px-2.5 py-1 bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs rounded-lg font-bold">تعديل ✏️</button>
                  <button className="px-2.5 py-1 bg-red-100 text-red-700 text-xs rounded-lg font-bold">حذف 🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full border border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">إضافة عنصر جديد ({activeTab})</h3>
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">الاسم</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: جامعة المنصورة / كلية الحاسبات"
                  className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs"
                />
              </div>

              {activeTab === 'subjects' && (
                <div>
                  <label className="block text-xs font-bold mb-1">كود المادة (Code)</label>
                  <input
                    type="text"
                    required
                    value={codeStr}
                    onChange={(e) => setCodeStr(e.target.value)}
                    placeholder="CS101"
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1">الوصف / التفاصيل</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-xs rounded-xl font-bold">إلغاء</button>
                <button type="submit" className="px-4 py-2 bg-sky-600 text-white text-xs rounded-xl font-bold">حفظ الإضافة 💾</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
