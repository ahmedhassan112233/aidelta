'use client';

import { useState, useEffect } from 'react';
import { User, Shield, Lock, Bell, Moon, Sun, Globe, Brain, Check, Save, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [settings, setSettings] = useState<any>({
    account: {
      name: '',
      email: '',
      bio: '',
      university: '',
      faculty: '',
      department: '',
      level: 1,
      semester: 1,
    },
    privacy: {
      whoCanFindMe: 'everyone',
      whoCanMessageMe: 'everyone',
      whoCanSeeProfile: 'public',
    },
    notifications: {
      emailNotifications: true,
      pushNotifications: true,
      follows: true,
      likesAndComments: true,
      quizReminders: true,
      studyStreakReminders: true,
    },
    appearance: {
      theme: 'dark',
      language: 'ar',
    },
    aiPreferences: {
      dialect: 'egyptian_arabic',
      explanationDepth: 'university',
      autoSummarizeLectures: true,
    }
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/user/settings');
      const data = await res.json();
      if (data.success && data.settings) {
        setSettings(data.settings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setSuccessMessage('');
      const res = await fetch('/api/user/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMessage('تم حفظ التغييرات والإعدادات بنجاح! ✨');
        setTimeout(() => setSuccessMessage(''), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center dir-rtl" dir="rtl">
        <div className="animate-pulse flex items-center gap-3 text-sky-400 font-bold text-lg">
          <Brain className="w-6 h-6 animate-spin" />
          <span>جاري تحميل الإعدادات...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8 dir-rtl" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="p-2 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition text-slate-300">
              <ArrowRight className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white">إعدادات الحساب والمنصة</h1>
              <p className="text-xs md:text-sm text-slate-400">إدارة بياناتك الأكاديمية، الخصوصية، ومحرك الذكاء الاصطناعي</p>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-sky-500/20 transition flex items-center gap-2 text-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}</span>
          </button>
        </div>

        {successMessage && (
          <div className="mb-6 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-2xl text-sm font-semibold flex items-center gap-2 shadow-lg animate-fade-in">
            <Check className="w-5 h-5 text-emerald-400" />
            <span>{successMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1 space-y-2">
            {[
              { id: 'account', label: 'الهوية والحساب', icon: User },
              { id: 'privacy', label: 'الخصوصية والأمان', icon: Shield },
              { id: 'notifications', label: 'الإشعارات والتنبيهات', icon: Bell },
              { id: 'appearance', label: 'المظهر واللغة', icon: Moon },
              { id: 'ai', label: 'تفضيلات الـ AI', icon: Brain },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition ${
                    isActive
                      ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30 shadow-md'
                      : 'bg-slate-900/60 text-slate-400 hover:bg-slate-900 border border-slate-800/80 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Panel */}
          <div className="lg:col-span-3 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl">
            
            {/* Account Tab */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                  <User className="w-5 h-5 text-sky-400" />
                  <span>البيانات الأكاديمية والشخصية</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">الاسم الكامل</label>
                    <input
                      type="text"
                      value={settings.account.name}
                      onChange={(e) => setSettings({ ...settings, account: { ...settings.account, name: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      disabled
                      value={settings.account.email}
                      className="w-full bg-slate-950/50 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">النبذة التعريفية (Bio)</label>
                  <textarea
                    rows={3}
                    value={settings.account.bio}
                    onChange={(e) => setSettings({ ...settings, account: { ...settings.account, bio: e.target.value } })}
                    placeholder="اكتب نبذة مختصرة عن اهتماماتك الأكاديمية..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">الجامعة</label>
                    <input
                      type="text"
                      value={settings.account.university}
                      onChange={(e) => setSettings({ ...settings, account: { ...settings.account, university: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">الكلية</label>
                    <input
                      type="text"
                      value={settings.account.faculty}
                      onChange={(e) => setSettings({ ...settings, account: { ...settings.account, faculty: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">القسم Academic Department</label>
                    <input
                      type="text"
                      value={settings.account.department}
                      onChange={(e) => setSettings({ ...settings, account: { ...settings.account, department: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-2">المستوى</label>
                      <select
                        value={settings.account.level}
                        onChange={(e) => setSettings({ ...settings, account: { ...settings.account, level: parseInt(e.target.value) } })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                      >
                        <option value={1}>المستوى 1</option>
                        <option value={2}>المستوى 2</option>
                        <option value={3}>المستوى 3</option>
                        <option value={4}>المستوى 4</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-2">الترم</label>
                      <select
                        value={settings.account.semester}
                        onChange={(e) => setSettings({ ...settings, account: { ...settings.account, semester: parseInt(e.target.value) } })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                      >
                        <option value={1}>الترم الأول</option>
                        <option value={2}>الترم الثاني</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-sky-400" />
                  <span>إعدادات الخصوصية والأمان</span>
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">من يمكنه العثور عليّ بالبحث؟</label>
                    <select
                      value={settings.privacy.whoCanFindMe}
                      onChange={(e) => setSettings({ ...settings, privacy: { ...settings.privacy, whoCanFindMe: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    >
                      <option value="everyone">الجميع على المنصة</option>
                      <option value="university_students">طلاب جامعتي فقط</option>
                      <option value="friends">المتابعون فقط</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">من يمكنه مراسلتي بالدردشة؟</label>
                    <select
                      value={settings.privacy.whoCanMessageMe}
                      onChange={(e) => setSettings({ ...settings, privacy: { ...settings.privacy, whoCanMessageMe: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    >
                      <option value="everyone">الجميع</option>
                      <option value="followers">من أتابعهم والذين يتابعونني</option>
                      <option value="nobody">لا أحد</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">رؤية الملف الشخصي والنشاط الأكاديمي</label>
                    <select
                      value={settings.privacy.whoCanSeeProfile}
                      onChange={(e) => setSettings({ ...settings, privacy: { ...settings.privacy, whoCanSeeProfile: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    >
                      <option value="public">عام للجميع</option>
                      <option value="university">طلاب الكلية والجامعة فقط</option>
                      <option value="private">خاص</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-sky-400" />
                  <span>تفضيلات التنبيهات والإشعارات</span>
                </h2>

                <div className="space-y-4">
                  {[
                    { key: 'emailNotifications', label: 'إشعارات البريد الإلكتروني الأكاديمي' },
                    { key: 'pushNotifications', label: 'التنبيهات الفورية على المتصفح والـ PWA' },
                    { key: 'follows', label: 'تنبيهات المتابعات الجديدة' },
                    { key: 'likesAndComments', label: 'تنبيهات التفاعلات والتعليقات والردود' },
                    { key: 'quizReminders', label: 'تذكيرات الاختبارات والكويزات الموصى بها' },
                    { key: 'studyStreakReminders', label: 'تذكيرات الحفاظ على الـ Study Streak اليومي 🔥' },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
                      <span className="text-sm font-semibold text-slate-200">{item.label}</span>
                      <input
                        type="checkbox"
                        checked={settings.notifications[item.key]}
                        onChange={(e) => setSettings({
                          ...settings,
                          notifications: { ...settings.notifications, [item.key]: e.target.checked }
                        })}
                        className="w-5 h-5 accent-sky-500 cursor-pointer rounded"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                  <Moon className="w-5 h-5 text-sky-400" />
                  <span>المظهر ولغة المنصة</span>
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">نمط المظهر (Theme)</label>
                    <select
                      value={settings.appearance.theme}
                      onChange={(e) => setSettings({ ...settings, appearance: { ...settings.appearance, theme: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    >
                      <option value="dark">الوضع الداكن الليلى (Dark Mode)</option>
                      <option value="light">الوضع المضيء (Light Mode)</option>
                      <option value="system">حسب النظام</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">لغة واجهة المنصة</label>
                    <select
                      value={settings.appearance.language}
                      onChange={(e) => setSettings({ ...settings, appearance: { ...settings.appearance, language: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    >
                      <option value="ar">العربية (RTL - Cairo Font)</option>
                      <option value="en">English (LTR)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* AI Preferences Tab */}
            {activeTab === 'ai' && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-sky-400" />
                  <span>تفضيلات المعلم الذكي (UniMind AI)</span>
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">لهجة وأسلوب الشرح للذكاء الاصطناعي</label>
                    <select
                      value={settings.aiPreferences.dialect}
                      onChange={(e) => setSettings({ ...settings, aiPreferences: { ...settings.aiPreferences, dialect: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    >
                      <option value="egyptian_arabic">العامية المصرية الأكاديمية الطبيعية</option>
                      <option value="formal_arabic">العربية الفصحى البسيطة</option>
                      <option value="english">English Language Mode</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">عمق الشرح الافتراضي للدروس</label>
                    <select
                      value={settings.aiPreferences.explanationDepth}
                      onChange={(e) => setSettings({ ...settings, aiPreferences: { ...settings.aiPreferences, explanationDepth: e.target.value } })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:border-sky-500 outline-none"
                    >
                      <option value="simplified">شرح مبسط جداً مع أمثلة من الحياة</option>
                      <option value="university">مستوى جامعي أكاديمي متوازن</option>
                      <option value="deep">شرح تفصيلي مع استخراج البراهين والأكواد</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
                    <span className="text-sm font-semibold text-slate-200">التلخيص التلقائي الفوري للمحاضرات عند الرفع</span>
                    <input
                      type="checkbox"
                      checked={settings.aiPreferences.autoSummarizeLectures}
                      onChange={(e) => setSettings({
                        ...settings,
                        aiPreferences: { ...settings.aiPreferences, autoSummarizeLectures: e.target.checked }
                      })}
                      className="w-5 h-5 accent-sky-500 cursor-pointer rounded"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
