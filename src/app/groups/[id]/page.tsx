'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, Send, Paperclip, Smile, Pin, Shield, Crown, UserCheck, 
  UserX, VolumeX, Trash2, ArrowRight, MessageSquare, AtSign, 
  Sparkles, FileText, CheckCheck, MoreVertical, ShieldAlert
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Member {
  id: string;
  name: string;
  avatar: string;
  level: string;
  role: 'owner' | 'admin' | 'moderator' | 'member';
  isOnline: boolean;
  isMuted?: boolean;
  isBanned?: boolean;
}

interface GroupMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  content: string;
  timestamp: string;
  reactions: Record<string, number>;
  mentions: string[];
}

export default function GroupDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const groupId = params.id;

  const [activeTab, setActiveTab] = useState<'chat' | 'members' | 'files'>('chat');
  const [groupInfo, setGroupInfo] = useState<any>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [messages, setMessages] = useState<GroupMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [pinnedMessage, setPinnedMessage] = useState<string>('');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUserId = 'user_me';

  useEffect(() => {
    fetchGroupData();
  }, [groupId]);

  const fetchGroupData = async () => {
    try {
      const res = await fetch();
      const data = await res.json();
      if (data.success) {
        setGroupInfo(data.group);
        setMembers(data.members);
        setMessages(data.messages);
        setPinnedMessage(data.group.pinnedMessage || '');
      } else {
        setErrorMsg(data.message);
      }
    } catch (err) {
      setErrorMsg('حدث خطأ في تحميل بيانات المجموعة');
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const newContent = inputText;
    setInputText('');

    try {
      const res = await fetch(, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newContent })
      });

      const data = await res.json();
      if (data.success) {
        setMessages(prev => [...prev, data.message]);
        scrollToBottom();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePinMessage = async (text: string) => {
    try {
      const res = await fetch(, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'pin', pinnedMessage: text })
      });
      const data = await res.json();
      if (data.success) {
        setPinnedMessage(text);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMemberAction = async (targetUserId: string, action: string) => {
    try {
      const res = await fetch(, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUserId, action })
      });
      const data = await res.json();
      if (data.success) {
        setMembers(data.members);
        setShowMemberModal(false);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('فشل إجراء التعديل');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDirectMessage = (userId: string) => {
    router.push();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans dir-rtl" dir="rtl">
      <div className="max-w-7xl w-full mx-auto p-4 md:p-6 flex-1 flex flex-col gap-4 h-[calc(100vh-70px)]">
        
        {/* Header Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <Link href="/groups" className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition">
              <ArrowRight className="w-5 h-5" />
            </Link>

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center font-black text-white text-lg">
              {groupInfo?.name?.[0] || 'م'}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-white text-lg">{groupInfo?.name || 'جاري التحميل...'}</h1>
                <span className="bg-sky-500/10 text-sky-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-sky-500/20">
                  {groupInfo?.memberCount || 0} عضو
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{groupInfo?.description}</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab('chat')}
              className={}
            >
              الدردشة الجماعية
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={}
            >
              أعضاء المجموعة ({members.length})
            </button>
          </div>
        </div>

        {/* Pinned Message Banner */}
        {pinnedMessage && (
          <div className="bg-amber-500/10 border border-amber-500/30 px-4 py-2.5 rounded-2xl flex items-center justify-between text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <Pin className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-medium">{pinnedMessage}</span>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden flex flex-col">
          {activeTab === 'chat' ? (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => {
                  const isMe = msg.senderId === currentUserId;

                  return (
                    <div key={msg.id} className={}>
                      <div className="flex items-center gap-2 mb-1 text-[11px] text-slate-400">
                        <span className="font-bold text-white">{msg.senderName}</span>
                        {msg.senderRole === 'owner' && <Crown className="w-3 h-3 text-amber-400" />}
                        {msg.senderRole === 'moderator' && <Shield className="w-3 h-3 text-sky-400" />}
                        <span>• {new Date(msg.timestamp).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>

                      <div
                        className={}
                      >
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>

                        {/* Message Actions */}
                        <div
                          className={}
                        >
                          <button
                            onClick={() => handlePinMessage(msg.content)}
                            title="تثبيت الرسالة"
                            className="hover:bg-slate-800 p-1 rounded transition text-amber-400"
                          >
                            <Pin className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 bg-slate-950/60 flex items-center gap-2">
                <button type="button" className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition">
                  <Smile className="w-5 h-5" />
                </button>
                <button type="button" className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition">
                  <Paperclip className="w-5 h-5" />
                </button>

                <input
                  type="text"
                  placeholder="اكتب رسالتك للمجموعة... (يمكنك استخدام @ للإشارة للزملاء)"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />

                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white p-2.5 rounded-2xl transition shadow-lg shadow-sky-600/20"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </>
          ) : (
            /* Members Tab */
            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {members.map(member => (
                <div
                  key={member.id}
                  className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center justify-between group hover:border-slate-700 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-11 h-11 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-sky-400 text-sm">
                        {member.name[0]}
                      </div>
                      {member.isOnline && (
                        <span className="w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full absolute bottom-0 left-0" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-white text-sm">{member.name}</h4>
                        {member.role === 'owner' && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                        {member.role === 'moderator' && <Shield className="w-3.5 h-3.5 text-sky-400" />}
                      </div>
                      <p className="text-[11px] text-slate-400">{member.level}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleDirectMessage(member.id)}
                      title="مراسلة مباشرة"
                      className="p-2 text-slate-400 hover:text-sky-400 hover:bg-slate-900 rounded-xl transition"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        setSelectedMember(member);
                        setShowMemberModal(true);
                      }}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Member Action Management Modal */}
      {showMemberModal && selectedMember && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="text-center border-b border-slate-800 pb-4">
              <h3 className="font-bold text-white text-base">إدارة العضو: {selectedMember.name}</h3>
              <p className="text-xs text-slate-400 mt-1">دور الحساب الحالي: {selectedMember.role}</p>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleMemberAction(selectedMember.id, 'add_mod')}
                className="w-full bg-slate-800 hover:bg-sky-600 text-slate-200 hover:text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <Shield className="w-4 h-4" />
                <span>تعيين كمشرف في المجموعة</span>
              </button>

              <button
                onClick={() => handleMemberAction(selectedMember.id, 'mute')}
                className="w-full bg-slate-800 hover:bg-amber-600 text-slate-200 hover:text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <VolumeX className="w-4 h-4" />
                <span>{selectedMember.isMuted ? 'إلغاء كتم الصوت' : 'كتم الصوت في المجموعات'}</span>
              </button>

              <button
                onClick={() => handleMemberAction(selectedMember.id, 'remove_member')}
                className="w-full bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <UserX className="w-4 h-4" />
                <span>إزالة من المجموعة</span>
              </button>
            </div>

            <button
              onClick={() => setShowMemberModal(false)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-400 hover:text-white py-2 rounded-xl text-xs font-bold transition mt-2"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
