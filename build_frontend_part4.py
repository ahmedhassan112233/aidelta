import os

def write_file(rel_path, content):
    full_path = os.path.join('/working_dir/c_2dc39e76906556b1/unimind', rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content.strip())
    print(f"Wrote {rel_path}")

# 1. Moderation Page
write_file('src/app/admin/moderation/page.tsx', '''
'use client';

import React from 'react';

export default function ModerationPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">الرقابة وحظر المحتوى (Content Moderation & Reports)</h1>
          <p className="text-sm text-slate-500">فحص البلاغات المقدمة من الطلاب على المنشورات، التعليقات، والملخصات</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500">
            <tr>
              <th className="p-4">نوع المحتوى</th>
              <th className="p-4">سبب البلاغ</th>
              <th className="p-4">المُبَلِّغ</th>
              <th className="p-4">الحالة</th>
              <th className="p-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {[
              { type: 'منشور', reason: 'محتوى غير لائق أو مزعج', reporter: 'أحمد علي', status: 'معلق' },
              { type: 'ملف مرفوع', reason: 'ملف تالف أو غير مرتبط بالمادة', reporter: 'سارة حسن', status: 'معلق' }
            ].map((r, i) => (
              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                <td className="p-4 font-bold text-slate-900 dark:text-white">{r.type}</td>
                <td className="p-4 text-slate-500">{r.reason}</td>
                <td className="p-4 text-slate-500">{r.reporter}</td>
                <td className="p-4"><span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold">{r.status}</span></td>
                <td className="p-4 flex gap-2">
                  <button className="px-2.5 py-1 text-xs font-bold bg-emerald-50 text-emerald-600 rounded-lg">موافقة وإبقاء</button>
                  <button className="px-2.5 py-1 text-xs font-bold bg-red-50 text-red-600 rounded-lg">حذف المحتوى 🗑️</button>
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

# 2. Community Page
write_file('src/app/admin/community/page.tsx', '''
'use client';

import React from 'react';

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة المجتمع الطلابي والمنشورات</h1>
        <p className="text-sm text-slate-500">متابعة المنشورات الأكثر تفاعلاً، الأسئلة والأجوبة الأكاديمية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { author: 'أحمد سالم', uni: 'جامعة المنصورة', content: 'ملخص Lecture 3 في Data Structures جاهز للتحميل للدفعة!', likes: 45, comments: 12 },
          { author: 'سارة محمد', uni: 'جامعة القاهرة', content: 'حد فاهم Recursion كويس يشرحلي الجزء ده؟', likes: 28, comments: 19 }
        ].map((p, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="font-bold text-slate-800 dark:text-slate-200">{p.author}</span>
              <span>{p.uni}</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{p.content}</p>
            <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t">
              <span>❤️ {p.likes} إعجاب • 💬 {p.comments} تعليق</span>
              <button className="px-2 py-1 bg-red-50 text-red-600 rounded font-bold">حذف 🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
''')

# 3. Chat Audit Page
write_file('src/app/admin/chat/page.tsx', '''
'use client';

import React from 'react';

export default function ChatPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إحصائيات وتدقيق المحادثات (Chat Audit)</h1>
        <p className="text-sm text-slate-500">متابعة رسائل المجموعات والمحادثات مع مراعاة خصوصية الطلاب</p>
      </div>

      <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200 text-sm">
        🔒 <strong>حماية الخصوصية:</strong> قراءة المحادثات الخاصة تتطلب صلاحية <code>chat.audit</code> المخصصة ولا تظهر للأدمن العادي افتراضياً.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">المحادثات النشطة</p>
          <h3 className="text-3xl font-bold text-sky-600 mt-1">1,240</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">الرسائل اليوم</p>
          <h3 className="text-3xl font-bold text-emerald-600 mt-1">18,500</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">المستخدمون النشطون بالشات</p>
          <h3 className="text-3xl font-bold text-purple-600 mt-1">890</h3>
        </div>
      </div>
    </div>
  );
}
''')

# 4. Quizzes Page
write_file('src/app/admin/quizzes/page.tsx', '''
'use client';

import React from 'react';

