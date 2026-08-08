import os

def write_file(rel_path, content):
    full_path = os.path.join('/working_dir/c_2dc39e76906556b1/unimind', rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content.strip())
    print(f"Wrote {rel_path}")

# 1. Faculties
write_file('src/app/admin/faculties/page.tsx', '''
'use client';

import React from 'react';

export default function FacultiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الكليات والشعب الأكاديمية</h1>
          <p className="text-sm text-slate-500">ربط الكليات بالجامعات ونقل المواد التعليمية بين الكليات</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          إضافة كلية جديدة 🏫
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {['كلية الحاسبات والمعلومات', 'كلية الذكاء الاصطناعي', 'كلية الهندسة', 'كلية العلوم', 'كلية التجارة'].map((fac) => (
            <div key={fac} className="p-4 border rounded-xl border-slate-200 dark:border-slate-700 hover:border-sky-500 transition-all">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{fac}</h3>
              <p className="text-xs text-slate-500 mt-1">4 مستويات دراسية • 28 مادة</p>
              <div className="mt-3 flex gap-2">
                <button className="px-3 py-1 bg-sky-50 text-sky-600 rounded-lg text-xs font-bold">المواد والدروس</button>
                <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">نقل مادة 🔄</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
''')

# 2. Levels
write_file('src/app/admin/levels/page.tsx', '''
'use client';

import React from 'react';

export default function LevelsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة المستويات الدراسية (Dynamic Levels)</h1>
          <p className="text-sm text-slate-500">التحكم في مستويات الطلاب (Level 1, Level 2, Level 3, Level 4, إلخ)</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          إضافة مستوى جديد 📊
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((num) => (
          <div key={num} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 font-black text-xl flex items-center justify-center mx-auto mb-3">
              L{num}
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Level {num} — المستوى {num}</h3>
            <p className="text-xs text-slate-400 mt-1">850 طالب مسجل</p>
            <button className="mt-4 w-full py-1.5 bg-slate-100 dark:bg-slate-700 text-xs font-bold rounded-lg">تعديل المستوى</button>
          </div>
        ))}
      </div>
    </div>
  );
}
''')

# 3. Subjects
write_file('src/app/admin/subjects/page.tsx', '''
'use client';

import React from 'react';

export default function SubjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة المواد الدراسية والمحاضرات</h1>
          <p className="text-sm text-slate-500">إضافة الكورسات، أسماء المحاضرين، المحاضرات، الكويزات والملخصات</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          إضافة مادة جديدة 📚
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500">
            <tr>
              <th className="p-4">اسم المادة</th>
              <th className="p-4">الكود</th>
              <th className="p-4">الدكتور / الأستاذ</th>
              <th className="p-4">المستوى</th>
              <th className="p-4">الترم</th>
              <th className="p-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {[
              { name: 'Data Structures & Algorithms', code: 'CS201', doc: 'د. أحمد سالم', lvl: 'Level 2', sem: 'Term 1' },
              { name: 'Artificial Intelligence', code: 'AI301', doc: 'د. محمود حسن', lvl: 'Level 3', sem: 'Term 1' },
              { name: 'Calculus & Linear Algebra', code: 'MATH101', doc: 'د. سارة خليل', lvl: 'Level 1', sem: 'Term 1' }
            ].map((s) => (
              <tr key={s.code} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                <td className="p-4 font-bold text-slate-900 dark:text-white">{s.name}</td>
                <td className="p-4 font-mono text-sky-600 font-bold">{s.code}</td>
                <td className="p-4 text-slate-500">{s.doc}</td>
                <td className="p-4 text-slate-500">{s.lvl}</td>
                <td className="p-4 text-slate-500">{s.sem}</td>
                <td className="p-4 flex gap-2">
                  <button className="px-2.5 py-1 text-xs font-bold rounded-lg bg-sky-50 text-sky-600">المحاضرات (12)</button>
                  <button className="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-100 text-slate-600">تعديل</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
''')

