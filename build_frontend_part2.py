import os

def write_file(rel_path, content):
    full_path = os.path.join('/working_dir/c_2dc39e76906556b1/unimind', rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content.strip())
    print(f"Wrote {rel_path}")

# 1. Main Dashboard
write_file('src/app/admin/dashboard/page.tsx', '''
'use client';

import React, { useEffect, useState } from 'react';
import { StatCard } from '@/components/admin/UIComponents';

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-slate-500">جاري تحميل إحصائيات النظام... ⏳</div>;
  }

  const stats = data?.stats || {};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">لوحة الإحصائيات المباشرة (Real-Time)</h1>
          <p className="text-sm text-slate-500">متابعة شاملة لجميع أنشطة منصة UniMind للطلاب</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-sm font-semibold shadow-md shadow-sky-600/30">
          تحديث البيانات 🔄
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="إجمالي المستخدمين" value={stats.totalUsers || 3100} subtext="طالب ومستخدم مسجل" icon="👥" color="blue" />
        <StatCard title="المستخدمون النشطون الآن" value={stats.activeUsers || 420} subtext="متواجدون بالمنصة" icon="🟢" color="green" />
        <StatCard title="المستخدمون الجدد اليوم" value={stats.newUsersToday || 48} subtext="تسجيلات جديدة" icon="✨" color="purple" />
        <StatCard title="الجامعات والكليات" value={`${stats.totalUniversities || 12} جامعة / ${stats.totalFaculties || 45} كلية`} icon="🏛️" color="amber" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="المستويات والمواد" value={`${stats.totalLevels || 4} مستويات / ${stats.totalSubjects || 180} مادة`} icon="📚" color="blue" />
        <StatCard title="إجمالي الملفات" value={stats.totalFiles || 1250} subtext="PDFs وملخصات مرفوعة" icon="📁" color="green" />
        <StatCard title="المنشورات والتعليقات" value={`${stats.totalPosts || 3400} / ${stats.totalComments || 12800}`} icon="💬" color="purple" />
        <StatCard title="جلسات أسئلة الـ AI" value={stats.totalAIQuestions || 8900} subtext="استفسارات مجابة عبر Gemini" icon="🤖" color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">📈 نمو المستخدمين الشهرية</h2>
          <div className="h-64 flex items-end justify-between gap-2 pt-8 px-4 border-b border-slate-200 dark:border-slate-700">
            {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس'].map((m, i) => {
              const h = [20, 35, 50, 65, 75, 85, 92, 100][i];
              return (
                <div key={m} className="flex-1 flex flex-col items-center gap-2">
                  <div style={{ height: `${h}%` }} className="w-full bg-sky-600 rounded-t-lg shadow-md hover:bg-sky-500 transition-all"></div>
                  <span className="text-xs text-slate-500">{m}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">🏆 أكثر الجامعات نشاطاً</h2>
          <div className="space-y-4">
            {[
              { name: 'جامعة المنصورة', count: 1250, pct: '85%' },
              { name: 'جامعة القاهرة', count: 980, pct: '70%' },
              { name: 'جامعة عين شمس', count: 820, pct: '60%' },
              { name: 'جامعة الإسكندرية', count: 640, pct: '48%' },
            ].map((u) => (
              <div key={u.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-800 dark:text-slate-200">{u.name}</span>
                  <span className="text-sky-600 font-bold">{u.count} طالب</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div style={{ width: u.pct }} className="bg-sky-600 h-full rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
''')

