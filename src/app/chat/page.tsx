"use client";

import React, { useState, useEffect, useRef } from 'react';

interface Channel {
  id: string;
  name: string;
  type: 'level' | 'subject' | 'study_room' | 'direct';
  icon: string;
  badge?: string;
  unreadCount?: number;
  onlineCount?: number;
  status?: string;
}

interface Message {
  id: string;
  roomId: string;
  senderName: string;
  senderAvatar: string;
  senderRole?: string;
  text: string;
  attachmentUrl?: string;
  attachmentName?: string;
  attachmentType?: 'image' | 'file';
  timestamp: string;
  isSelf?: boolean;
}

const CHANNELS: Channel[] = [
  { id: 'room-ai-401', name: 'الذكاء الاصطناعي (AI401)', type: 'subject', icon: '🧠', unreadCount: 2, onlineCount: 34 },
  { id: 'room-nlp-402', name: 'معالجة اللغات الطبيعية (NLP402)', type: 'subject', icon: '💬', unreadCount: 0, onlineCount: 19 },
  { id: 'room-level-4', name: 'دفعة 2026 - حاسبات القاهرة', type: 'level', icon: '🎓', unreadCount: 5, onlineCount: 128 },
  { id: 'room-quiet-study', name: 'غرفة المذاكرة الجماعية الصامتة 🤫', type: 'study_room', icon: '🎧', unreadCount: 0, onlineCount: 42 },
  { id: 'dm-sara', name: 'سارة علي', type: 'direct', icon: '👩‍💻', status: 'متصل الآن 🟢' },
  { id: 'dm-ali', name: 'علي سامي', type: 'direct', icon: '👨‍🎓', status: 'في جلسة مذاكرة 🟡' }
];

