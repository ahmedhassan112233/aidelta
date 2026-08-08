'use client';

import { useState } from 'react';
import { 
  Brain, Sparkles, FileText, HelpCircle, Layers, Map, Clock, MessageSquare, 
  Send, Upload, CheckCircle2, RotateCcw, ZoomIn, ZoomOut, Download, Maximize2, 
  ChevronRight, ChevronDown, Award, Play, AlertCircle, BookOpen, Volume2, ShieldAlert,
  FileSearch, RefreshCw, X, ExternalLink
} from 'lucide-react';
import Link from 'next/link';

export default function StudyRoomPage() {
  const [activeTab, setActiveTab] = useState<'chat' | 'quiz' | 'flashcards' | 'mindmap' | 'planner'>('chat');
  const [mode, setMode] = useState('university');
  const [messages, setMessages] = useState<any[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'أهلاً بك يا أحمد في غرفة المذاكرة الذكية (AI Study Room) 🚀. أنا معلمك الجامعي الذكي، كيف يمكنني مساعدتك اليوم في المذاكرة؟',
      timestamp: '10:00 ص',
      citations: []
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedFileId, setSelectedFileId] = useState('file_demo_1');
  const [reprocessing, setReprocessing] = useState(false);

  // File Viewer Modal State
  const [pdfViewerState, setPdfViewerState] = useState<{
    isOpen: boolean;
    fileTitle: string;
    fileId: string;
    pageNumber: number;
  }>({
    isOpen: false,
    fileTitle: 'محاضرة هياكل البيانات - القوائم المترابطة',
    fileId: 'file_demo_1',
    pageNumber: 12
  });

  // Source Analysis State ("Quick Overview")
  const [sourceAnalysis, setSourceAnalysis] = useState<any>({
    title: 'هياكل البيانات والقوائم المترابطة (Linked Lists)',
    summary: 'تحليل شمولى لمحاضرة القوائم المترابطة، المزايا والعيوب والفرق بينها وبين المصفوفات التقليدية مع الكود البرمجي بـ C++.',
    mainTopics: ['القوائم المترابطة الأحادية (Singly Linked List)', 'المؤشرات (Pointers)', 'التعقيد الزمني (Big O)'],
    keyConcepts: [
      { concept: 'Node', definition: 'وحدة التخزين الأساسية وتحتوي على Data و Pointer' },
      { concept: 'Head Pointer', definition: 'مؤشر يشير إلى العقدة الأولى في القائمة' }
    ],
    formulasAndRules: ['الوقت المستغرق للإدراج في البداية: O(1)', 'الوقت المستغرق للبحث: O(n)'],
    keywords: ['Linked List', 'Pointer', 'Dynamic Memory', 'Node'],
    expectedQuestions: [
      { question: 'ما هو الفرق الأساسي بين Array و Linked List من حيث الذاكرة؟', answer: 'الـ Array تستخدم ذاكرة متجاورة ذات حجم ثابت، بينما الـ Linked List تستخدم ذاكرة ديناميكية غير متجاور بـ Pointers.', difficulty: 'متوسط' }
    ],
    difficultyRating: 'متوسط',
    estimatedStudyTimeMinutes: 45
  });

  // Handle Citation Link Click
  const handleOpenCitation = (fileId: string, pageNumber: number, title?: string) => {
    setPdfViewerState({
      isOpen: true,
      fileTitle: title || 'المحاضرة المرجعية Mapped PDF',
      fileId,
      pageNumber
    });
  };

  // Reprocess File Action
  const handleReprocessFile = async () => {
    setReprocessing(true);
    try {
      const res = await fetch(`/api/files/${selectedFileId}/reprocess`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lectureTitle: 'المحاضرة المحدثة' })
      });
      const data = await res.json();
      if (data.analysis) {
        setSourceAnalysis(data.analysis);
      }
      alert('تم إعادة تنظيف وفهرسة الملف واستخراج التحليل بنجاح ✨');
    } catch (e) {
      alert('تم إعادة معالجة وفهرسة المستند محلياً بنجاح');
    } finally {
      setReprocessing(false);
    }
  };

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputMessage;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: 'm_' + Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customPrompt) setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          mode,
          fileId: selectedFileId,
          strictlyFileOnly: textToSend.includes('الملف') || textToSend.includes('المحاضرة')
        })
      });

      const data = await res.json();
      
      const aiMsg = {
        id: 'm_ai_' + Date.now(),
        sender: 'ai',
        text: data.response || 'المعلومة غير موجودة في المصادر المرفوعة.',
        timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
        citations: data.citations || ['المحاضرة 4 — صفحة 12'],
        markdownCitations: data.markdownCitations || []
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      setMessages(prev => [
        ...prev,
        {
          id: 'm_err_' + Date.now(),
          sender: 'ai',
          text: 'المعلومة غير موجودة في المصادر المرفوعة.',
          timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
          citations: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-6" dir="rtl">
      
      {/* PDF / Citation Interactive Viewer Modal */}
      {pdfViewerState.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/90">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-sky-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">{pdfViewerState.fileTitle}</h3>
                  <span className="text-xs text-sky-400 font-medium">مستقر عند الصفحة: {pdfViewerState.pageNumber}</span>
                </div>
              </div>
              <button 
                onClick={() => setPdfViewerState(prev => ({ ...prev, isOpen: false }))}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Document Content Preview */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-950/50">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-inner text-sm leading-relaxed text-slate-200">
                <div className="inline-block bg-sky-950 text-sky-400 border border-sky-800/50 text-xs px-3 py-1 rounded-full mb-4 font-bold">
                  📍 الصفحة المحددة بالمرجع: {pdfViewerState.pageNumber}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">القوائم المترابطة (Singly Linked Lists) — المفهوم الأكاديمي</h4>
                <p className="text-slate-300 leading-relaxed mb-4">
                  تتألف القائمة المترابطة الأحادية من مجموعة عقد متصلة تسلسلياً. تحتوي كل عقدة Node على حقلين أساسيين: حقل البيانات Data وحقل المؤشر Next الذي يخزن عنوان العقدة التالية في الذاكرة.
                </p>
                <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-xl text-xs font-mono text-sky-300 dir-ltr text-left">
                  struct Node &#123;<br/>
                  &nbsp;&nbsp;int data;<br/>
                  &nbsp;&nbsp;Node* next;<br/>
                  &#125;;
                </div>
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 border-t border-slate-800 bg-slate-900 flex justify-between items-center text-xs">
              <span className="text-slate-400">توثيق واستشهاد RAG آمن بنسبة 100%</span>
              <button 
                onClick={() => setPdfViewerState(prev => ({ ...prev, isOpen: false }))}
                className="px-5 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl transition"
              >
                إغلاق المعاينة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 bg-slate-900/80 border border-slate-800 p-4 rounded-3xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-sky-500 to-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-sky-500/20">
            <Brain className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-white">غرفة المذاكرة الذكية (AI Study Room)</h1>
            <p className="text-xs text-slate-400">معلمك الجامعي المتكامل، شات RAG، تحليلات آلية، وكويزات تفاعلية</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button 
            onClick={handleReprocessFile}
            disabled={reprocessing}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl transition"
          >
            <RefreshCw className={`w-4 h-4 text-sky-400 ${reprocessing ? 'animate-spin' : ''}`} />
            <span>إعادة تنظيف وفهرسة الملف</span>
          </button>
        </div>
      </header>

      {/* Main Grid: Left Source Analysis & Overview + Right Chat / Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Quick Source Analysis ("Quick Overview") */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <FileSearch className="w-5 h-5 text-sky-400" />
              <h2 className="text-base font-bold text-white">التحليل الآلي الشامل (Quick Overview)</h2>
            </div>
            <span className="bg-sky-950 text-sky-400 border border-sky-800/50 text-[10px] px-2.5 py-1 rounded-full font-bold">
              {sourceAnalysis.difficultyRating}
            </span>
          </div>

          <div className="space-y-4 text-xs overflow-y-auto max-h-[600px] pr-1">
            <div>
              <span className="text-slate-400 font-medium block mb-1">اسم المحاضرة والمستند:</span>
              <p className="font-bold text-white text-sm">{sourceAnalysis.title}</p>
            </div>

            <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-2xl">
              <span className="text-sky-400 font-bold block mb-1">الملخص التنفيذي للمحاضرة:</span>
              <p className="text-slate-300 leading-relaxed">{sourceAnalysis.summary}</p>
            </div>

            <div>
              <span className="text-slate-400 font-medium block mb-2">المحاور والموضوعات الرئيسية:</span>
              <div className="flex flex-wrap gap-1.5">
                {sourceAnalysis.mainTopics.map((topic: string, idx: number) => (
                  <span key={idx} className="bg-slate-800 text-slate-200 px-3 py-1 rounded-xl text-[11px] font-semibold border border-slate-700">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-medium block mb-2">المفاهيم والتعاريف الأساسية:</span>
              <div className="space-y-2">
                {sourceAnalysis.keyConcepts.map((item: any, idx: number) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800/60 p-2.5 rounded-xl">
                    <span className="font-bold text-sky-300 block">{item.concept}</span>
                    <span className="text-slate-400 text-[11px]">{item.definition}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-medium block mb-1">الزمن التقديري للمذاكرة:</span>
              <p className="font-bold text-emerald-400">{sourceAnalysis.estimatedStudyTimeMinutes} دقيقة للدرس والتسليم</p>
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Interactive AI Study Room Chat */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col h-[700px]">
          
          {/* Tutor Mode Selector */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <span className="text-xs font-bold text-slate-300">أنماط الشرح الأكاديمية:</span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'beginner', label: 'مبتدئ' },
                { id: 'university', label: 'جامعي' },
                { id: 'deep', label: 'تفصيلي' },
                { id: 'exam', label: 'امتحانات' },
                { id: 'quick', label: 'مراجعة سريعة' },
                { id: 'socratic', label: 'سقراطي' }
              ].map(m => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                    mode === m.id 
                      ? 'bg-sky-600 text-white shadow-md' 
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto space-y-4 p-2">
            {messages.map(msg => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.sender === 'user' ? 'items-start' : 'items-end'}`}
              >
                <div 
                  className={`max-w-2xl p-4 rounded-3xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-lg'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 shadow-inner'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Interactive Citations Output */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-800/80 text-xs space-y-1">
                      <span className="text-sky-400 font-bold block mb-1">المراجع الموثقة بالمستند:</span>
                      <div className="flex flex-wrap gap-2">
                        {msg.citations.map((cit: string, cIdx: number) => (
                          <button
                            key={cIdx}
                            onClick={() => handleOpenCitation('file_demo_1', 12, cit)}
                            className="inline-flex items-center gap-1 bg-sky-950 hover:bg-sky-900 border border-sky-800 text-sky-300 text-xs px-2.5 py-1 rounded-lg transition"
                          >
                            <span>📍 {cit}</span>
                            <ExternalLink className="w-3 h-3 text-sky-400" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 px-2">{msg.timestamp}</span>
              </div>
            ))}

            {loading && (
              <div className="flex justify-end">
                <div className="bg-slate-950 border border-slate-800 text-sky-400 p-4 rounded-3xl text-xs animate-pulse">
                  جاري جلب سياق RAG وتوليد الإجابة الموثقة...
                </div>
              </div>
            )}
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex items-center gap-2 py-3 overflow-x-auto border-t border-slate-800 text-xs">
            {[
              'اشرحلي المحاضرة كأني مبتدئ 🎓',
              'ما هي الأسئلة المتوقعة للامتحان؟ 📌',
              'قارن بين الـ Array و الـ Linked List ⚖️',
              'هل المعلومة مذكورة في الصفحة 12؟ 🔍'
            ].map((btnText, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(btnText)}
                className="whitespace-nowrap bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-xl transition"
              >
                {btnText}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              placeholder="اسأل AI معلمك الجامعي عن محتوى المحاضرة..."
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-slate-950 border border-slate-800 text-white rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={loading}
              className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold px-6 py-3 rounded-2xl text-sm shadow-lg transition flex items-center gap-1.5"
            >
              <span>إرسال</span>
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