# 4. Files
write_file('src/app/admin/files/page.tsx', '''
'use client';

import React from 'react';

export default function FilesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الملفات والمستندات المرفوعة</h1>
          <p className="text-sm text-slate-500">فحص الملفات (PDF, PPT, DOCX, Images, Videos)، تعيين الحدود، وحظر الملفات المخالفة</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500">
            <tr>
              <th className="p-4">عنوان الملف</th>
              <th className="p-4">النوع</th>
              <th className="p-4">الحجم</th>
              <th className="p-4">صاحب الملف</th>
              <th className="p-4">التنزيلات</th>
              <th className="p-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {[
              { name: 'Lecture 3 - Linked Lists Summary.pdf', type: 'PDF', size: '2.4 MB', owner: 'أحمد حسن', downloads: 340 },
              { name: 'Physics Final Exam Review.docx', type: 'DOCX', size: '1.1 MB', owner: 'محمد علي', downloads: 180 }
            ].map((f) => (
              <tr key={f.name} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                <td className="p-4 font-bold text-slate-900 dark:text-white">{f.name}</td>
                <td className="p-4 font-mono text-sky-600">{f.type}</td>
                <td className="p-4 text-slate-500">{f.size}</td>
                <td className="p-4 text-slate-500">{f.owner}</td>
                <td className="p-4 font-bold text-emerald-600">{f.downloads}</td>
                <td className="p-4 flex gap-2">
                  <button className="px-2 py-1 text-xs font-bold rounded-lg bg-sky-50 text-sky-600">معاينة</button>
                  <button className="px-2 py-1 text-xs font-bold rounded-lg bg-amber-50 text-amber-600">نقل المادة</button>
                  <button className="px-2 py-1 text-xs font-bold rounded-lg bg-red-50 text-red-600">حظر الملف 🚫</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
''')

# 5. AI Management & Prompts
write_file('src/app/admin/ai/page.tsx', '''
'use client';

import React from 'react';

export default function AIManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة نظام الذكاء الاصطناعي (AI Study Room Engine)</h1>
          <p className="text-sm text-slate-500">إعداد النماذج، المفاتيح، حدود الاستخدام، وتفعيل/إيقاف ميزات الشرح والـ Quiz</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          حفظ إعدادات الـ AI 💾
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">⚙️ إعدادات المزود والنموذج</h2>
          <div>
            <label className="block text-xs font-bold mb-1">AI Provider</label>
            <select className="w-full p-2.5 border rounded-xl bg-slate-50 dark:bg-slate-700 text-sm">
              <option>Google Gemini API (موصى به)</option>
              <option>OpenRouter Precision Endpoints</option>
              <option>OpenAI GPT-4o</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">النموذج النشط (Model)</label>
            <input type="text" defaultValue="gemini-1.5-pro" className="w-full p-2.5 border rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Temperature (درجة الإبداع)</label>
            <input type="range" min="0" max="1" step="0.1" defaultValue="0.7" className="w-full" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">🎛️ تفعيل الميزات (Feature Toggles)</h2>
          {[
            { label: 'شات المذاكرة (AI Chat)', desc: 'مساعد ذكي للرد على استفسارات المادة' },
            { label: 'شرح المحاضرة (Explain)', desc: 'شرح الأجزاء المعقدة والمستندات' },
            { label: 'توليد الكويزات (Quiz Generator)', desc: 'إنشاء كويزات تلقائية من المحاضرة' },
            { label: 'الخرائط الذهنية (Mind Maps)', desc: 'توليد خرائط بصيرة تفاعلية' },
            { label: 'وضع الشرح الصوتي (Voice Tutors)', desc: 'المحاكات والتحدث الصوتي مع AI' }
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-2 border-b border-slate-100 dark:border-slate-700">
              <div>
                <p className="font-bold text-sm">{item.label}</p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-sky-600 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
''')