export default function RealtimeChatPage() {
  const [activeChannel, setActiveChannel] = useState<Channel>(CHANNELS[0]);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm-1',
      roomId: 'room-ai-401',
      senderName: 'سارة علي',
      senderAvatar: '👩‍💻',
      senderRole: 'طالبة - المستوى الرابع',
      text: 'السلام عليكم يا شباب، هل حد معاه حل شيت الخوارزميات الجينية رقم 2؟',
      timestamp: '10:15 ص'
    },
    {
      id: 'm-2',
      roomId: 'room-ai-401',
      senderName: 'محمود الشريف',
      senderAvatar: '👨‍🎓',
      senderRole: 'طالب - المستوى الرابع',
      text: 'أهلاً سارة، الملف مرفوع في دفتر مادة الذكاء الاصطناعي في قسم الـ PDFs. تقدر تدخلي تنزليه.',
      timestamp: '10:18 ص',
      attachmentName: 'Sheet2_Genetic_Algorithms_Solutions.pdf',
      attachmentType: 'file'
    },
    {
      id: 'm-3',
      roomId: 'room-ai-401',
      senderName: 'أحمد حسن (أنت)',
      senderAvatar: '👨‍💻',
      senderRole: 'أنت',
      text: 'تم رفع ملخص جديد ودليل دراسي شامل للمادة أيضاً، بالتوفيق للجميع! 🚀',
      timestamp: '10:22 ص',
      isSelf: true
    }
  ]);

  const [messageInput, setMessageInput] = useState('');
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const [attachedFile, setAttachedFile] = useState<{ name: string; type: 'image' | 'file' } | null>(null);
  const [isTypingSimulated, setIsTypingSimulated] = useState(false);
  const [searchChatQuery, setSearchChatQuery] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTypingSimulated]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() && !attachedFile) return;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      roomId: activeChannel.id,
      senderName: 'أحمد حسن (أنت)',
      senderAvatar: '👨‍💻',
      senderRole: 'أنت',
      text: messageInput,
      attachmentName: attachedFile?.name,
      attachmentType: attachedFile?.type,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      isSelf: true
    };

    setMessages([...messages, newMsg]);
    setMessageInput('');
    setAttachedFile(null);
    setIsEmojiPickerOpen(false);

    // Simulate response typing after 2 seconds
    setTimeout(() => {
      setIsTypingSimulated(true);
      setTimeout(() => {
        setIsTypingSimulated(false);
        const autoReply: Message = {
          id: `reply-${Date.now()}`,
          roomId: activeChannel.id,
          senderName: activeChannel.type === 'direct' ? activeChannel.name : 'سارة علي',
          senderAvatar: activeChannel.type === 'direct' ? activeChannel.icon : '👩‍💻',
          senderRole: 'طالبة',
          text: 'شكراً جداً على المشاركة والتوضيح! بالتوفيق في الامتحانات القادمة 👍',
          timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, autoReply]);
      }, 2500);
    }, 1000);
  };

  const handleAddEmoji = (emoji: string) => {
    setMessageInput(prev => prev + emoji);
  };

  const handleSimulateFileUpload = () => {
    setAttachedFile({ name: 'ملخص_المحاضرة_الخامسة.pdf', type: 'file' });
  };

  const filteredMessages = messages.filter(m => 
    m.roomId === activeChannel.id &&
    (m.text.toLowerCase().includes(searchChatQuery.toLowerCase()) || 
     m.senderName.toLowerCase().includes(searchChatQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 dir-rtl p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* Top Title Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-emerald-600/20 text-emerald-400 rounded-2xl border border-emerald-500/30 text-2xl">💬</span>
            <div>
              <h1 className="text-2xl font-extrabold text-white">غرف المحادثة والدردشة المباشرة (Realtime Chat)</h1>
              <p className="text-slate-400 text-xs mt-0.5">تواصل مباشر بين الطلاب، غرف المذاكرة الصامتة، ومجموعات المواد والدفعات</p>
            </div>
          </div>
        </div>

        {/* Chat Main Grid: Sidebar + Chat Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[720px]">
          
          {/* Channels & DMs Sidebar */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 flex flex-col justify-between space-y-4 overflow-y-auto">
            <div className="space-y-4">
              
              {/* Group Channels Section */}
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block px-2 mb-1">
                  قنوات المجموعات والمواد
                </span>
                {CHANNELS.filter(c => c.type !== 'direct').map(ch => (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChannel(ch)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs font-bold transition-all ${
                      activeChannel.id === ch.id
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-base">{ch.icon}</span>
                      <span className="truncate">{ch.name}</span>
                    </div>
                    {ch.unreadCount ? (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-rose-500 text-white">
                        {ch.unreadCount}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">
                        {ch.onlineCount} متصل
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Direct Messages Section */}
              <div className="border-t border-slate-800 pt-3 space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block px-2 mb-1">
                  المحادثات المباشرة (Direct Messages)
                </span>
                {CHANNELS.filter(c => c.type === 'direct').map(ch => (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChannel(ch)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs font-bold transition-all ${
                      activeChannel.id === ch.id
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-base">{ch.icon}</span>
                      <span className="truncate">{ch.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{ch.status}</span>
                  </button>
                ))}
              </div>

            </div>

            {/* Room Info Footer Card */}
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center text-xs text-slate-400">
              🟢 متصل الآن بصفتك: <strong className="text-white">أحمد حسن (أونلاين)</strong>
            </div>
          </div>

          {/* Chat Feed Window */}
          <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col justify-between overflow-hidden shadow-2xl relative">
            
            {/* Chat Feed Header */}
            <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 bg-slate-900 rounded-xl border border-slate-800">{activeChannel.icon}</span>
                <div>
                  <h3 className="text-sm font-bold text-white">{activeChannel.name}</h3>
                  <p className="text-[11px] text-slate-400">
                    {activeChannel.type === 'direct' ? activeChannel.status : `${activeChannel.onlineCount || 24} طالب متصل الآن في القناة`}
                  </p>
                </div>
              </div>

              {/* Chat Search Box */}
              <div className="relative w-48 hidden sm:block">
                <input
                  type="text"
                  placeholder="بحث في الدردشة..."
                  value={searchChatQuery}
                  onChange={(e) => setSearchChatQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-white text-xs rounded-xl py-1.5 pr-8 pl-2 focus:outline-none focus:border-indigo-500"
                />
                <span className="absolute right-2.5 top-2 text-slate-500 text-xs">🔍</span>
              </div>
            </div>

            {/* Messages Feed List Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.isSelf ? 'flex-row-reverse' : ''}`}
                >
                  <span className="text-2xl p-2 bg-slate-950 rounded-2xl border border-slate-800 shrink-0">
                    {msg.senderAvatar}
                  </span>

                  <div className={`max-w-md space-y-1 ${msg.isSelf ? 'text-left' : 'text-right'}`}>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <strong className="text-slate-200">{msg.senderName}</strong>
                      <span>•</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                        msg.isSelf
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-none'
                          : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                      }`}
                    >
                      <p>{msg.text}</p>

                      {/* File attachment preview */}
                      {msg.attachmentName && (
                        <div className="mt-2.5 p-2 bg-black/30 rounded-xl border border-white/10 flex items-center gap-2">
                          <span>📄</span>
                          <span className="font-mono text-[11px] underline truncate">{msg.attachmentName}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Simulated Typing Status */}
              {isTypingSimulated && (
                <div className="flex items-center gap-2 text-xs text-indigo-400 italic bg-slate-950 p-2.5 rounded-2xl border border-slate-800 w-fit animate-pulse">
                  <span>✍️</span>
                  <span>شخص ما يكتب الآن في القناة...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Emoji Picker Drawer */}
            {isEmojiPickerOpen && (
              <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap gap-2 text-xl">
                {['😀', '😊', '🎉', '🚀', '📚', '💡', '✍️', '🧠', '💻', '❓', '🔥', '👍', '❤️', '👏'].map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleAddEmoji(emoji)}
                    className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}

            {/* Attachment Preview Bar */}
            {attachedFile && (
              <div className="px-4 py-2 bg-indigo-950/60 border-t border-indigo-500/30 flex items-center justify-between text-xs text-indigo-200">
                <span className="flex items-center gap-2">
                  <span>📎</span>
                  <span>مرفق جاهز للإرسال: {attachedFile.name}</span>
                </span>
                <button onClick={() => setAttachedFile(null)} className="text-rose-400 hover:text-rose-300 font-bold">✕ إلغاء</button>
              </div>
            )}

            {/* Chat Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEmojiPickerOpen(!isEmojiPickerOpen)}
                className="p-2.5 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 text-sm"
                title="إضافة إيموجي"
              >
                😀
              </button>

              <button
                type="button"
                onClick={handleSimulateFileUpload}
                className="p-2.5 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 text-sm"
                title="إرفاق ملف"
              >
                📎
              </button>

              <input
                type="text"
                placeholder={`اكتب رسالة في ${activeChannel.name}...`}
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 text-white rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-indigo-500"
              />

              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30"
              >
                إرسال 🚀
              </button>
            </form>

          </div>

        </div>

      </div>
    </div>
  );
}
