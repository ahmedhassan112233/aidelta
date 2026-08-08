'use client';

import React, { useState } from 'react';
import { 
  Copy, RotateCcw, Sparkles, BookOpen, HelpCircle, FileText, 
  ThumbsUp, ThumbsDown, Check 
} from 'lucide-react';

interface AIToolbarProps {
  messageId: string;
  promptText?: string;
  responseText: string;
  feature?: string;
  onRegenerate?: () => void;
  onSimplify?: () => void;
  onExplainDeeper?: () => void;
  onQuizMe?: () => void;
  onSummarize?: () => void;
}

export const AIToolbar: React.FC<AIToolbarProps> = ({
  messageId,
  promptText,
  responseText,
  feature = 'AI Chat',
  onRegenerate,
  onSimplify,
  onExplainDeeper,
  onQuizMe,
  onSummarize,
}) => {
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState<'like' | 'dislike' | null>(null);
  const [showFeedbackInput, setShowFeedbackInput] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(responseText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleRating = async (newRating: 'like' | 'dislike') => {
    setRating(newRating);
    if (newRating === 'dislike') {
      setShowFeedbackInput(true);
    }
    await sendFeedback(newRating, '');
  };

  const sendFeedback = async (selectedRating: 'like' | 'dislike', text: string) => {
    setIsSubmitting(true);
    try {
      await fetch('/api/ai/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messageId,
          rating: selectedRating,
          feedbackText: text,
          feature,
          prompt: promptText,
          response: responseText,
        }),
      });
    } catch (err) {
      console.error('Failed to send feedback:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating) {
      await sendFeedback(rating, feedbackText);
      setShowFeedbackInput(false);
      setFeedbackText('');
    }
  };

  return (
    <div className="mt-3 pt-3 border-t border-slate-800/60 flex flex-col gap-2 dir-rtl" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
            title="نسخ النص"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
          </button>

          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
              title="إعادة التوليد"
            >
              <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
              <span>إعادة</span>
            </button>
          )}

          {onSimplify && (
            <button
              onClick={onSimplify}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
              title="تبسيط الإجابة"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>تبسيط</span>
            </button>
          )}

          {onExplainDeeper && (
            <button
              onClick={onExplainDeeper}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
              title="شرح تفصيلي"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>شرح أعمق</span>
            </button>
          )}

          {onQuizMe && (
            <button
              onClick={onQuizMe}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
              title="إنشاء كويز من الإجابة"
            >
              <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
              <span>اختبرني</span>
            </button>
          )}

          {onSummarize && (
            <button
              onClick={onSummarize}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
              title="تلخيص الأفكار الرئيسية"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>تلخيص</span>
            </button>
          )}
        </div>

        {/* Rating Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleRating('like')}
            className={`p-1.5 rounded-lg border transition ${
              rating === 'like'
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                : 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
            title="إجابة ممتازة"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleRating('dislike')}
            className={`p-1.5 rounded-lg border transition ${
              rating === 'dislike'
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                : 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
            title="إجابة محتاجة تحسين"
          >
            <ThumbsDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Dislike Feedback Comment Box */}
      {showFeedbackInput && (
        <form onSubmit={handleFeedbackSubmit} className="mt-2 flex items-center gap-2">
          <input
            type="text"
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="ما سبب عدم إعجابك بالإجابة؟ (اختياري)"
            className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-slate-700"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-sky-600 hover:bg-sky-500 text-white text-xs px-3 py-1.5 rounded-lg transition disabled:opacity-50"
          >
            إرسال
          </button>
        </form>
      )}
    </div>
  );
};

export default AIToolbar;