# 6. System Prompts Manager
write_file('src/app/admin/ai/prompts/page.tsx', '''
'use client';

import React from 'react';

export default function AIPromptsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة توجيهات النظام (System Prompts Management)</h1>
          <p className="text-sm text-slate-500">التحكم في برومبتات المعلم العام، الشرح، توليد الأسئلة، واسترجاع النسخ السابقة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { key: 'general_tutor', name: 'المعلم العام (General Tutor)', v: 3 },
          { key: 'explain', name: 'مساعد الشرح التفصيلي (Explain)', v: 2 },
          { key: 'quiz_gen', name: 'مولد الامتحانات (Quiz Generator)', v: 4 },
          { key: 'summarizer', name: 'ملخص المحاضرات (Summarizer)', v: 1 }
        ].map((p) => (
          <div key={p.key} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{p.name}</h3>
              <span className="text-xs font-mono font-bold bg-sky-100 text-sky-800 px-2.5 py-1 rounded-full">إصدار v{p.v}</span>
            </div>
            <textarea
              rows={4}
              defaultValue="أنت المعلم الذكي لمنصة UniMind التعليمية. تشرح المفاهيم الأكاديمية بأسلوب مبسط وواضح باللغة العربية مع دعم المصطلحات الإنجليزية بالجامعة."
              className="w-full p-3 text-xs border rounded-xl bg-slate-50 dark:bg-slate-700/50 font-mono"
            />
            <div className="flex justify-between items-center">
              <button className="px-3 py-1.5 text-xs font-bold bg-sky-600 text-white rounded-lg">حفظ البرومبت 💾</button>
              <button className="px-3 py-1.5 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg">استرجاع النسخة السابقة ⏪</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
''')

# 7. Website Settings
write_file('src/app/admin/settings/page.tsx', '''
'use client';

import React from 'react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إعدادات الموقع ووضع الصيانة (Settings & Maintenance)</h1>
          <p className="text-sm text-slate-500">التحكم في اسم الموقع، التسجيل، وضع الصيانة، وروابط التواصل</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          حفظ كافة الإعدادات 💾
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-6">
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-amber-900 dark:text-amber-300">🛠️ وضع الصيانة (Maintenance Mode)</h3>
            <p className="text-xs text-amber-700 dark:text-amber-400 mt-1">عند تفعيله يظهر للطلاب رسالة "المنصة تحت الصيانة، سنعود قريبًا" مع سماح بدخول الأدمن فقط.</p>
          </div>
          <input type="checkbox" className="w-6 h-6 accent-amber-600 rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">اسم المنصة</label>
            <input type="text" defaultValue="UniMind — منصة الطلاب الذكية" className="w-full p-2.5 border rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">البريد الإلكتروني للدعم</label>
            <input type="email" defaultValue="support@unimind.edu.eg" className="w-full p-2.5 border rounded-xl text-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
''')

# 8. Student Home Page
write_file('src/app/page.tsx', '''
import React from 'react';

export default function StudentHomePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-between p-8" dir="rtl">
      <header className="flex justify-between items-center max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg shadow-sky-600/30">
            U
          </div>
          <span className="font-bold text-2xl tracking-tight">UniMind</span>
        </div>
        <a href="/admin/login" className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 font-bold text-sm rounded-xl transition-all shadow-md">
          دخول الإدارة Admin Dashboard 🚀
        </a>
      </header>

      <main className="max-w-4xl mx-auto text-center my-16 space-y-6">
        <span className="px-4 py-1.5 rounded-full bg-sky-500/10 text-sky-400 font-semibold text-xs border border-sky-500/20">
          🎓 منصة المذاكرة والتفاعل الاجتماعي الذكية للطلاب مجاناً
        </span>
        <h1 className="text-4xl md:text-6xl font-black leading-tight bg-gradient-to-r from-white via-sky-100 to-sky-400 bg-clip-text text-transparent">
          مجموعتك، موادك، ومدرسك الذكي AI في مكان واحد
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          اختر جامعك وكليتك لملاقاة زملائك، رفع وملخصات المحاضرات، حل الكويزات وشرح المواد بالذكاء الاصطناعي مع Gemini.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <button className="px-8 py-4 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-2xl text-base shadow-xl shadow-sky-600/30">
            ابدأ المذاكرة الآن مجاناً 🚀
          </button>
          <a href="/admin/login" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-2xl text-base border border-slate-700">
            لوحة الإدارة /admin
          </a>
        </div>
      </main>

      <footer className="text-center text-sm text-slate-500 py-6 border-t border-slate-800">
        <p className="font-bold text-sky-400 mb-1">
          تم تطوير الموقع بواسطة أخوكم أحمد حسن سالم ♥️😍 01029492347
        </p>
        <p>© 2026 UniMind Social Learning Platform — جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}
''')

print("Part 3 frontend pages completed successfully.")