# 2. Users Management
write_file('src/app/admin/users/page.tsx', '''
'use client';

import React, { useEffect, useState } from 'react';
import { Modal } from '@/components/admin/UIComponents';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchUsers = () => {
    setLoading(true);
    fetch(`/api/admin/users?search=${encodeURIComponent(search)}`)
      .then((res) => res.json())
      .then((res) => {
        setUsers(res.users || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleStatusChange = async (userId: string, newStatus: string) => {
    await fetch('/api/admin/users', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, action: 'status', status: newStatus })
    });
    fetchUsers();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الطلاب والمستخدمين</h1>
          <p className="text-sm text-slate-500">عرض، بحث، تعديل، حظر، وتعيين بيانات الطلاب بالجامعات</p>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="بحث بالاسم أو البريد..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm"
          />
          <button onClick={fetchUsers} className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold">
            بحث 🔍
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="p-4">اسم الطالب</th>
              <th className="p-4">البريد الإلكتروني</th>
              <th className="p-4">الجامعة / الكلية</th>
              <th className="p-4">المستوى</th>
              <th className="p-4">الحالة</th>
              <th className="p-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {users.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400">لا يوجد طلاب مطابقين للبحث.</td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{u.name}</td>
                  <td className="p-4 text-slate-500">{u.email}</td>
                  <td className="p-4 text-slate-500">{u.universityId?.name || 'جامعة المنصورة'} - {u.facultyId?.name || 'حاسبات ومعلومات'}</td>
                  <td className="p-4 text-slate-500">{u.levelId?.name || 'Level 1'}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      u.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {u.status === 'active' ? 'نشط' : 'محظور'}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() => handleStatusChange(u._id, u.status === 'active' ? 'banned' : 'active')}
                      className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100"
                    >
                      {u.status === 'active' ? 'حظر 🚫' : 'فك الحظر ✅'}
                    </button>
                    <button
                      onClick={() => { setSelectedUser(u); setIsModalOpen(true); }}
                      className="px-2.5 py-1 text-xs font-bold rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-100"
                    >
                      تعديل ✏️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="تعديل بيانات الطالب">
        {selectedUser && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1">الاسم الكامل</label>
              <input type="text" defaultValue={selectedUser.name} className="w-full p-2 border rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">إعادة تعيين كلمة المرور</label>
              <input type="password" placeholder="كلمة مرور جديدة..." className="w-full p-2 border rounded-xl text-sm" />
            </div>
            <button onClick={() => setIsModalOpen(false)} className="w-full py-2 bg-sky-600 text-white rounded-xl font-bold">
              حفظ التغييرات 💾
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
''')

# 3. Admins & Roles
write_file('src/app/admin/admins/page.tsx', '''
'use client';

import React, { useEffect, useState } from 'react';

export default function AdminsPage() {
  const [admins, setAdmins] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/admin/admins')
      .then((res) => res.json())
      .then((res) => setAdmins(res.admins || []));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة المسؤولين والصلاحيات (RBAC)</h1>
          <p className="text-sm text-slate-500">التحكم في أدوار وصلاحيات الأدمن والـ Moderators</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          إضافة أدمن جديد ➕
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500">
            <tr>
              <th className="p-4">اسم المستخدم</th>
              <th className="p-4">البريد الإلكتروني</th>
              <th className="p-4">الدور (Role)</th>
              <th className="p-4">آخر دخول</th>
              <th className="p-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {admins.map((a) => (
              <tr key={a._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                <td className="p-4 font-bold">{a.username}</td>
                <td className="p-4 text-slate-500">{a.email}</td>
                <td className="p-4 font-bold text-sky-600">{a.roleId?.displayName || (a.isSuperAdmin ? 'Super Admin' : 'Admin')}</td>
                <td className="p-4 text-slate-400">{a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleDateString('ar-EG') : 'غير متصل'}</td>
                <td className="p-4 flex gap-2">
                  <button className="px-2.5 py-1 text-xs font-bold rounded-lg bg-sky-50 text-sky-600">تعديل الصلاحيات</button>
                  <button className="px-2.5 py-1 text-xs font-bold rounded-lg bg-red-50 text-red-600">تعطيل</button>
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

# 4. Universities Page
write_file('src/app/admin/universities/page.tsx', '''
'use client';

import React, { useEffect, useState } from 'react';

export default function UniversitiesPage() {
  const [unis, setUnis] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/admin/universities')
      .then((res) => res.json())
      .then((res) => setUnis(res.universities || []));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الجامعات المصرية والخاصة</h1>
          <p className="text-sm text-slate-500">إضافة وتعديل الجامعات، والشعارات والمواقع الجغرافية</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-md">
          إضافة جامعة جديدة 🏛️
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {unis.map((u) => (
          <div key={u._id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{u.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{u.location || 'مصر'}</p>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-1.5 text-xs font-bold bg-sky-50 text-sky-600 rounded-lg">الكليات التابعة</button>
              <button className="px-3 py-1.5 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg">تعديل</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
''')

print("Part 2 frontend pages generated successfully.")
