'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, Search, Plus, Sparkles, BookOpen, GraduationCap, 
  Layers, Filter, ChevronLeft, Shield, ArrowRight
} from 'lucide-react';
import Link from 'next/link';

interface Group {
  id: string;
  name: string;
  description: string;
  image: string;
  type: 'academic' | 'subject' | 'study_room' | 'club';
  universityId?: string;
  facultyId?: string;
  level?: number;
  subjectName?: string;
  memberCount: number;
}

export default function GroupsDiscoveryPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [recommended, setRecommended] = useState<Group[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedLevel, setSelectedLevel] = useState<string>('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Group Form State
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDesc, setNewGroupNameDesc] = useState('');
  const [newGroupType, setNewGroupType] = useState('subject');
  const [newGroupLevel, setNewGroupLevel] = useState('2');

  useEffect(() => {
    fetchGroups();
  }, [searchQuery, selectedType, selectedLevel]);

  const fetchGroups = async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('q', searchQuery);
      if (selectedType) params.append('type', selectedType);
      if (selectedLevel) params.append('level', selectedLevel);

      const res = await fetch();
      const data = await res.json();
      if (data.success) {
        setGroups(data.groups);
        setRecommended(data.recommended || []);
      }
    } catch (err) {
      console.error('Error fetching groups', err);
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;

    try {
      const res = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newGroupName,
          description: newGroupDesc,
          type: newGroupType,
          level: newGroupLevel
        })
      });

      const data = await res.json();
      if (data.success) {
        setShowCreateModal(false);
        setNewGroupName('');
        setNewGroupNameDesc('');
        fetchGroups();
      }
    } catch (err) {
      alert('فشل في إنشاء المجموعة');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans dir-rtl" dir="rtl">
      <div className="max-w-7xl w-full mx-auto p-4 md:p-8 flex-1 flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-slate-900 to-slate-900/60 p-6 md:p-8 rounded-3xl border border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>المجموعات والأسر الأكاديمية</span>
            </div>
            <h1 className="text-3xl font-black text-white">استكشف المجموعات الدراسية</h1>
            <p className="text-slate-400 text-sm mt-1">انضم إلى مجموعات دفعتك وموادك المخصصة للمذاكرة التفاعلية</p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-sky-600/25 transition"
          >
            <Plus className="w-5 h-5" />
            <span>إنشاء مجموعة جديدة</span>
          </button>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl flex flex-wrap gap-4 items-center justify-between">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
            <input
              type="text"
              placeholder="ابحث باسم المجموعة أو المادة..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
            >
              <option value="">جميع الأنماط</option>
              <option value="subject">مادة دراسية</option>
              <option value="academic">دفعة أكاديمية</option>
              <option value="study_room">غرفة مذاكرة</option>
            </select>

            <select
              value={selectedLevel}
              onChange={e => setSelectedLevel(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
            >
              <option value="">جميع المستويات</option>
              <option value="1">المستوى الأول</option>
              <option value="2">المستوى الثاني</option>
              <option value="3">المستوى الثالث</option>
              <option value="4">المستوى الرابع</option>
            </select>
          </div>
        </div>

        {/* Recommended Groups Section */}
        {recommended.length > 0 && !searchQuery && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-white">مجموعات مقترحة لك</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommended.map(group => (
                <div
                  key={group.id}
                  className="bg-slate-900 border border-slate-800 hover:border-sky-500/50 p-5 rounded-3xl flex items-center justify-between transition group shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg">
                      {group.name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-white group-hover:text-sky-400 transition">{group.name}</h3>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-1">{group.description}</p>
                      <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                        <span>👥 {group.memberCount} عضو</span>
                        <span>• المستوى {group.level || 1}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={}
                    className="bg-slate-800 hover:bg-sky-600 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1"
                  >
                    <span>دخول</span>
                    <ChevronLeft className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Groups Grid */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4">جميع المجموعات المتاحة</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {groups.map(group => (
              <div
                key={group.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-700 transition shadow-xl"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-sky-400 text-base">
                      {group.name[0]}
                    </div>
                    <span className="bg-slate-950 border border-slate-800 text-sky-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {group.type === 'subject' ? 'مادة' : group.type === 'academic' ? 'دفعة' : 'غرفة مذاكرة'}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-base mb-2">{group.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">{group.description}</p>
                </div>

                <div className="border-t border-slate-800/80 pt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500">👥 {group.memberCount} عضو</span>

                  <Link
                    href={}
                    className="bg-sky-600/20 hover:bg-sky-600 text-sky-400 hover:text-white border border-sky-500/30 font-bold px-4 py-1.5 rounded-xl text-xs transition"
                  >
                    عرض المجموعة
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4">إنشاء مجموعة دراسية جديدة</h2>

            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">اسم المجموعة</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مجموعة الذكاء الاصطناعي 2026"
                  value={newGroupName}
                  onChange={e => setNewGroupName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">الوصف</label>
                <textarea
                  placeholder="وصف مختصر لمبادئ وأهداف المجموعة..."
                  value={newGroupDesc}
                  onChange={e => setNewGroupNameDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sky-500 h-24"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">النمط</label>
                  <select
                    value={newGroupType}
                    onChange={e => setNewGroupType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
                  >
                    <option value="subject">مادة دراسية</option>
                    <option value="academic">دفعة كليتك</option>
                    <option value="study_room">غرفة مذاكرة</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">المستوى</label>
                  <select
                    value={newGroupLevel}
                    onChange={e => setNewGroupLevel(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
                  >
                    <option value="1">المستوى 1</option>
                    <option value="2">المستوى 2</option>
                    <option value="3">المستوى 3</option>
                    <option value="4">المستوى 4</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-sky-600 hover:bg-sky-500 text-white font-bold py-2.5 rounded-xl transition text-sm"
                >
                  إنشاء
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2.5 rounded-xl transition text-sm"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
