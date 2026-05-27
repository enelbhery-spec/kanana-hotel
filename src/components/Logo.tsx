// src/components/Logo.tsx
import React from 'react';

interface LogoProps {
  className?: string; // للتحكم في الألوان المحيطة بالخطوط
  showText?: boolean;
}

export default function Logo({ className = 'text-slate-900', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`} dir="rtl">
      {/* الأيقونة المستوحاة بالكامل من اللوجو الفندقي الجديد image_6937a0.png */}
      <div className="relative w-12 h-12 shrink-0">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* التعريفات الخاصة بالتدرج اللوني المبتكر (الأورانج إلى الموف/الوردي) */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f97316" />    {/* Orange-500 */}
              <stop offset="50%" stopColor="#ec4899" />   {/* Pink-500 */}
              <stop offset="100%" stopColor="#a855f7" />  {/* Purple-500 */}
            </linearGradient>
          </defs>

          {/* الإطار الخارجي المستدير الزوايا (Squircle) */}
          <rect
            x="6"
            y="6"
            width="88"
            height="88"
            rx="26"
            stroke="url(#logoGradient)"
            strokeWidth="7"
            fill="none"
          />

          {/* مبنى الفندق الداخلي */}
          <rect
            x="28"
            y="24"
            width="44"
            height="52"
            rx="10"
            stroke="url(#logoGradient)"
            strokeWidth="6"
            fill="none"
          />

          {/* النوافذ (النقاط الستة الفاخرة) */}
          <circle cx="40" cy="38" r="3.5" fill="url(#logoGradient)" />
          <circle cx="50" cy="38" r="3.5" fill="url(#logoGradient)" />
          <circle cx="60" cy="38" r="3.5" fill="url(#logoGradient)" />
          
          <circle cx="40" cy="49" r="3.5" fill="url(#logoGradient)" />
          <circle cx="50" cy="49" r="3.5" fill="url(#logoGradient)" />
          <circle cx="60" cy="49" r="3.5" fill="url(#logoGradient)" />

          {/* البوابة الفندقية المقوسة بالأسفل */}
          <path
            d="M43 76V66C43 62 46 60 50 60C54 60 57 62 57 66V76"
            stroke="url(#logoGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M39 63.5C42.5 61 46.5 60 50 60C53.5 60 57.5 61 61 63.5"
            stroke="url(#logoGradient)"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* اسم المنصة المتناسق هندسياً مع الهوية الجديدة */}
      {showText && (
        <div className="flex flex-col text-right select-none">
          <span 
            className="text-2xl font-black tracking-wide leading-none transition-colors duration-300"
            style={{ fontFamily: 'Cairo, sans-serif' }}
          >
            كِـنَـانَـة
          </span>
          <span className="text-[10px] text-orange-500 font-bold tracking-[0.22em] uppercase mt-1.5 font-sans">
            Kinanah Stays
          </span>
        </div>
      )}
    </div>
  );
}