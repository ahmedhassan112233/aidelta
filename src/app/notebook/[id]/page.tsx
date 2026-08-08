"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  BookOpen, Brain, FileText, FileCode, Link as LinkIcon, HelpCircle, MessageSquare, 
  Sparkles, CheckCircle, Search, Plus, Filter, Pin, Star, Zap, Trash2, ArrowRight,
  Eye, Download, RefreshCw, BarChart2, Layers, Cpu, Compass, BookMarked, ShieldCheck,
  ChevronLeft, ChevronDown, Check, AlertTriangle, Clock, ListChecks, Award, Send
} from 'lucide-react';

interface SourceItem {
  id: string;
  type: 'note' | 'pdf' | 'slide' | 'link' | 'qna' | 'aichat';
  title: string;
  content: string;
  addedAt: string;
  author: string;
  selected: boolean;
  fileSize?: string;
  isCached?: boolean;
  extractedText?: string;
  pageCount?: number;
}

interface StudyGuideTopic {
  id: string;
  topic: string;
  subtopics: string[];
  definitions: { term: string; definition: string }[];
  formulas: { name: string; formula: string; description: string }[];
  questions: { question: string; answer: string; probability: 'high' | 'medium' | 'low' }[];
  order: number;
  estimatedTime: string;
}

interface SourceComparison {
  topic: string;
  similarities: string[];
  differences: string[];
  conflicts: string[];
}

