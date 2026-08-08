import React, { useState, useEffect } from 'react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(() => setDeferredPrompt(null));
    }
  };

  if (!deferredPrompt) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 z-50 bg-sky-600 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between border border-sky-400 dir-rtl" dir="rtl">
      <div>
        <h4 className="font-bold text-sm">تثبيت تطبيق UniMind</h4>
        <p className="text-xs text-sky-100">ثبت التطبيق لشاشتك للوصول السريع بدون إنترنت</p>
      </div>
      <button 
        onClick={handleInstall}
        className="bg-white text-sky-900 font-extrabold px-4 py-2 rounded-xl text-xs shadow hover:bg-sky-50 transition"
      >
        تثبيت الان 🚀
      </button>
    </div>
  );
}
