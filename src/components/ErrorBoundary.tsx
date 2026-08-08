'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RotateCcw, MessageCircle, ShieldAlert } from 'lucide-react';
import WhatsAppReportModal, { ErrorDetails } from './WhatsAppReportModal';

interface Props {
  children: ReactNode;
  sectionName?: string;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorId: string;
  isReportModalOpen: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorId: '',
    isReportModalOpen: false,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    const randomId = `UNI-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    return {
      hasError: true,
      error,
      errorId: randomId,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Captured isolated section error:', error, errorInfo);
  }

  private handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorId: '',
      isReportModalOpen: false,
    });
  };

  private handleOpenReportModal = () => {
    this.setState({ isReportModalOpen: true });
  };

  private handleCloseReportModal = () => {
    this.setState({ isReportModalOpen: false });
  };

  public render() {
    if (this.state.hasError) {
      const section = this.props.sectionName || 'هذا الجزء';
      const errorDetails: ErrorDetails = {
        id: this.state.errorId,
        page: typeof window !== 'undefined' ? window.location.pathname : 'منصة UniMind',
        feature: section,
        errorType: this.state.error?.message || 'حدث خطأ استثنائي أثناء المعالجة.',
        time: new Date().toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }),
        deviceInfo: typeof navigator !== 'undefined' ? navigator.userAgent : 'غير معروف',
      };

      return (
        <div className="my-4 p-6 bg-slate-900/90 border border-rose-500/30 rounded-3xl text-center dir-rtl shadow-xl relative overflow-hidden" dir="rtl">
          <div className="max-w-md mx-auto flex flex-col items-center">
            
            {/* Warning Icon Badge */}
            <div className="bg-rose-500/10 text-rose-400 p-4 rounded-3xl border border-rose-500/20 mb-4 shadow-lg shadow-rose-500/10">
              <AlertCircle className="w-8 h-8 animate-pulse" />
            </div>

            {/* Error Message */}
            <h3 className="text-xl font-black text-white mb-1">
              {this.props.fallbackTitle || 'حدث خطأ في هذا الجزء فقط.'}
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              تأثر قسم <span className="text-rose-400 font-bold">{section}</span> بخطأ مؤقت، وباقي المنصة تعمل بشكل طبيعي.
            </p>

            {/* Error ID Badge */}
            <div className="inline-flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-[11px] text-slate-400 font-mono mb-6">
              <ShieldAlert className="w-3.5 h-3.5 text-sky-400" />
              <span>رمز التقرير: <strong className="text-sky-300">{this.state.errorId}</strong></span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 w-full">
              <button
                onClick={this.handleRetry}
                className="flex-1 min-w-[140px] bg-sky-600 hover:bg-sky-500 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-md shadow-sky-600/20 transition"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إعادة المحاولة</span>
              </button>

              <button
                onClick={this.handleOpenReportModal}
                className="flex-1 min-w-[160px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-md shadow-emerald-600/20 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>إبلاغ أخوكم أحمد حسن</span>
              </button>
            </div>

          </div>

          {/* WhatsApp Incident Report Dialog */}
          <WhatsAppReportModal
            isOpen={this.state.isReportModalOpen}
            onClose={this.handleCloseReportModal}
            errorDetails={errorDetails}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
