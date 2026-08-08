'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  Search, Users, UserPlus, UserCheck, MessageSquare, Filter, 
  GraduationCap, BookOpen, Layers, Sparkles, Building2, Shield, Heart
} from 'lucide-react';

interface StudentCard {
  _id: string;
  name: string;
  username: string;
  avatar?: string;
  bio?: string;
  university: string;
  faculty: string;
  department: string;
  level: number;
  semester?: number;
  XP: number;
  rank: string;
  isFollowing: boolean;
  followersCount: number;
  commonSubjectsCount: number;
  commonGroupsCount: number;
}

export default function StudentsDiscoveryPage() {
  const [searchTerm, setSearchParams] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [universityFilter, setUniversityFilter] = useState('');
  const [facultyFilter, setFacultyFilter] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [interestFilter, setInterestFilter] = useState('');
  const [sectionFilter, setSectionFilter] = useState('all');

  const [students, setStudents] = useState<StudentCard[]>([]);
  const [sections, setSections] = useState<{ [key: string]: StudentCard[] }>({});
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [followLoadingMap, setFollowLoadingMap] = useState<{ [key: string]: boolean }>({});

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.append('q', debouncedSearch);
      if (universityFilter) params.append('university', universityFilter);
      if (facultyFilter) params.append('faculty', facultyFilter);
      if (deptFilter) params.append('department', deptFilter);
      if (levelFilter) params.append('level', levelFilter);
      if (subjectFilter) params.append('subject', subjectFilter);
      if (interestFilter) params.append('interests', interestFilter);
      if (sectionFilter) params.append('section', sectionFilter);
      params.append('page', pagination.page.toString());
      params.append('limit', pagination.limit.toString());

      const res = await fetch(`/api/students?${params.toString()}`);
      const data = await res.json();

      if (data.success) {
        setStudents(data.students || []);
        setSections(data.sections || {});
        setPagination(data.pagination || { page: 1, limit: 12, total: 0, totalPages: 1 });
      } else {
        // Fallback demo students if server returns empty
        setStudents(fallbackDemoStudents);
      }
    } catch (err) {
      setStudents(fallbackDemoStudents);
    } finally {
      setLoading(false);
    }
  }, [
    debouncedSearch, universityFilter, facultyFilter, deptFilter, 
    levelFilter, subjectFilter, interestFilter, sectionFilter, pagination.page
  ]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleFollowToggle = async (studentId: string, currentStatus: boolean) => {
    setFollowLoadingMap(prev => ({ ...prev, [studentId]: true }));
    try {
      const res = await fetch(`/api/users/${studentId}/follow`, { method: 'POST' });
      const data = await res.json();

      if (data.success) {
        setStudents(prev =>
          prev.map(s => s._id === studentId ? { 
            ...s, 
            isFollowing: data.isFollowing, 
            followersCount: data.followersCount 
          } : s)
        );
      } else {
        // Optimistic UI toggle for demo/unauthenticated fallback
        setStudents(prev =>
          prev.map(s => s._id === studentId ? { ...s, isFollowing: !currentStatus } : s)
        );
      }
    } catch (err) {
      setStudents(prev =>
        prev.map(s => s._id === studentId ? { ...s, isFollowing: !currentStatus } : s)
      );
    } finally {
      setFollowLoadingMap(prev => ({ ...prev, [studentId]: false }));
    }
  };

  const clearAllFilters = () => {
    setSearchParams('');
    setUniversityFilter('');
    setFacultyFilter('');
    setDeptFilter('');
    setLevelFilter('');
    setSubjectFilter('');
    setInterestFilter('');
    setSectionFilter('all');
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  return (
    <div className=\"min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col dir-rtl\" dir=\"rtl\">
      {/* Top Header Navbar */}
      <nav className=\"bg-slate-900/90 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md\">
        <div className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between\">
          <div className=\"flex items-center gap-3\">
            <Link href=\"/\" className=\"flex items-center gap-2\">
              <div className=\"w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-sky-500/20\">
                U
              </div>
              <span className=\"font-black text-xl text-white tracking-tight\">UniMind</span>
            </Link>
            <div className=\"hidden md:flex items-center gap-6 text-sm text-slate-300 mr-8\">
              <Link href=\"/dashboard\" className=\"hover:text-white transition-colors\">لوحة التحكم</Link>
              <Link href=\"/students\" className=\"text-sky-400 font-bold border-b-2 border-sky-500 pb-1 flex items-center gap-1.5\">
                <Users className=\"w-4 h-4\" />
                <span>اكتشف زملاءك</span>
              </Link>
              <Link href=\"/community\" className=\"hover:text-white transition-colors\">مجتمع الكلية</Link>
              <Link href=\"/study-room\" className=\"hover:text-white transition-colors\">غرفة AI</Link>
              <Link href=\"/chat\" className=\"hover:text-white transition-colors\">الدردشة</Link>
            </div>
          </div>

          <div className=\"flex items-center gap-3\">
            <Link 
              href=\"/profile\" 
              className=\"bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-2 border border-slate-700\"
            >
              <span>ملفي الشخصي</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className=\"bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-950 border-b border-slate-800 py-10 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden\">
        <div className=\"max-w-4xl mx-auto space-y-4 relative z-10\">
          <div className=\"inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 border border-sky-500/20 px-4 py-1.5 rounded-full text-xs font-semibold\">
            <Users className=\"w-4 h-4\" />
            <span>شبكة الطلاب الجامعية المفتوحة</span>
          </div>

          <h1 className=\"text-3xl sm:text-5xl font-black text-white tracking-tight\">
            اكتشف زملاءك <span className=\"text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500\">في الجامعة والكلية</span>
          </h1>

          <p className=\"text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed\">
            ابحث وتواصل مع زملائك في كل الجامعات والكليات والمستويات الدراسية. اعثر على زملائك في نفس المادة، تبادل الملاحظات والملخصات، وابدأ دراستك الجماعية الآن.
          </p>
        </div>
      </header>

      {/* Main Container */}
      <main className=\"flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8\">
        
        {/* AdSense Discovery Banner Placeholder */}
        <div className=\"w-full bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl p-3 text-center text-xs text-slate-500 flex flex-col items-center justify-center gap-1 min-h-[60px]\">
          <span className=\"uppercase tracking-widest text-[10px] text-slate-600 font-semibold\">إعلان AdSense Student Discovery Banner</span>
          <span>مساحة إعلانية مخصصة لكورسات ودورات الطلاب الجامعيين</span>
        </div>

        {/* Combined Filter & Search Card */}
        <div className=\"bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6\">
          <div className=\"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800\">
            <div className=\"flex items-center gap-2\">
              <Filter className=\"w-5 h-5 text-sky-400\" />
              <h2 className=\"font-bold text-base text-white\">البحث والفلترة المجمعة للطلاب</h2>
            </div>

            <button
              onClick={clearAllFilters}
              className=\"text-xs text-slate-400 hover:text-sky-400 transition underline font-medium\"
            >
              إعادة ضبط جميع الفلاتر
            </button>
          </div>

          {/* Combined Search Inputs */}
          <div className=\"grid grid-cols-1 md:grid-cols-3 gap-4\">
            {/* Search Input (Name, Username, Email, Bio) */}
            <div className=\"relative md:col-span-3\">
              <Search className=\"absolute right-4 top-3.5 w-5 h-5 text-slate-400\" />
              <input
                type=\"text\"
                value={searchTerm}
                onChange={(e) => setSearchParams(e.target.value)}
                placeholder=\"ابحث بالاسم، اسم المستخدم، البريد الإلكتروني، أو القسم... (يتم الحفاظ على خصوصية البريد)\"
                className=\"w-full bg-slate-950 border border-slate-800 rounded-2xl pr-12 pl-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition\"
              />
            </div>

            {/* University Filter */}
            <div>
              <label className=\"block text-xs font-semibold text-slate-400 mb-1.5\">الجامعة</label>
              <select
                value={universityFilter}
                onChange={(e) => setUniversityFilter(e.target.value)}
                className=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500\"
              >
                <option value=\"\">جميع الجامعات (دخول مفتوح)</option>
                <option value=\"جامعة المنصورة\">جامعة المنصورة</option>
                <option value=\"جامعة القاهرة\">جامعة القاهرة</option>
                <option value=\"جامعة عين شمس\">جامعة عين شمس</option>
                <option value=\"جامعة الإسكندرية\">جامعة الإسكندرية</option>
              </select>
            </div>

            {/* Faculty Filter */}
            <div>
              <label className=\"block text-xs font-semibold text-slate-400 mb-1.5\">الكلية</label>
              <select
                value={facultyFilter}
                onChange={(e) => setFacultyFilter(e.target.value)}
                className=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500\"
              >
                <option value=\"\">جميع الكليات</option>
                <option value=\"كلية الحاسبات والذكاء الاصطناعي\">كلية الحاسبات والذكاء الاصطناعي</option>
                <option value=\"كلية الهندسة\">كلية الهندسة</option>
                <option value=\"كلية العلوم\">كلية العلوم</option>
                <option value=\"كلية الطب\">كلية الطب</option>
              </select>
            </div>

            {/* Department Filter */}
            <div>
              <label className=\"block text-xs font-semibold text-slate-400 mb-1.5\">القسم الأكاديمي</label>
              <input
                type=\"text\"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                placeholder=\"مثال: علوم الحاسب، الذكاء الاصطناعي...\"
                className=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500\"
              />
            </div>

            {/* Level Filter */}
            <div>
              <label className=\"block text-xs font-semibold text-slate-400 mb-1.5\">المستوى الدراسي</label>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500\"
              >
                <option value=\"\">جميع المستويات</option>
                <option value=\"1\">المستوى الأول (Level 1)</option>
                <option value=\"2\">المستوى الثاني (Level 2)</option>
                <option value=\"3\">المستوى الثالث (Level 3)</option>
                <option value=\"4\">المستوى الرابع (Level 4)</option>
              </select>
            </div>

            {/* Subject Filter */}
            <div>
              <label className=\"block text-xs font-semibold text-slate-400 mb-1.5\">المادة الدراسية</label>
              <input
                type=\"text\"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                placeholder=\"مثال: البرمجة، هياكل البيانات...\"
                className=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500\"
              />
            </div>

            {/* Section Category Tabs Filter */}
            <div>
              <label className=\"block text-xs font-semibold text-slate-400 mb-1.5\">نطاق الاستكشاف</label>
              <select
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value)}
                className=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500\"
              >
                <option value=\"all\">الكل (جميع النتائج)</option>
                <option value=\"same_uni\">زملاء من نفس الجامعة 🏛️</option>
                <option value=\"same_faculty\">زملاء من نفس الكلية 🎓</option>
                <option value=\"same_dept\">زملاء من نفس القسم 🔬</option>
                <option value=\"same_level\">زملاء من نفس المستوى 📚</option>
                <option value=\"same_subject\">طلاب يدرسون نفس المادة 📖</option>
                <option value=\"suggested\">أشخاص قد تعرفهم ✨</option>
              </select>
            </div>
          </div>
        </div>

        {/* Discovery Sections Highlights (Horizontal Scroll Sections) */}
        {!debouncedSearch && sectionFilter === 'all' && (
          <div className=\"space-y-8\">
            {/* 1. زملاء من نفس الجامعة */}
            <DiscoverySection
              title=\"زملاء من نفس الجامعة 🏛️\"
              subtitle=\"طلاب يدرسون في نفس جامعتك إمكانيات التواصل المباشر مفتوحة\"
              students={sections.sameUni || fallbackDemoStudents.slice(0, 4)}
              onFollow={handleFollowToggle}
              followLoadingMap={followLoadingMap}
            />

            {/* 2. زملاء من نفس الكلية */}
            <DiscoverySection
              title=\"زملاء من نفس الكلية 🎓\"
              subtitle=\"طلاب مسجلون في نفس كليتك\"
              students={sections.sameFaculty || fallbackDemoStudents.slice(1, 5)}
              onFollow={handleFollowToggle}
              followLoadingMap={followLoadingMap}
            />

            {/* 3. طلاب يدرسون نفس المادة */}
            <DiscoverySection
              title=\"طلاب يدرسون نفس المادة 📖\"
              subtitle=\"تشارك معهم الملخصات والمناقشات الأكاديمية والمراجعة\"
              students={sections.sameSubject || fallbackDemoStudents.slice(2, 6)}
              onFollow={handleFollowToggle}
              followLoadingMap={followLoadingMap}
            />

            {/* 4. أشخاص قد تعرفهم */}
            <DiscoverySection
              title=\"أشخاص قد تعرفهم ✨\"
              subtitle=\"مقترحات بناءً على المستوى والمواد المشتركة\"
              students={sections.suggested || fallbackDemoStudents.slice(0, 4)}
              onFollow={handleFollowToggle}
              followLoadingMap={followLoadingMap}
            />
          </div>
        )}

        {/* Main Students Grid */}
        <div className=\"space-y-6 border-t border-slate-800 pt-8\">
          <div className=\"flex flex-wrap items-center justify-between gap-4\">
            <div>
              <h2 className=\"text-xl font-bold text-white\">نتائج الاستكشاف والبحث</h2>
              <p className=\"text-xs text-slate-400 mt-1\">
                إجمالي الطلاب المطابقين للفلاتر: <span className=\"text-sky-400 font-bold\">{pagination.total || students.length} طالب</span>
              </p>
            </div>
          </div>

          {loading ? (
            <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6\">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className=\"bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 animate-pulse\">
                  <div className=\"flex items-center gap-3\">
                    <div className=\"w-12 h-12 rounded-full bg-slate-800\"></div>
                    <div className=\"space-y-2 flex-1\">
                      <div className=\"h-4 bg-slate-800 rounded w-1/2\"></div>
                      <div className=\"h-3 bg-slate-800 rounded w-1/3\"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : students.length === 0 ? (
            <div className=\"bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-4\">
              <Users className=\"w-12 h-12 text-slate-600 mx-auto\" />
              <h3 className=\"text-lg font-bold text-white\">لم نجد طلاباً مطابقين لشروط البحث</h3>
              <p className=\"text-xs text-slate-400 max-w-md mx-auto\">
                جرب تغيير خيارات الفلترة أو ابحث باسم مختلف أو اختر نطاق استكشاف أوسع.
              </p>
              <button
                onClick={clearAllFilters}
                className=\"px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow\"
              >
                إعادة ضبط الفلاتر
              </button>
            </div>
          ) : (
            <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6\">
              {students.map((student) => (
                <StudentCardItem
                  key={student._id}
                  student={student}
                  onFollow={handleFollowToggle}
                  isLoading={followLoadingMap[student._id] || false}
                />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className=\"flex items-center justify-center gap-2 pt-6\">
              <button
                disabled={pagination.page <= 1}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                className=\"px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-50 transition\"
              >
                السابق
              </button>
              <span className=\"text-xs text-slate-400 px-3 font-semibold\">
                صفحة {pagination.page} من {pagination.totalPages}
              </span>
              <button
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                className=\"px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-50 transition\"
              >
                التالي
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// Discovery Horizontal Section Component
function DiscoverySection({
  title,
  subtitle,
  students,
  onFollow,
  followLoadingMap,
}: {
  title: string;
  subtitle: string;
  students: StudentCard[];
  onFollow: (id: string, isFollowing: boolean) => void;
  followLoadingMap: { [key: string]: boolean };
}) {
  if (!students || students.length === 0) return null;

  return (
    <div className=\"space-y-4\">
      <div>
        <h3 className=\"text-lg font-bold text-white flex items-center gap-2\">{title}</h3>
        <p className=\"text-xs text-slate-400 mt-0.5\">{subtitle}</p>
      </div>

      <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4\">
        {students.map(student => (
          <StudentCardItem
            key={student._id}
            student={student}
            onFollow={onFollow}
            isLoading={followLoadingMap[student._id] || false}
            compact
          />
        ))}
      </div>
    </div>
  );
}

// Student Card Item Component
function StudentCardItem({
  student,
  onFollow,
  isLoading,
  compact = false,
}: {
  student: StudentCard;
  onFollow: (id: string, isFollowing: boolean) => void;
  isLoading: boolean;
  compact?: boolean;
}) {
  return (
    <div className=\"bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 rounded-3xl p-5 flex flex-col justify-between space-y-4 hover:shadow-xl transition-all group\">
      <div className=\"space-y-3\">
        {/* Card Header: Avatar & Name */}
        <div className=\"flex items-start justify-between gap-3\">
          <Link href={`/profile/${student._id}`} className=\"flex items-center gap-3 group/author\">
            <div className=\"w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center font-bold text-white text-base shadow-md overflow-hidden flex-shrink-0 group-hover/author:scale-105 transition-transform\">
              {student.avatar ? (
                <img src={student.avatar} alt={student.name} className=\"w-full h-full object-cover\" />
              ) : (
                student.name[0]
              )}
            </div>
            <div>
              <h4 className=\"font-bold text-sm text-white group-hover/author:text-sky-400 transition-colors line-clamp-1\">
                {student.name}
              </h4>
              <span className=\"text-[11px] text-slate-400 font-mono blockDir-ltr\">
                @{student.username}
              </span>
            </div>
          </Link>

          <span className=\"text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full whitespace-nowrap\">
            {student.rank || 'مبتدئ'}
          </span>
        </div>

        {/* Academic Meta Info */}
        <div className=\"space-y-1.5 text-xs text-slate-300 border-t border-slate-800/80 pt-3\">
          <div className=\"flex items-center gap-1.5 text-slate-300\">
            <Building2 className=\"w-3.5 h-3.5 text-sky-400 flex-shrink-0\" />
            <span className=\"line-clamp-1\">{student.university}</span>
          </div>
          <div className=\"flex items-center gap-1.5 text-slate-400\">
            <GraduationCap className=\"w-3.5 h-3.5 text-blue-400 flex-shrink-0\" />
            <span className=\"line-clamp-1\">{student.faculty} • {student.department}</span>
          </div>
          <div className=\"flex items-center gap-1.5 text-slate-400\">
            <Layers className=\"w-3.5 h-3.5 text-indigo-400 flex-shrink-0\" />
            <span>المستوى {student.level}</span>
          </div>
        </div>

        {/* Common Badges */}
        <div className=\"flex flex-wrap gap-2 pt-1\">
          <span className=\"text-[10px] font-semibold text-sky-300 bg-sky-950 border border-sky-800/60 px-2 py-0.5 rounded-md\">
            {student.commonSubjectsCount || 2} مواد مشتركة 📖
          </span>
          <span className=\"text-[10px] font-semibold text-indigo-300 bg-indigo-950 border border-indigo-800/60 px-2 py-0.5 rounded-md\">
            {student.commonGroupsCount || 1} مجموعتان مشتركتان 👥
          </span>
        </div>
      </div>

      {/* Action Buttons: [Follow] & [Message] */}
      <div className=\"grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/80\">
        <button
          onClick={() => onFollow(student._id, student.isFollowing)}
          disabled={isLoading}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            student.isFollowing
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              : 'bg-sky-600 hover:bg-sky-500 text-white shadow-md shadow-sky-600/20'
          }`}
        >
          {student.isFollowing ? (
            <>
              <UserCheck className=\"w-3.5 h-3.5 text-emerald-400\" />
              <span>مُتابع ✓</span>
            </>
          ) : (
            <>
              <UserPlus className=\"w-3.5 h-3.5\" />
              <span>متابعة</span>
            </>
          )}
        </button>

        <Link
          href={`/chat?user=${student._id}`}
          className=\"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition flex items-center justify-center gap-1.5\"
        >
          <MessageSquare className=\"w-3.5 h-3.5 text-sky-400\" />
          <span>مراسلة</span>
        </Link>
      </div>
    </div>
  );
}

// Fallback Demo Students Data
const fallbackDemoStudents: StudentCard[] = [
  {
    _id: 'std_1',
    name: 'أحمد حسن سالم',
    username: 'ahmed_salem',
    university: 'جامعة المنصورة',
    faculty: 'كلية الحاسبات والذكاء الاصطناعي',
    department: 'علوم الحاسب',
    level: 3,
    XP: 850,
    rank: 'خبير الاستذكار 🏆',
    isFollowing: false,
    followersCount: 120,
    commonSubjectsCount: 4,
    commonGroupsCount: 2,
    bio: 'مطور وأنظمة ذكاء اصطناعي مهتم بالبرمجة الكائنية وهياكل البيانات.'
  },
  {
    _id: 'std_2',
    name: 'سارة أحمد محمود',
    username: 'sara_ahmed',
    university: 'جامعة القاهرة',
    faculty: 'كلية الحاسبات والذكاء الاصطناعي',
    department: 'تكنولوجيا المعلومات',
    level: 3,
    XP: 720,
    rank: 'متفوقة 🌟',
    isFollowing: true,
    followersCount: 95,
    commonSubjectsCount: 3,
    commonGroupsCount: 1,
    bio: 'مهتمة بالشبكات والأمن السيبراني وبناء البرمجيات.'
  },
  {
    _id: 'std_3',
    name: 'محمود السيد علي',
    username: 'mahmoud_elayed',
    university: 'جامعة عين شمس',
    faculty: 'كلية الهندسة',
    department: 'هندسة الحسابات',
    level: 2,
    XP: 610,
    rank: 'نشيط ⚡',
    isFollowing: false,
    followersCount: 60,
    commonSubjectsCount: 2,
    commonGroupsCount: 1,
    bio: 'طالب هندسة حسابات وعاشق للذكاء الاصطناعي.'
  },
  {
    _id: 'std_4',
    name: 'فاطمة محمد إبراهيم',
    username: 'fatma_mohamed',
    university: 'جامعة المنصورة',
    faculty: 'كلية الحاسبات والذكاء الاصطناعي',
    department: 'نظم المعلومات',
    level: 3,
    XP: 890,
    rank: 'بطلة الكويزات 🧠',
    isFollowing: false,
    followersCount: 140,
    commonSubjectsCount: 4,
    commonGroupsCount: 2,
    bio: 'أعشق الرياضيات الهندسية وتحليل البيانات.'
  }
];
