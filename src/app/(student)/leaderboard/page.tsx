'use client';

import React from 'react';

export default function LeaderboardPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6" dir="rtl">
      <div className="text-center">
        <h1 className="text-3xl font-black text-white">🏆 ترتيب الطلاب (Leaderboard)</h1>
        <p className="text-sm text-slate-400 mt-1">تنافس مع زملائك بالدفعة واجمع نقاط الـ XP من حل الكويزات والمساعدة</p>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-800/50 text-slate-400">
            <tr>
              <th className="p-4">الترتيب</th>
              <th className="p-4">اسم الطالب</th>
              <th className="p-4">النقاط (XP)</th>
              <th className="p-4">الـ Streak</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {[
              { rank: '🥇 1', name: 'أحمد حسن سالم', xp: '2,450 XP', streak: '7 أيام 🔥' },
              { rank: '🥈 2', name: 'محمد علي السيد', xp: '2,210 XP', streak: '5 أيام 🔥' },
              { rank: '🥉 3', name: 'سارة محمود خليل', xp: '1,980 XP', streak: '12 يوم 🔥' }
            ].map((u) => (
              <tr key={u.name} className="hover:bg-slate-800/40">
                <td className="p-4 font-black text-base text-amber-400">{u.rank}</td>
                <td className="p-4 font-bold text-white">{u.name}</td>
                <td className="p-4 font-bold text-purple-400">{u.xp}</td>
                <td className="p-4 font-bold text-amber-400">{u.streak}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}