export default function QuizzesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الاختبارات والكويزات (Quiz Management)</h1>
          <p className="text-sm text-slate-500">إنشاء ونشر كويزات المادة، تحديد الصعوبة، الوقت، ونسب النجاح</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          إنشاء كويز جديد 🧪
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500">
            <tr>
              <th className="p-4">عنوان الكويز</th>
              <th className="p-4">المادة</th>
              <th className="p-4">الصعوبة</th>
              <th className="p-4">المحاولات</th>
              <th className="p-4">متوسط الدرجة</th>
              <th className="p-4">الحالة</th>
              <th className="p-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {[
              { title: 'Quiz 1 - Linked Lists & Arrays', subject: 'Data Structures', diff: 'Medium', attempts: 420, avg: '82%', status: 'منشور' },
              { title: 'Quiz 2 - Search Algorithms', subject: 'Artificial Intelligence', diff: 'Hard', attempts: 290, avg: '71%', status: 'منشور' }
            ].map((q) => (
              <tr key={q.title} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                <td className="p-4 font-bold text-slate-900 dark:text-white">{q.title}</td>
                <td className="p-4 text-slate-500">{q.subject}</td>
                <td className="p-4 font-bold text-sky-600">{q.diff}</td>
                <td className="p-4 text-slate-500">{q.attempts}</td>
                <td className="p-4 font-bold text-emerald-600">{q.avg}</td>
                <td className="p-4"><span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">{q.status}</span></td>
                <td className="p-4 flex gap-2">
                  <button className="px-2.5 py-1 text-xs font-bold bg-sky-50 text-sky-600 rounded-lg">الأسئلة (10)</button>
                  <button className="px-2.5 py-1 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg">تعديل</button>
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

# 5. Study Analytics
write_file('src/app/admin/analytics/page.tsx', '''
'use client';

import React from 'react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">تحليلات وإحصائيات المذاكرة (Study Analytics)</h1>
        <p className="text-sm text-slate-500">متوسط ساعات المذاكرة، المواد الأكثر استخداماً، ومقاييس الأداء الأكاديمي</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">متوسط وقت المذاكرة الأسبوعي</p>
          <h3 className="text-3xl font-bold text-sky-600 mt-1">12.5 ساعة</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">الطلاب النشطون يومياً</p>
          <h3 className="text-3xl font-bold text-emerald-600 mt-1">420 طالب</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">نسبة اجتياز الاختبارات</p>
          <h3 className="text-3xl font-bold text-purple-600 mt-1">84%</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">أسئلة الـ AI المجابة</p>
          <h3 className="text-3xl font-bold text-amber-600 mt-1">8,900</h3>
        </div>
      </div>
    </div>
  );
}
''')

# 6. Notifications Page
write_file('src/app/admin/notifications/page.tsx', '''
'use client';

import React from 'react';

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إرسال الإشعارات الموجهة (Targeted Notifications)</h1>
          <p className="text-sm text-slate-500">توجيه الإشعارات لجميع الطلاب، أو لجامعة، كلية، مستوى، أو مادة محددة</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 max-w-2xl space-y-4">
        <div>
          <label className="block text-xs font-bold mb-1">نطاق الإشعار (Target Audience)</label>
          <select className="w-full p-2.5 border rounded-xl bg-slate-50 dark:bg-slate-700 text-sm">
            <option>عام لكل الطلاب (Global Notification)</option>
            <option>جامعة محددة (University Targeted)</option>
            <option>كلية محددة (Faculty Targeted)</option>
            <option>مستوى محدد (Level Targeted)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">عنوان الإشعار</label>
          <input type="text" placeholder="مثال: تم إضافة ملخص المحاضرة الخامسة..." className="w-full p-2.5 border rounded-xl text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">نص الرسالة</label>
          <textarea rows={3} placeholder="اكتب تفاصيل الإشعار هنا..." className="w-full p-2.5 border rounded-xl text-sm" />
        </div>
        <button className="w-full py-3 bg-sky-600 text-white font-bold rounded-xl shadow-lg shadow-sky-600/30">
          إرسال الإشعار الآن 🚀
        </button>
      </div>
    </div>
  );
}
''')

# 7. Security Center
write_file('src/app/admin/security/page.tsx', '''
'use client';

import React from 'react';

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">مركز الأمان والجلسات (Security Center)</h1>
        <p className="text-sm text-slate-500">مراقبة محاولات الدخول الفاشلة، الجلسات النشطة، حماية Brute Force و CSRF</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">حماية Rate Limiting</p>
          <h3 className="text-xl font-bold text-emerald-600 mt-1">🟢 مفعلة</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">جلسات الأدمن النشطة</p>
          <h3 className="text-xl font-bold text-sky-600 mt-1">2 جلسة</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border text-center">
          <p className="text-xs text-slate-400">محاولات دخول فاشلة (24h)</p>
          <h3 className="text-xl font-bold text-amber-600 mt-1">0 محاولة</h3>
        </div>
      </div>
    </div>
  );
}
''')

# 8. Audit Logs
write_file('src/app/admin/audit-logs/page.tsx', '''
'use client';

import React, { useEffect, useState } from 'react';

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/admin/audit-logs')
      .then((res) => res.json())
      .then((res) => setLogs(res.logs || []));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">سجل العمليات الإدارية (Audit Logs)</h1>
        <p className="text-sm text-slate-500">تسجيل غير قابل للتعديل لكل حركة وإجراء يقوم به أي أدمن بالنظام</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500">
            <tr>
              <th className="p-4">المسؤول</th>
              <th className="p-4">الإجراء</th>
              <th className="p-4">الهدف</th>
              <th className="p-4">الوقت</th>
              <th className="p-4">عنوان IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">جاري تسجيل العمليات...</td>
              </tr>
            ) : (
              logs.map((l) => (
                <tr key={l._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                  <td className="p-4 font-bold text-sky-600">{l.adminUsername}</td>
                  <td className="p-4 font-mono text-slate-800 dark:text-slate-200">{l.action}</td>
                  <td className="p-4 text-slate-500">{l.target}</td>
                  <td className="p-4 text-slate-400">{new Date(l.createdAt).toLocaleString('ar-EG')}</td>
                  <td className="p-4 font-mono text-xs text-slate-500">{l.ip || '127.0.0.1'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
''')

# 9. System Health Page
write_file('src/app/admin/system/page.tsx', '''
'use client';

import React from 'react';

export default function SystemHealthPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">صحة النظام والنسخ الاحتياطي (System Health & Backup)</h1>
          <p className="text-sm text-slate-500">حالة الخدمات، التخزين السحابي، قاعدة البيانات، وتصدير البيانات</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold shadow-md">
          إنشاء نسخة احتياطية 💾
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: '🟢 قاعدة البيانات MongoDB', status: 'Online - 2.4 GB' },
          { name: '🟢 خادم API & Vercel', status: 'Operational' },
          { name: '🟢 AI Provider (Gemini)', status: 'Connected & Active' },
          { name: '🟢 التخزين السحابي Cloud Storage', status: '18.5 GB / 100 GB' },
          { name: '🟢 نظام التوثيق Secure JWT', status: 'Healthy' },
          { name: '🟢 Realtime Socket Server', status: 'Connected' }
        ].map((s) => (
          <div key={s.name} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white">{s.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{s.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
''')

print("Part 4 frontend pages finished.")
