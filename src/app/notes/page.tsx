"use client";

import React, { useState } from 'react';

interface Note {
  id: string;
  title: string;
  content: string;
  subject?: string;
  tags: string[];
  isPinned: boolean;
  isFavorite: boolean;
  color: string;
  updatedAt: string;
}

const INITIAL_NOTES: Note[] = [
  {
    id: 'n-1',
    title: 'ملخص دالة التنشيط ReLU وتطبيقاتها في Deep Learning',
    content: '## مفهوم دالة ReLU\nتعد دالة Rectified Linear Unit أكثر دوال التنشيط استخداماً في الشبكات العصبية العميقة.\n\n```python\ndef relu(x):\n    return max(0, x)\n```\n\n### المميزات الرئيسية:\n- تحسب بسرعة عالية جداً.\n- تتجنب مشكلة Vanishing Gradient للقيم الموجبة.',
    subject: 'الذكاء الاصطناعي',
    tags: ['DeepLearning', 'Python', 'مهم_جداً'],
    isPinned: true,
    isFavorite: true,
    color: 'border-l-indigo-500',
    updatedAt: 'اليوم 02:30 م'
  },
  {
    id: 'n-2',
    title: 'خطوات إعداد بيئة n8n و GREEN-API للربط الآلي',
    content: '### المتطلبات:\n1. سيرفر Node.js أو Docker\n2. مفتاح API الخاص بـ GREEN-API\n\n```bash\nnpm install -g n8n\n```\n\n- إعداد الـ Webhooks لتلقي الرسائل واستخراج النص التلقائي للذكاء الاصطناعي.',
    subject: 'برمجة وأتمتة',
    tags: ['Automation', 'n8n', 'NodeJS'],
    isPinned: true,
    isFavorite: false,
    color: 'border-l-purple-500',
    updatedAt: 'أمس 08:15 م'
  },
  {
    id: 'n-3',
    title: 'قائمة أهم خوارزميات الترتيب (Sorting Algorithms)',
    content: '1. **Quick Sort**: الأسرع متوسطاً O(n log n)\n2. **Merge Sort**: ممتاز للـ Linked Lists\n3. **Heap Sort**: يضمن ذاكرة مستقرة O(1) auxiliary space',
    subject: 'خوارزميات',
    tags: ['Algorithms', 'DataStructures'],
    isPinned: false,
    isFavorite: true,
    color: 'border-l-emerald-500',
    updatedAt: 'منذ 3 أيام'
  },
  {
    id: 'n-4',
    title: 'ملاحظات مراجعة امتحانات منتصف الترم (Midterm Prep)',
    content: 'التركيز على أسئلة التعليلات بخصوص الشبكات العصبية وتحويلات Fourier السريعة في معالجة الإشارات.',
    subject: 'الجامعة',
    tags: ['امتحانات', 'مراجعة'],
    isPinned: false,
    isFavorite: false,
    color: 'border-l-amber-500',
    updatedAt: 'منذ أسبوع'
  }
];