export default function NotebookDetailPage() {
  const params = useParams();
  const id = params?.id ? String(params.id) : 'nb-ai-401';

  // Notebook Meta
  const [notebookInfo] = useState({
    id: id,
    title: 'الذكاء الاصطناعي وتعلم الآلة (AI401)',
    level: 'المستوى الرابع - علوم الحاسب والذكاء الاصطناعي',
    instructor: 'أ.د. محمود الشريف',
    icon: '🧠',
    color: 'from-blue-600 to-indigo-700'
  });

  // Active Workspace Tab
  const [activeTab, setActiveTab] = useState<
    'sources' | 'chat' | 'summary' | 'study_guide' | 'quiz' | 'flashcards' | 'mindmap' | 'notes' | 'compare'
  >('chat');

  // Source Items with Caching State
  const [sources, setSources] = useState<SourceItem[]>([
    {
      id: 's-1',
      type: 'pdf',
      title: 'محاضرة 1: مقدمة الشبكات العصبية والتعلم العميق.pdf',
      content: 'الشبكة العصبية الاصطناعية (ANN) تتكون من طبقة إدخال، طبقات مخفية، وطبقة مخرجات. دالة التنشيط Sigmoid و ReLU تحسب قيم التفعيل لكل عصبون. الخوارزمية الأساسية للتدريب هي الانتشار الخلفي (Backpropagation).',
      addedAt: 'منذ يومين',
      author: 'د. محمود الشريف',
      selected: true,
      fileSize: '4.2 MB',
      isCached: true,
      pageCount: 24,
      extractedText: 'الشبكة العصبية الاصطناعية تتألف من عقد مترابطة... Sigmoid, ReLU, Backpropagation...'
    },
    {
      id: 's-2',
      type: 'pdf',
      title: 'محاضرة 2: خوارزميات البحث الذكي والافتراضي.pdf',
      content: 'مقارنة بين خوارزميات البحث غير الموجه (BFS, DFS) والبحث الموجه (A* Search, Greedy Best-First). دالة التكلفة f(n) = g(n) + h(n) تضمن الشمولية والمثالية عند استخدام دالة تقديرية مقبولة Admissible Heuristic.',
      addedAt: 'منذ 3 أيام',
      author: 'د. محمود الشريف',
      selected: true,
      fileSize: '3.8 MB',
      isCached: true,
      pageCount: 18,
      extractedText: 'خوارزمية A* تستخدم f(n) = g(n) + h(n) لحساب المسار الأقصر...'
    },
    {
      id: 's-3',
      type: 'note',
      title: 'ملاحظات الطالب: تلخيص قوانين التفاصل والتكامل في الـ Backpropagation',
      content: 'حساب المشتقة الجزئية لخطأ الشبكة العصبية بالنسبة للأوزان ∂E/∂W باستخدام قاعدة السلسلة (Chain Rule). معدل التعلم Learning Rate (η) يحدد مقدار التحديث للأوزان W_new = W_old - η * ∂E/∂W.',
      addedAt: 'منذ أمس',
      author: 'أحمد حسن',
      selected: true,
      isCached: true
    },
    {
      id: 's-4',
      type: 'slide',
      title: 'سلايدات الشرح: Convolutional Neural Networks (CNN).pptx',
      content: 'طبقات التنعيم والالتفاف Convolutional Layers, Pooling Layers (Max Pooling, Average Pooling), وطبقة التوصيل الكامل Fully Connected Layer لتصنيف الصور.',
      addedAt: 'منذ 4 أيام',
      author: 'المعيد علي خالد',
      selected: false,
      fileSize: '12.5 MB',
      isCached: false
    }
  ]);

  // Caching Progress Simulation
  const [cachingProgress, setCachingProgress] = useState<{ [key: string]: boolean }>({
    's-1': true,
    's-2': true,
    's-3': true,
    's-4': false
  });

  // Function to toggle source selection
  const toggleSourceSelection = (sourceId: string) => {
    setSources(prev =>
      prev.map(s => (s.id === sourceId ? { ...s, selected: !s.selected } : s))
    );
  };

  // Function to handle caching
  const triggerCacheFile = (sourceId: string) => {
    setSources(prev =>
      prev.map(s => (s.id === sourceId ? { ...s, isCached: true } : s))
    );
    setCachingProgress(prev => ({ ...prev, [sourceId]: true }));
  };

  // Multi-Source Chat State
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    sender: 'user' | 'ai';
    text: string;
    timestamp: string;
    citations?: Array<{ title: string; page?: number; textSnippet: string }>;
  }>>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'أهلاً بك في **UniMind Studio** الخاص بمادة الذكاء الاصطناعي! لقد قمت بتحميل وفهرسة **3 مصادر مفرغة مجففة ⚡**. يمكنك طرح أي سؤال عبر المصادر المحددة.',
      timestamp: '10:00 ص'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Handle Multi-source Q&A submit
  const handleAskSources = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputQuery.trim() || isGenerating) return;

    const userText = inputQuery;
    setInputQuery('');
    const newMsgId = `usr-${Date.now()}`;

    setChatMessages(prev => [
      ...prev,
      { id: newMsgId, sender: 'user', text: userText, timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) }
    ]);

    setIsGenerating(true);

    setTimeout(() => {
      const selectedTitles = sources.filter(s => s.selected).map(s => s.title);
      const aiReply = `بناءً على **${selectedTitles.length} مصادر محددة** في استوديو المذاكرة:

حول سؤالك عن "${userText}":
1. تشير **المحاضرة الأولى** إلى أن الشبكة العصبية تعتمد على طبقة الإدخال والطبقات المخفية مع استخدام دالة Activation مثل ReLU لزيادة التكيف غير الخطي.
2. توضح **ملاحظات المذاكرة** أن تحديث الأوزان يتم وفق قاعدة السلسلة (Chain Rule) مع ضرب الناتج في معدل التعلم (η).`;

      setChatMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiReply,
          timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
          citations: [
            { title: 'محاضرة 1: مقدمة الشبكات العصبية.pdf', page: 8, textSnippet: 'دالة التنشيط ReLU تحسب max(0, x) لمنع الانحدار المضمحل.' },
            { title: 'ملاحظات الطالب: قوانين Backpropagation', page: 1, textSnippet: 'W_new = W_old - η * ∂E/∂W' }
          ]
        }
      ]);
      setIsGenerating(false);
    }, 1200);
  };

  // AI Study Guide Generator State
  const [studyGuideData] = useState<StudyGuideTopic[]>([
    {
      id: 'sg-1',
      topic: 'مقدمة الشبكات العصبية والـ Backpropagation',
      subtopics: ['بنية العصبون الاصطناعي', 'دوال التنشيط (Sigmoid, ReLU)', 'حساب الخطأ بقاعدة السلسلة'],
      definitions: [
        { term: 'Perceptron', definition: 'النموذج الأولي للعصبون الاصطناعي الذي يستقبل مدخلات موزونة ويطبق دالة العتبة.' },
        { term: 'Backpropagation', definition: 'خوارزمية انتشار الخطأ عكسياً لتعديل أوزان الشبكة العصبية.' }
      ],
      formulas: [
        { name: 'تحديث الأوزان (Weight Update)', formula: 'W_{new} = W_{old} - \eta \cdot \frac{\partial E}{\partial W}', description: 'تحديث الوزن باستخدام الانحدار التدريجي.' }
      ],
      questions: [
        { question: 'اشرح الفرق بين Sigmoid و ReLU مع رسم توضيحي؟', answer: 'Sigmoid تحصر المخرجات بين 0 و 1 وتسبب Vanishing Gradient، بينما ReLU تعطي max(0,x) وتتميز بالسرعة.', probability: 'high' },
        { question: 'كيف تؤثر قيمة Learning Rate على التقارب (Convergence)؟', answer: 'القيمة الكبيرة تسبب عدم استقرار، بينما القيمة الصغيرة جداً تجعل التعلم بطيئاً.', probability: 'high' }
      ],
      order: 1,
      estimatedTime: '45 دقيقة'
    },
    {
      id: 'sg-2',
      topic: 'خوارزميات البحث الذكي (A* Search & Heuristics)',
      subtopics: ['البحث غير الموجه DFS/BFS', 'دالة التكلفة f(n) = g(n) + h(n)', 'شروط Admissibility & Consistency'],
      definitions: [
        { term: 'Admissible Heuristic', definition: 'دالة تقديرية لا تتجاوز أبداً التكلفة الفعلية للوصول للهدف.' }
      ],
      formulas: [
        { name: 'دالة تقييم المسار (A*)', formula: 'f(n) = g(n) + h(n)', description: 'g(n) التكلفة الفعلية، h(n) التكلفة التقديرية للهدف.' }
      ],
      questions: [
        { question: 'اثبت أن خوارزمية A* تكون Optimal إذا كانت h(n) مقبولة (Admissible)؟', answer: 'لأن الشجرة لن تختار مساراً غير أمثل طالما التقدير لا يبالغ في التكلفة.', probability: 'high' }
      ],
      order: 2,
      estimatedTime: '30 دقيقة'
    }
  ]);

  // Source Comparison State
  const [comparisons] = useState<SourceComparison[]>([
    {
      topic: 'دوال التنشيط (Activation Functions)',
      similarities: [
        'تتفق المحاضرة الأولى وملاحظات الطالب على أن دوال التنشيط ضرورية لإدخال اللاخطية (Non-linearity) على الشبكة.',
        'تتفق المصادر على استخدام ReLU كخيار افتراضي للطبقات المخفية.'
      ],
      differences: [
        'المحاضرة تتطرق بالتفصيل لـ Leaky ReLU و ELU لمواجهة مشكلة Dying ReLU.',
        'ملاحظات الطالب تركز بشكل أكبر على التطبيق الرياضي المباشر لحساب المشتقة أثناء الامتحان.'
      ],
      conflicts: [
        'ذكرت سلايدات الشرح أن Sigmoid مناسبة للطبقة الأخيرة في جميع الحالات، بينما أوضحت المحاضرة أنها مخصصة للتصنيف الثنائي فقط (Binary Classification) ويُفضل Softmax للتصنيف المتعدد.'
      ]
    }
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans dir-rtl" dir="rtl">
      
      {/* Studio Top Navigation Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <Link 
              href="/notebook" 
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2 rounded-xl transition flex items-center gap-1 text-xs font-semibold"
            >
              <ArrowRight className="w-4 h-4" />
              <span>كل الدفاتر</span>
            </Link>
            <div className="h-5 w-px bg-slate-800"></div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{notebookInfo.icon}</span>
              <div>
                <h1 className="font-extrabold text-base text-white leading-snug flex items-center gap-2">
                  <span>{notebookInfo.title}</span>
                  <span className="bg-sky-500/20 text-sky-300 text-[10px] px-2 py-0.5 rounded-full font-bold border border-sky-500/30">
                    UniMind Studio ⚡
                  </span>
                </h1>
                <p className="text-xs text-slate-400">{notebookInfo.level} • {notebookInfo.instructor}</p>
              </div>
            </div>
          </div>

          {/* Quick Actions & Selected Sources Counter */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-800/80 border border-slate-700/80 px-3 py-1.5 rounded-xl text-xs text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <span>المصادر النشطة: <strong className="text-white">{sources.filter(s => s.selected).length}</strong> من {sources.length}</span>
            </div>
            <button 
              onClick={() => setActiveTab('sources')}
              className="bg-sky-600 hover:bg-sky-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-sky-600/20"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة مصدر جديد</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Studio Workspace Container */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left/Sidebar Panel: Sources & Extracted Cache Status (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-lg">
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-sky-400" />
                <h2 className="font-bold text-sm text-white">مصادر المذاكرة المرفوعة</h2>
              </div>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md font-mono">
                Cache Ready ⚡
              </span>
            </div>

            {/* Source Items Checklist */}
            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1 text-xs">
              {sources.map(src => (
                <div 
                  key={src.id}
                  className={`p-3.5 rounded-2xl border transition ${
                    src.selected 
                      ? 'bg-slate-800/90 border-sky-500/50 text-slate-100' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 opacity-70'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input 
                      type="checkbox"
                      checked={src.selected}
                      onChange={() => toggleSourceSelection(src.id)}
                      className="mt-1 accent-sky-500 w-4 h-4 rounded cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <h3 className="font-bold text-xs text-white truncate">{src.title}</h3>
                        {src.isCached ? (
                          <span className="bg-emerald-500/20 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-medium flex items-center gap-0.5">
                            <Zap className="w-2.5 h-2.5 fill-emerald-400" />
                            مفهرس
                          </span>
                        ) : (
                          <button 
                            onClick={() => triggerCacheFile(src.id)}
                            className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[9px] px-2 py-0.5 rounded font-bold transition flex items-center gap-1"
                          >
                            <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                            فهرسة الان
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mb-2 leading-relaxed">{src.content}</p>
                      
                      <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/80 pt-2 mt-2">
                        <span>مواسطة: {src.author}</span>
                        <span>{src.fileSize || 'ملاحظة نصية'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Multi-source Prompt Actions */}
            <div className="mt-5 border-t border-slate-800 pt-4 space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 block mb-2">إجراءات ذكية سريعة عبر المصادر:</span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <button 
                  onClick={() => setActiveTab('summary')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl font-medium transition text-right flex items-center gap-1.5 border border-slate-700/50"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>تلخيص المصادر</span>
                </button>
                <button 
                  onClick={() => setActiveTab('study_guide')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl font-medium transition text-right flex items-center gap-1.5 border border-slate-700/50"
                >
                  <ListChecks className="w-3.5 h-3.5 text-indigo-400" />
                  <span>دليل الدراسة</span>
                </button>
                <button 
                  onClick={() => setActiveTab('compare')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl font-medium transition text-right flex items-center gap-1.5 border border-slate-700/50"
                >
                  <Layers className="w-3.5 h-3.5 text-emerald-400" />
                  <span>مقارنة المصادر</span>
                </button>
                <button 
                  onClick={() => setActiveTab('quiz')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl font-medium transition text-right flex items-center gap-1.5 border border-slate-700/50"
                >
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>توليد اختبار</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Right Main Studio Workspace Area (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Workspace Tabs Navigation */}
          <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-2xl flex items-center gap-1 overflow-x-auto text-xs font-bold scrollbar-none">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'chat' 
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>محادثة المصادر (Q&A)</span>
            </button>

            <button
              onClick={() => setActiveTab('study_guide')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'study_guide' 
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <ListChecks className="w-4 h-4" />
              <span>دليل الدراسة AI</span>
            </button>

            <button
              onClick={() => setActiveTab('compare')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'compare' 
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>مقارنة المصادر</span>
            </button>

            <button
              onClick={() => setActiveTab('summary')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'summary' 
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>الملخص التوليدي</span>
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'quiz' 
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>الاختبارات</span>
            </button>

            <button
              onClick={() => setActiveTab('flashcards')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'flashcards' 
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>كروت الاستذكار</span>
            </button>

            <button
              onClick={() => setActiveTab('sources')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'sources' 
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>إدارة المصادر</span>
            </button>
          </div>

          {/* TAB 1: ASK YOUR SOURCES (MULTI-SOURCE Q&A CHAT) */}
          {activeTab === 'chat' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col h-[640px] shadow-xl">
              <div className="border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-extrabold text-sm text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-sky-400" />
                    <span>Ask Your Sources — سؤال المصادر المحددة</span>
                  </h2>
                  <p className="text-xs text-slate-400">يتم استخدام المستندات المفهرسة للإجابة بدقة مع وضع المراجع والمصادر Inline Citations.</p>
                </div>
                <span className="bg-sky-500/10 text-sky-400 text-xs px-2.5 py-1 rounded-full font-semibold">
                  {sources.filter(s => s.selected).length} مصادر
                </span>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs">
                {chatMessages.map(msg => (
                  <div 
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div 
                      className={`max-w-[85%] p-4 rounded-2xl leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-sky-600 text-white rounded-tl-none font-medium' 
                          : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tr-none'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>

                      {/* Inline Citations Block */}
                      {msg.citations && msg.citations.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-slate-800 text-[11px] space-y-1.5">
                          <span className="font-bold text-sky-400 block">📌 المراجع والاستشهادات من مصادرك:</span>
                          {msg.citations.map((cit, idx) => (
                            <div key={idx} className="bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-300">
                              <span className="font-semibold text-white block">📄 {cit.title} {cit.page && `(صفحة ${cit.page})`}</span>
                              <span className="text-slate-400 text-[10px]">"{cit.textSnippet}"</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
                  </div>
                ))}
                {isGenerating && (
                  <div className="flex items-center gap-2 text-sky-400 text-xs p-3 bg-slate-950 border border-slate-800 rounded-2xl w-fit animate-pulse">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>جاري تحليل المصادر وتوليد الإجابة مع الاستشهادات...</span>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleAskSources} className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
                <input 
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="اسأل أي سؤال عبر المصادر المحددة (مثال: اشرح قانون الـ Backpropagation المذكور للمحاضرة)..."
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
                />
                <button
                  type="submit"
                  disabled={isGenerating || !inputQuery.trim()}
                  className="bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-bold px-5 py-3 rounded-2xl text-xs transition flex items-center gap-1.5 shadow-lg shadow-sky-600/30"
                >
                  <Send className="w-4 h-4" />
                  <span>إرسال</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: AI STUDY GUIDE GENERATOR */}
          {activeTab === 'study_guide' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="font-black text-base text-white flex items-center gap-2">
                    <ListChecks className="w-5 h-5 text-indigo-400" />
                    <span>دليل الدراسة الشامل (AI Study Guide)</span>
                  </h2>
                  <p className="text-xs text-slate-400">خريطة طريق دراسية متكاملة تغطي الموضوعات، المفاهيم، القوانين، والأسئلة المتوقعة مع تقدير زمني.</p>
                </div>
                <button 
                  onClick={() => alert('تم تحديث دليل الدراسة بناءً على أحدث المصادر!')}
                  className="bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 text-xs px-3.5 py-2 rounded-xl font-bold transition flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>إعادة توليد الدليل</span>
                </button>
              </div>

              {/* Study Guide Content Items */}
              <div className="space-y-6">
                {studyGuideData.map(guide => (
                  <div key={guide.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                      <h3 className="font-bold text-sm text-white flex items-center gap-2">
                        <span className="bg-indigo-500/20 text-indigo-400 text-xs w-6 h-6 rounded-lg flex items-center justify-center font-mono">
                          {guide.order}
                        </span>
                        <span>{guide.topic}</span>
                      </h3>
                      <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-sky-400" />
                        <span>الزمن التقديري: {guide.estimatedTime}</span>
                      </span>
                    </div>

                    {/* Subtopics */}
                    <div>
                      <span className="text-xs font-bold text-slate-400 block mb-2">📌 عناصر الموضوع الفرعية:</span>
                      <div className="flex flex-wrap gap-2 text-xs">
                        {guide.subtopics.map((sub, i) => (
                          <span key={i} className="bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1 rounded-lg">
                            • {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Definitions */}
                    {guide.definitions && guide.definitions.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 block">📖 المفاهيم والمصطلحات الأساسية:</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                          {guide.definitions.map((def, i) => (
                            <div key={i} className="bg-slate-900 border border-slate-800 p-3 rounded-xl">
                              <strong className="text-sky-400 block mb-1">{def.term}</strong>
                              <span className="text-slate-300 leading-relaxed">{def.definition}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Formulas */}
                    {guide.formulas && guide.formulas.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 block">📐 القوانين والمعادلات الرياضية:</span>
                        {guide.formulas.map((form, i) => (
                          <div key={i} className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl font-mono text-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                            <div>
                              <span className="text-amber-400 font-bold block text-xs font-sans">{form.name}</span>
                              <span className="text-slate-400 text-[11px] font-sans">{form.description}</span>
                            </div>
                            <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-sky-300 text-xs font-bold dir-ltr text-left">
                              {form.formula}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Expected Exam Questions */}
                    {guide.questions && (
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 block">❓ أسئلة امتحانات متوقعة عالية الأهمية:</span>
                        {guide.questions.map((q, i) => (
                          <div key={i} className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl text-xs space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-white">س{i + 1}: {q.question}</span>
                              <span className="bg-rose-500/20 text-rose-300 text-[10px] px-2 py-0.5 rounded font-bold">
                                احتمالية عالية 🔥
                              </span>
                            </div>
                            <p className="text-slate-300 bg-slate-950 p-2.5 rounded-lg text-[11px] leading-relaxed border border-slate-800/60">
                              <strong className="text-emerald-400">الإجابة النموذجية:</strong> {q.answer}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: COMPARE SOURCES */}
          {activeTab === 'compare' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="font-black text-base text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-400" />
                  <span>مقارنة المصادر الجانبية (Compare Sources)</span>
                </h2>
                <p className="text-xs text-slate-400">مقارنة ذكية بين المحاضرات الرسمية، ملاحظات الطلاب، والسلايدات لتحديد نقاط التشابه والتناقض والفروق.</p>
              </div>

              {comparisons.map((comp, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-5">
                  <h3 className="font-extrabold text-sm text-sky-400 border-b border-slate-800 pb-2">
                    موضوع المقارنة: {comp.topic}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    
                    {/* Similarities */}
                    <div className="bg-emerald-950/30 border border-emerald-500/30 p-4 rounded-xl space-y-2">
                      <span className="font-bold text-emerald-400 flex items-center gap-1.5 text-xs">
                        <CheckCircle className="w-4 h-4" />
                        <span>نقاط التشابه والاتفاق (Similarities)</span>
                      </span>
                      <ul className="space-y-2 text-slate-300 text-[11px] leading-relaxed">
                        {comp.similarities.map((sim, i) => (
                          <li key={i} className="bg-slate-900/80 p-2 rounded-lg border border-emerald-500/20">• {sim}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Differences */}
                    <div className="bg-sky-950/30 border border-sky-500/30 p-4 rounded-xl space-y-2">
                      <span className="font-bold text-sky-400 flex items-center gap-1.5 text-xs">
                        <Compass className="w-4 h-4" />
                        <span>نقاط الاختلاف والتوسع (Differences)</span>
                      </span>
                      <ul className="space-y-2 text-slate-300 text-[11px] leading-relaxed">
                        {comp.differences.map((diff, i) => (
                          <li key={i} className="bg-slate-900/80 p-2 rounded-lg border border-sky-500/20">• {diff}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Conflicts */}
                    <div className="bg-amber-950/30 border border-amber-500/30 p-4 rounded-xl space-y-2">
                      <span className="font-bold text-amber-400 flex items-center gap-1.5 text-xs">
                        <AlertTriangle className="w-4 h-4" />
                        <span>التناقضات والفروق الاصطلاحية (Conflicts)</span>
                      </span>
                      <ul className="space-y-2 text-slate-300 text-[11px] leading-relaxed">
                        {comp.conflicts.map((conf, i) => (
                          <li key={i} className="bg-slate-900/80 p-2 rounded-lg border border-amber-500/20">• {conf}</li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: SUMMARY */}
          {activeTab === 'summary' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl">
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <h2 className="font-black text-sm text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <span>الملخص التوليدي الموحد للمادة</span>
                </h2>
                <span className="text-xs text-slate-400">مستخرج من 3 مصادر مفهرسة</span>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl text-xs space-y-4 leading-relaxed text-slate-200">
                <div>
                  <h3 className="font-bold text-sky-400 text-sm mb-2">📌 ملخص تنفيذي (Executive Summary):</h3>
                  <p>
                    تتناول مادة الذكاء الاصطناعي وتعلم الآلة المفاهيم الأساسية للبناء المعماري للشبكات العصبية الاصطناعية (ANNs)، بدءاً من خوارزميات البحث الذكي الموجه (A* Search) وصولاً إلى خوارزميات التعلم العميق والانتشار الخلفي للخطأ (Backpropagation).
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-sky-400 text-sm mb-2">📌 النقاط الجوهرية للجاهزية للامتحان:</h3>
                  <ul className="list-disc list-inside space-y-1.5 text-slate-300">
                    <li>فهم قاعدة السلسلة (Chain Rule) لحساب المشتقات الجزئية للأوزان.</li>
                    <li>معرفة شروط دالة التتقدير المقبولة Admissible Heuristic لضمان مثالية خوارزمية A*.</li>
                    <li>المقارنة بين دوال التنشيط ReLU و Sigmoid و Softmax وإشارات الاستخدام لكل منها.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: QUIZ */}
          {activeTab === 'quiz' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl text-xs">
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <h2 className="font-black text-sm text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>اختبارات AI التفاعلية للمصادر</span>
                </h2>
                <button className="bg-amber-500 text-slate-950 font-extrabold px-4 py-2 rounded-xl hover:bg-amber-400 transition">
                  إنشاء اختبار جديد (10 أسئلة)
                </button>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between font-bold text-sm text-white">
                  <span>سؤال 1: ما هو الشرط الأساسي لدالة التتقدير h(n) لتكون Admissible في خوارزمية A*؟</span>
                  <span className="bg-sky-500/20 text-sky-400 text-xs px-2 py-0.5 rounded">اختر الإجابة الصحيحة</span>
                </div>

                <div className="space-y-2 text-xs">
                  <label className="block bg-slate-900 border border-emerald-500/50 p-3 rounded-xl text-emerald-300 cursor-pointer font-semibold">
                    أ) ألا تتجاوز القيمة التقديرية التكلفة الفعلية المتبقية للوصول للهدف. (الإجابة الصحيحة)
                  </label>
                  <label className="block bg-slate-900 border border-slate-800 p-3 rounded-xl text-slate-300 cursor-pointer hover:bg-slate-800 transition">
                    ب) أن تكون القيمة التقديرية أكبر دائماً من التكلفة الفعلية.
                  </label>
                  <label className="block bg-slate-900 border border-slate-800 p-3 rounded-xl text-slate-300 cursor-pointer hover:bg-slate-800 transition">
                    ج) أن تكون القيمة التقديرية مساوية لصفر دائماً.
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: FLASHCARDS */}
          {activeTab === 'flashcards' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-xl">
              <h2 className="font-black text-sm text-white">بطاقات الاستذكار التفاعلية (Flashcards)</h2>
              
              <div className="bg-gradient-to-br from-slate-950 to-slate-900 border-2 border-sky-500/40 rounded-3xl p-10 min-h-[220px] flex flex-col justify-center items-center shadow-inner cursor-pointer hover:border-sky-400 transition">
                <span className="text-xs text-sky-400 font-bold mb-2 block">وجه البطاقة (السؤال):</span>
                <p className="text-base font-extrabold text-white max-w-md">ما هي خوارزمية Backpropagation وما هو دورها الرئيسي؟</p>
                <span className="text-[10px] text-slate-500 mt-6 block">(انقر لمشاهدة الإجابة على ظهر البطاقة)</span>
              </div>

              <div className="flex justify-center gap-3 text-xs font-bold">
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl transition">
                  أعرف الإجابة (+10 XP)
                </button>
                <button className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 rounded-xl transition">
                  تحتاج مراجعة لاحقاً
                </button>
              </div>
            </div>
          )}

          {/* TAB 7: SOURCES MANAGEMENT */}
          {activeTab === 'sources' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl text-xs">
              <h2 className="font-black text-sm text-white mb-2">إدارة وتفريغ كافة المصادر في الاستوديو</h2>
              
              <div className="bg-slate-950 border border-slate-800 border-dashed rounded-2xl p-8 text-center space-y-3">
                <FileText className="w-8 h-8 text-sky-400 mx-auto animate-bounce" />
                <h3 className="font-bold text-white text-sm">قم بسحب وإسقاط ملفات الـ PDF أو السلايدات هنا</h3>
                <p className="text-slate-400 text-xs">يدعم PDF, PPTX, DOCX, TXT حتى حجم 50 ميجابايت مع فهرسة الكاش الفورية⚡</p>
                <button className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-lg shadow-sky-600/25">
                  اختر ملفاً من جهازك
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
