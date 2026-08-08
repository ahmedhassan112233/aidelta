'use client';

import React, { useState } from 'react';
import { 
  Brain, Settings, ShieldCheck, Zap, ToggleLeft, ToggleRight, 
  Save, Sliders, Activity, Server, FileCode 
} from 'lucide-react';

export default function AdminAiControlPage() {
  const [activeModel, setActiveModel] = useState('gemini-1.5-flash');
  const [dailyTokenLimit, setDailyTokenLimit] = useState(500000);
  const [toggles, setToggles] = useState({
    aiChat: true,
    pdfLearning: true,
    quizGenerator: true,
    flashcards: true,
    mindmap: true,
    studyPlanner: true,
    voiceUi: true
  });

  const toggleFeature = (key: keyof typeof toggles) => {
    setToggles({ ...toggles, [key]: !toggles[key] });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 dir-rtl" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 text-white p-3 rounded-2xl shadow">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">لوحة التحكم في الذكاء الاصطناعي (AI Manager Control)</h1>
              <p className="text-xs text-slate-400">ضبط المزودين، النماذج، ميزات التوليد، وحدود الاستهلاك اليومية</p>
            </div>
          </div>

          <button className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs px-6 py-2.5 rounded-2xl flex items-center gap-2 transition shadow">
            <Save className="w-4 h-4" /> حفظ الإعدادات
          </button>
        </div>

        {/* Model Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-purple-400" /> اختيار نموذج الـ AI المعتمد
            </h3>

            <div className="space-y-3">
              {[
                { id: 'gemini-1.5-flash', name: 'Google Gemini 1.5 Flash', speed: 'سريع جداً (موصى به للإنتاج)', status: 'نشط الأن' },
                { id: 'gemini-1.5-pro', name: 'Google Gemini 1.5 Pro', speed: 'دقة عالية في التحليل المعقد', status: 'جاهز' },
                { id: 'gpt-4o', name: 'OpenAI GPT-4o Adapter', speed: 'نموذج إضافي بديل', status: 'احتياطي' }
              ].map(m => (
                <div 
                  key={m.id}
                  onClick={() => setActiveModel(m.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex justify-between items-center ${
                    activeModel === m.id ? 'border-purple-500 bg-purple-950/20' : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold text-white">{m.name}</h4>
                    <p className="text-[10px] text-slate-400">{m.speed}</p>
                  </div>
                  <span className="text-[10px] text-purple-300 font-bold bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" /> قيود Rate Limits وتوكينات الاستهلاك
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-bold">حد التوكين اليومي لكل طالب (Daily Token Limit):</label>
                <input 
                  type="number" 
                  value={dailyTokenLimit}
                  onChange={(e) => setDailyTokenLimit(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="block text-slate-400 font-bold">حالة استهلاك السيرفر الحالي:</span>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full w-[35%]"></div>
                </div>
                <span className="text-[10px] text-slate-500 block text-left">35% من السعة اليومية المتاحة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Toggles */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Zap className="w-4 h-4 text-amber-400" /> مفاتيح تشغيل وإيقاف ميزات الذكاء الاصطناعي (Feature Toggles)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {Object.entries(toggles).map(([key, enabled]) => (
              <div key={key} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="font-bold text-slate-200 capitalize">{key.replace(/([A-Z])/g, ' ')}</span>
                <button 
                  onClick={() => toggleFeature(key as keyof typeof toggles)}
                  className={`font-bold px-3 py-1 rounded-xl transition ${enabled ? 'bg-emerald-600 text-white' : 'bg-rose-600/20 text-rose-400 border border-rose-500/30'}`}
                >
                  {enabled ? 'نشط' : 'معطل'}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
