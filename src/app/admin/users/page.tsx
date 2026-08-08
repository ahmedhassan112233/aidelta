'use client';

import React, { useState, useEffect } from 'react';

export default function UsersManagementPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [editName, setEditName] = useState('');
  const [msg, setMsg] = useState('');

  const fetchUsers = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (statusFilter) params.append('status', statusFilter);

    fetch()
      .then((r) => r.json())
      .then((d) => {
        setUsers(d.users || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, [search, statusFilter]);

  const handleStatusChange = async (userId: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action: 'status', status: newStatus })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMsg();
      fetchUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('هل أنت تأكد من إرادة حذف هذا المستخدم نهائياً؟')) return;
    try {
      const res = await fetch(, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMsg('تم حذف المستخدم بنجاح');
      fetchUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !newPassword) return;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: selectedUser._id, action: 'reset_password', newPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      alert('تم تغيير كلمة المرور بنجاح!');
      setShowResetModal(false);
      setNewPassword('');
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: selectedUser._id, action: 'update_profile', name: editName })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      alert('تم تحديث البيانات بنجاح!');
      setShowEditModal(false);
      fetchUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Title & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">إدارة الطلاب والمستخدمين 👥</h1>
          <p className="text-xs text-slate-500">البحث والتصفية، التعديل، الحظر، إعادة تعيين كلمة المرور، وسجل النشاط</p>
        </div>
        <button onClick={fetchUsers} className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl shadow-md">
          تحديث القائمة 🔄
        </button>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold">
          ✅ {msg}
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 relative w-full">
          <input
            type="text"
            placeholder="بحث بالاسم أو البريد الإلكتروني..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-xl pr-9 pl-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <span className="absolute right-3 top-2 text-slate-400 text-xs">🔍</span>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
        >
          <option value="">جميع الحالات</option>
          <option value="active">نشط (Active)</option>
          <option value="disabled">معطل (Disabled)</option>
          <option value="banned">محظور (Banned)</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3.5">المستخدم</th>
                <th className="p-3.5">الجامعة / الكلية</th>
                <th className="p-3.5">الحالة</th>
                <th className="p-3.5">م نقاط XP</th>
                <th className="p-3.5">تاريخ التسجيل</th>
                <th className="p-3.5 text-center">الإجراءات والتحكم</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-slate-800 dark:text-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">جاري تحميل بيانات المستخدمين... ⏳</td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">لا يوجد مستخدمين يطابقون خيارات البحث</td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-xs shadow">
                          {u.name?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{u.name}</p>
                          <p className="text-[11px] text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-3.5 text-slate-600 dark:text-slate-300">
                      {u.universityId?.name || 'جامعة غير محددة'} / {u.facultyId?.name || 'كلية عامة'}
                    </td>

                    <td className="p-3.5">
                      <span className={}>
                        {u.status === 'active' ? '🟢 نشط' : u.status === 'disabled' ? '🟡 معطل' : '🔴 محظور'}
                      </span>
                    </td>

                    <td className="p-3.5 font-bold text-sky-600 dark:text-sky-400">
                      ⚡ {u.totalXP || 0} XP
                    </td>

                    <td className="p-3.5 text-slate-400 text-[11px]">
                      {new Date(u.createdAt).toLocaleDateString('ar-EG')}
                    </td>

                    <td className="p-3.5">
                      <div className="flex items-center justify-center gap-1.5 flex-wrap">
                        <button
                          onClick={() => { setSelectedUser(u); setEditName(u.name); setShowEditModal(true); }}
                          className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 text-[11px] font-semibold"
                        >
                          ✏️ تعديل
                        </button>

                        {u.status !== 'active' ? (
                          <button
                            onClick={() => handleStatusChange(u._id, 'active')}
                            className="px-2 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 text-[11px] font-semibold"
                          >
                            ✅ تفعيل
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(u._id, 'disabled')}
                            className="px-2 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 text-[11px] font-semibold"
                          >
                            ⏸️ تعطيل
                          </button>
                        )}

                        {u.status !== 'banned' ? (
                          <button
                            onClick={() => handleStatusChange(u._id, 'banned')}
                            className="px-2 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 text-[11px] font-semibold"
                          >
                            🚫 حظر
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(u._id, 'active')}
                            className="px-2 py-1 rounded-md bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300 text-[11px] font-semibold"
                          >
                            🔓 إلغاء الحظر
                          </button>
                        )}

                        <button
                          onClick={() => { setSelectedUser(u); setShowResetModal(true); }}
                          className="px-2 py-1 rounded-md bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 text-[11px] font-semibold"
                        >
                          🔑 كلمة المرور
                        </button>

                        <button
                          onClick={() => { setSelectedUser(u); setShowActivityModal(true); }}
                          className="px-2 py-1 rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 text-[11px] font-semibold"
                        >
                          📊 النشاط
                        </button>

                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="px-2 py-1 rounded-md bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 text-[11px] font-semibold"
                        >
                          🗑️ حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals for Edit, Reset Password, View Activity */}
      {showResetModal && selectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full border border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">إعادة تعيين كلمة المرور</h3>
            <p className="text-xs text-slate-400">المستخدم: {selectedUser.name} ({selectedUser.email})</p>
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">كلمة المرور الجديدة</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowResetModal(false)} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-xs rounded-xl font-bold">إلغاء</button>
                <button type="submit" className="px-4 py-2 bg-sky-600 text-white text-xs rounded-xl font-bold">تحديث 🔑</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditModal && selectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full border border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">تعديل اسم وبيانات الطالب</h3>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">الاسم بالكامل</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-xs rounded-xl font-bold">إلغاء</button>
                <button type="submit" className="px-4 py-2 bg-sky-600 text-white text-xs rounded-xl font-bold">حفظ التغييرات 💾</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showActivityModal && selectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-lg w-full border border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">سجل نشاط المستخدم 📊</h3>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 max-h-60 overflow-y-auto p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
              <p>👤 **الاسم**: {selectedUser.name}</p>
              <p>📧 **البريد**: {selectedUser.email}</p>
              <p>⚡ **إجمالي النقاط (XP)**: {selectedUser.totalXP || 0}</p>
              <p>🔥 **أيام التتابع (Streak)**: {selectedUser.streakDays || 0} يوم</p>
              <p>⏱️ **آخر تواجد**: {selectedUser.lastActiveAt ? new Date(selectedUser.lastActiveAt).toLocaleString('ar-EG') : 'غير معروف'}</p>
              <p>📅 **تاريخ الانضمام**: {new Date(selectedUser.createdAt).toLocaleString('ar-EG')}</p>
            </div>
            <div className="flex justify-end">
              <button onClick={() => setShowActivityModal(false)} className="px-4 py-2 bg-sky-600 text-white text-xs rounded-xl font-bold">إغلاق</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
