'use client';

import React, { useState } from 'react';
import { 
  MessageSquare, Heart, Share2, Bookmark, Filter, Plus, 
  Send, ThumbsUp, HelpCircle, Tag, Sparkles, FileText, Award 
} from 'lucide-react';

export default function CommunityPage() {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'feed' | 'questions' | 'announcements'>('feed');
  const [newPostText, setNewPostText] = useState('');

  const TAGS = ['All', 'Programming', 'Math', 'Exam', 'Assignment', 'Help'];

  const SAMPLE_POSTS = [
    {
      id: 'post_1',
      author: 'أحمد حسن سالم',
      avatar: '👨‍💻',
      university: 'جامعة المنصورة - كليّة الذكاء الاصطناعي',
      time: 'منذ ساعتين',
      content: 'ملخص شامل لمادة الداتا الاستركشر (Data Structures) المحاضرة 4 متوفر الآن في قسم الملفات! يغطي Trees & Binary Search Trees 🚀',
      tag: 'Programming',
      likes: 34,
      comments: 12,
      isLiked: false,
      isSaved: false
    },
    {
      id: 'post_2',
      author: 'سارة أحمد',
      avatar: '👩‍🎓',
      university: 'جامعة القاهرة - الحاسبات والذكاء الاصطناعي',
      time: 'منذ 4 ساعات',
      content: 'مين يقدر يوضحلي الفرق بين Breadth-First Search (BFS) و Depth-First Search (DFS) في مادة الجراف؟ مستعدة لأي كويز تدريبي! 🧠',
      tag: 'Help',
      likes: 19,
      comments: 8,
      isLiked: true,
      isSaved: true
    },
    {
      id: 'post_3',
      author: 'د. محمود علي',
      avatar: '👨‍🏫',
      university: 'جامعة عين شمس - كلية العلوم',
      time: 'منذ 6 ساعات',
      content: 'تنبيه هام لطلاب المستوى الثالث: تم رفع شيت التكليف الثاني لمادة الإحصاء والاحتمالات، الموعد النهائي للتسليم الأحد القادم.',
      tag: 'Assignment',
      likes: 52,
      comments: 15,
      isLiked: false,
      isSaved: false
    }
  ];

  const filteredPosts = selectedTag === 'All' 
    ? SAMPLE_POSTS 
    : SAMPLE_POSTS.filter(p => p.tag === selectedTag);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 dir-rtl" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full text-xs font-bold mb-2">
              <UsersIcon />
              <span>مجتمع الكلية المباشر</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white">مجتمع الطلاب الأكاديمي 🚀</h1>
            <p className="text-slate-400 text-sm mt-1">
              تواصل مع زملائك، تبادل النقاشات والملخصات، واستفد من الذكاء الاصطناعي في حل الأسئلة.
            </p>
          </div>

          <button className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 transition">
            <Plus className="w-5 h-5" />
            <span>منشور جديد</span>
          </button>
        </div>

        {/* Tags Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs text-slate-400 font-bold flex items-center gap-1 pl-2">
            <Tag className="w-4 h-4 text-sky-400" />
            التصنيفات:
          </span>
          {TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                selectedTag === tag 
                  ? 'bg-sky-600 text-white shadow-md' 
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              <span>{tag === 'All' ? 'الكل' : tag}</span>
            </button>
          ))}
        </div>

        {/* Create Post Box */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl space-y-3">
          <div className="flex gap-3">
            <div className="text-2xl">👨‍💻</div>
            <textarea
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder="شارك زملاءك سؤالاً، ملاحظة، أو رابط ملف مفيد..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 resize-none h-20"
            />
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-800/60">
            <div className="flex gap-2 text-xs text-slate-400">
              <button className="hover:text-sky-400 flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800">
                <FileText className="w-3.5 h-3.5 text-sky-400" /> إضافة ملف
              </button>
              <button className="hover:text-emerald-400 flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> مساعدة الذكاء الاصطناعي
              </button>
            </div>
            <button className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-5 py-2 rounded-xl flex items-center gap-1.5 transition">
              <Send className="w-3.5 h-3.5" /> نشر
            </button>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.map(post => (
            <div key={post.id} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-slate-700 transition">
              
              {/* Author Header */}
              <div className="flex justify-between items-start">
                <div className="flex gap-3 items-center">
                  <div className="text-3xl bg-slate-950 p-2 rounded-2xl border border-slate-800">{post.avatar}</div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{post.author}</h3>
                    <p className="text-xs text-slate-400">{post.university}</p>
                    <span className="text-[10px] text-slate-500">{post.time}</span>
                  </div>
                </div>

                <span className="bg-sky-500/10 text-sky-400 text-xs px-3 py-1 rounded-full font-bold border border-sky-500/20">
                  #{post.tag}
                </span>
              </div>

              {/* Content */}
              <p className="text-sm text-slate-200 leading-relaxed">{post.content}</p>

              {/* Actions */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-800/60 text-xs text-slate-400">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 hover:text-rose-400 transition">
                    <Heart className={`w-4 h-4 ${post.isLiked ? 'text-rose-500 fill-rose-500' : ''}`} />
                    <span>{post.likes} إعجاب</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-sky-400 transition">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.comments} تعليق</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 transition">
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 transition">
                    <Bookmark className={`w-4 h-4 ${post.isSaved ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

function UsersIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}