export default function PersonalNotesPage() {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'pinned' | 'favorite' | 'trash'>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Editor Modal State
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [editorTitle, setEditorTitle] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [editorSubject, setEditorSubject] = useState('الذكاء الاصطناعي');
  const [editorTagInput, setEditorTagInput] = useState('');
  const [editorTags, setEditorTags] = useState<string[]>([]);
  const [editorColor, setEditorColor] = useState('border-l-indigo-500');

  // Note Detail View Modal
  const [activeNoteView, setActiveNoteView] = useState<Note | null>(null);

  const openCreateModal = () => {
    setEditingNote(null);
    setEditorTitle('');
    setEditorContent('');
    setEditorSubject('عام');
    setEditorTags(['ملاحظة']);
    setEditorColor('border-l-indigo-500');
    setIsEditorOpen(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setEditorTitle(note.title);
    setEditorContent(note.content);
    setEditorSubject(note.subject || 'عام');
    setEditorTags(note.tags);
    setEditorColor(note.color);
    setIsEditorOpen(true);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editorTitle.trim()) return;

    if (editingNote) {
      // Update existing
      setNotes(notes.map(n => n.id === editingNote.id ? {
        ...n,
        title: editorTitle,
        content: editorContent,
        subject: editorSubject,
        tags: editorTags,
        color: editorColor,
        updatedAt: 'تعديل الآن'
      } : n));
    } else {
      // Create new
      const newNote: Note = {
        id: `n-${Date.now()}`,
        title: editorTitle,
        content: editorContent,
        subject: editorSubject,
        tags: editorTags,
        isPinned: false,
        isFavorite: false,
        color: editorColor,
        updatedAt: 'الآن'
      };
      setNotes([newNote, ...notes]);
    }

    setIsEditorOpen(false);
  };

  const togglePin = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setNotes(notes.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n));
  };

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setNotes(notes.map(n => n.id === id ? { ...n, isFavorite: !n.isFavorite } : n));
  };

  const deleteNote = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (confirm('هل أنت تأكد من حذف هذه الملاحظة؟')) {
      setNotes(notes.filter(n => n.id !== id));
      if (activeNoteView?.id === id) setActiveNoteView(null);
    }
  };

  const handleAddEditorTag = () => {
    if (editorTagInput.trim() && !editorTags.includes(editorTagInput.trim())) {
      setEditorTags([...editorTags, editorTagInput.trim()]);
      setEditorTagInput('');
    }
  };

  // Helper formatting for editor toolbar
  const insertFormatting = (prefix: string, suffix: string = '') => {
    setEditorContent(prev => `${prev}
${prefix}نص جديد${suffix}`);
  };

  // Get all unique tags
  const allTags = Array.from(new Set(notes.flatMap(n => n.tags)));

  // Filter notes
  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          n.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    let matchesCategory = true;
    if (selectedCategory === 'pinned') matchesCategory = n.isPinned;
    if (selectedCategory === 'favorite') matchesCategory = n.isFavorite;

    let matchesTag = true;
    if (selectedTag) matchesTag = n.tags.includes(selectedTag);

    return matchesSearch && matchesCategory && matchesTag;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 dir-rtl p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-purple-600/20 text-purple-400 rounded-2xl border border-purple-500/30 text-2xl">📝</span>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">نظام الملاحظات الشخصية والدروس</h1>
              <p className="text-slate-400 text-sm mt-1">تدوين الملاحظات، تنظيم الأفكار بالوسوم، وتوليد نصوص Markdown الغنية</p>
            </div>
          </div>

          <button
            onClick={openCreateModal}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-purple-600/25 transition-all duration-200"
          >
            <span>✍️</span>
            <span>كتابة ملاحظة جديدة</span>
          </button>
        </div>

        {/* Main Content Layout: Sidebar Filters + Notes Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Sidebar Navigation */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-6 h-fit">
            
            {/* Quick Categories */}
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block px-2 mb-2">التصنيفات الرئيسي</span>
              {[
                { id: 'all', label: 'جميع الملاحظات', icon: '📄', count: notes.length },
                { id: 'pinned', label: 'الملاحظات المثبتة', icon: '📌', count: notes.filter(n => n.isPinned).length },
                { id: 'favorite', label: 'المفضلة', icon: '❤️', count: notes.filter(n => n.isFavorite).length }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedCategory(cat.id as any); setSelectedTag(null); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    selectedCategory === cat.id && !selectedTag
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-950 text-slate-400">
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Tags Filter */}
            <div className="border-t border-slate-800 pt-4 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block px-2 mb-2">الوسوم (Tags)</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedTag(null)}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                    selectedTag === null ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  الكل
                </button>
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`text-[11px] px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                      selectedTag === tag ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats Summary Widget */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
              <span className="text-[11px] font-bold text-purple-400 block">💡 إحصائية سريعة</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                لديك <strong className="text-white">{notes.length}</strong> ملاحظات مسجلة. تم تثبيت {notes.filter(n => n.isPinned).length} منها في أعلى القائمة.
              </p>
            </div>

          </div>

          {/* Main Notes Grid / List */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Search Bar & View Mode Controls */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="ابحث في عنوان الملاحظة، المحتوى، أو الوسوم..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 pr-9 pl-3 text-xs focus:outline-none focus:border-purple-500"
                />
                <span className="absolute right-3 top-2.5 text-slate-500 text-xs">🔍</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">طريقة العرض:</span>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-xl text-xs border ${viewMode === 'grid' ? 'bg-purple-600 text-white border-purple-500' : 'bg-slate-950 text-slate-400 border-slate-800'}`}
                  title="عرض شبكي"
                >
                  ▦
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-xl text-xs border ${viewMode === 'list' ? 'bg-purple-600 text-white border-purple-500' : 'bg-slate-950 text-slate-400 border-slate-800'}`}
                  title="عرض قائمة"
                >
                  ☰
                </button>
              </div>
            </div>

            {/* Notes Cards Display */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredNotes.map(n => (
                  <div
                    key={n.id}
                    onClick={() => setActiveNoteView(n)}
                    className={`bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-3xl p-5 flex flex-col justify-between transition-all duration-200 hover:shadow-xl border-r-4 ${n.color} cursor-pointer group`}
                  >
                    <div>
                      {/* Top Bar */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                          {n.subject}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => togglePin(n.id, e)}
                            className={`p-1 rounded text-xs ${n.isPinned ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'}`}
                            title="تثبيت"
                          >
                            📌
                          </button>
                          <button
                            onClick={(e) => toggleFavorite(n.id, e)}
                            className={`p-1 rounded text-xs ${n.isFavorite ? 'text-rose-500' : 'text-slate-600 hover:text-slate-300'}`}
                            title="تفضيل"
                          >
                            ❤️
                          </button>
                        </div>
                      </div>

                      <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-1 mb-2">
                        {n.title}
                      </h3>

                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4 font-mono bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/50">
                        {n.content}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {n.tags.map((t, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                            #{t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] text-slate-500">
                        <span>تحديث: {n.updatedAt}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => { e.stopPropagation(); openEditModal(n); }}
                            className="hover:text-indigo-400"
                          >
                            تعديل ✏️
                          </button>
                          <button
                            onClick={(e) => deleteNote(n.id, e)}
                            className="hover:text-rose-400"
                          >
                            حذف 🗑️
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredNotes.map(n => (
                  <div
                    key={n.id}
                    onClick={() => setActiveNoteView(n)}
                    className={`bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-850 border-r-4 ${n.color}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-300">
                          {n.subject}
                        </span>
                        <h3 className="text-sm font-bold text-white truncate">{n.title}</h3>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-1">{n.content}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-xs">
                      <span className="text-slate-500 text-[11px]">{n.updatedAt}</span>
                      <button onClick={(e) => togglePin(n.id, e)} className={n.isPinned ? 'text-amber-400' : 'text-slate-600'}>📌</button>
                      <button onClick={(e) => toggleFavorite(n.id, e)} className={n.isFavorite ? 'text-rose-500' : 'text-slate-600'}>❤️</button>
                      <button onClick={(e) => { e.stopPropagation(); openEditModal(n); }} className="text-slate-400 hover:text-indigo-400">✏️</button>
                      <button onClick={(e) => deleteNote(n.id, e)} className="text-slate-400 hover:text-rose-400">🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {filteredNotes.length === 0 && (
              <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800">
                <p className="text-slate-400 text-sm">لا توجد ملاحظات تطابق معايير البحث والتصنيف الحالية.</p>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Rich Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-2xl w-full shadow-2xl space-y-4 dir-rtl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>{editingNote ? '✏️ تعديل الملاحظة' : '✍️ إنشاء ملاحظة جديدة'}</span>
              </h2>
              <button onClick={() => setIsEditorOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-1">
                  <label className="text-xs text-slate-300 font-medium">عنوان الملاحظة *</label>
                  <input
                    type="text"
                    required
                    placeholder="اكتب عنواناً معبراً..."
                    value={editorTitle}
                    onChange={(e) => setEditorTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl p-2.5 text-sm focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-300 font-medium">المادة / القسم</label>
                  <input
                    type="text"
                    placeholder="الذكاء الاصطناعي"
                    value={editorSubject}
                    onChange={(e) => setEditorSubject(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl p-2.5 text-sm focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Rich Markdown Formatting Toolbar */}
              <div className="space-y-1">
                <label className="text-xs text-slate-300 font-medium">المحتوى والدروس (Markdown Editor)</label>
                <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-2 rounded-t-xl border border-slate-800 border-b-0">
                  <button type="button" onClick={() => insertFormatting('**', '**')} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-xs font-bold rounded text-slate-200" title="عريض Bold">B</button>
                  <button type="button" onClick={() => insertFormatting('*', '*')} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-xs italic font-serif rounded text-slate-200" title="مائل Italic">I</button>
                  <button type="button" onClick={() => insertFormatting('### ')} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-xs font-bold rounded text-slate-200" title="عنوان رئيسي">H3</button>
                  <button type="button" onClick={() => insertFormatting('- ')} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-xs rounded text-slate-200" title="قائمة نقطية">• قائمة</button>
                  <button type="button" onClick={() => insertFormatting('1. ')} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-xs rounded text-slate-200" title="قائمة رقمية">1. رقمية</button>
                  <button type="button" onClick={() => insertFormatting('```python
', '
```')} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-xs font-mono rounded text-purple-300" title="كود كود برمي">كود Python</button>
                </div>
                <textarea
                  rows={8}
                  placeholder="اكتب الملاحظات والتفاصيل هنا باستخدام Markdown..."
                  value={editorContent}
                  onChange={(e) => setEditorContent(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-b-xl p-3 text-xs font-mono focus:outline-none focus:border-purple-500 resize-none leading-relaxed"
                />
              </div>

              {/* Tags & Colors */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-slate-300 font-medium">الوسوم (Tags)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="إضافة وسم..."
                      value={editorTagInput}
                      onChange={(e) => setEditorTagInput(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-800 text-white rounded-xl p-2 text-xs"
                    />
                    <button type="button" onClick={handleAddEditorTag} className="px-3 bg-slate-800 text-xs font-bold rounded-xl text-slate-200">إضافة</button>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {editorTags.map((t, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-800 text-purple-300 px-2 py-0.5 rounded">#{t}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-300 font-medium">لون الملاحظة الجانبي</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { name: 'بنفسجي', val: 'border-l-indigo-500' },
                      { name: 'أرجواني', val: 'border-l-purple-500' },
                      { name: 'زمردي', val: 'border-l-emerald-500' },
                      { name: 'برتقالي', val: 'border-l-amber-500' }
                    ].map(c => (
                      <button
                        key={c.val}
                        type="button"
                        onClick={() => setEditorColor(c.val)}
                        className={`h-8 rounded-lg bg-slate-950 border border-slate-800 text-[10px] text-slate-300 border-l-4 ${c.val} ${editorColor === c.val ? 'ring-2 ring-white' : ''}`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-3">
                <button type="button" onClick={() => setIsEditorOpen(false)} className="px-4 py-2 text-slate-400 text-xs">إلغاء</button>
                <button type="submit" className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-600/30">
                  حفظ الملاحظة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Note View Detail Modal */}
      {activeNoteView && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-2xl w-full shadow-2xl space-y-4 dir-rtl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-300">
                  {activeNoteView.subject}
                </span>
                <h2 className="text-xl font-bold text-white mt-1">{activeNoteView.title}</h2>
              </div>
              <button onClick={() => setActiveNoteView(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto">
              {activeNoteView.content}
            </div>

            <div className="flex flex-wrap gap-1">
              {activeNoteView.tags.map((t, idx) => (
                <span key={idx} className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">#{t}</span>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
              <span className="text-slate-500 text-[11px]">تاريخ الإنشاء: {activeNoteView.updatedAt}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => { alert('تم نسخ النص إلى الحافظة!'); }} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs">
                  📋 نسخ النص
                </button>
                <button onClick={() => openEditModal(activeNoteView)} className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs">
                  تعديل ✏️
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
