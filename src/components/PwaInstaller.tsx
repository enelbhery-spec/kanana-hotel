// src/components/PwaInstaller.tsx
'use client';

import { useEffect, useState } from 'react';

export default function PwaInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 1. تسجيل الـ Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch((err) => {
        console.error('Service Worker registration failed:', err);
      });
    }

    // 2. الاستماع لحدث جاهزية التثبيت
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // التأكد من أن المستخدم لم يقم بالتثبيت من قبل في هذه الجلسة
      const isAppInstalled = localStorage.getItem('kinanah_pwa_installed');
      if (!isAppInstalled) {
        setIsVisible(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // إظهار نافذة التثبيت الخاصة بالنظام (أندرويد / آي أو إس)
    deferredPrompt.prompt();

    // انتظار رد المستخدم
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      localStorage.setItem('kinanah_pwa_installed', 'true');
    }
    
    // إخفاء الشريط في كلتا الحالتين بعد التفاعل
    setIsVisible(false);
    setDeferredPrompt(null);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:max-w-sm bg-slate-900 border border-slate-800 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4 animate-bounce-short" dir="rtl">
      <div className="flex items-center gap-3">
        {/* مصغّر للوجو الفندق المتدرج الفخم */}
        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 rounded-xl flex items-center justify-center font-bold text-sm text-white shrink-0">
          ك
        </div>
        <div className="flex flex-col text-right">
          <p className="text-sm font-bold">تطبيق كنانة للإقامة</p>
          <p className="text-xs text-slate-400">تصفح أسرع وحجز مباشر من شاشتك</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={handleInstallClick}
          className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg shadow-orange-500/20 transition-all duration-200 active:scale-95 whitespace-nowrap"
        >
          تثبيت الآن
        </button>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-white p-1 text-sm"
        >
          ✕
        </button>
      </div>
    </div>
  );
}