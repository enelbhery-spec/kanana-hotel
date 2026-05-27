// src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';
import Logo from '../components/Logo';
import PwaInstaller from '../components/PwaInstaller';

// هنا نقوم بتعريف الأيقونات و الـ Apple Touch Icon بالطريقة الرسمية لـ Next.js بالإشارة إلى اللوجو الجديد
export const metadata: Metadata = {
  title: 'كنانة للإقامة | Kinanah Stays',
  description: 'Luxury hotel stays and heritage experiences in Egypt',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.png', // يشير مباشرة إلى اللوجو المتدرج الجديد في مجلد app بعد حظر الفايف آيكون القديم
    apple: [
      {
        url: '/icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'كنانة',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0f172a',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* نترك الـ head نظيفاً فقط للخطوط، وNext.js سيتولى حقن الـ apple-touch-icon تلقائياً */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Cairo:wght@300;400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-amber-200 min-h-screen flex flex-col justify-between overflow-x-hidden">
        
        {/* شريط ذكي يظهر للمستخدمين لتثبيت الموقع كتطبيق ويب على شاشة الجوال */}
        <PwaInstaller />

        <main className="w-full flex-grow transition-all duration-500 overflow-x-hidden">
          {children}
        </main>

        {/* ----------------- الـ Footer الاحترافي والقانوني للأفلييت ----------------- */}
        <footer className="bg-slate-900 text-slate-400 pt-12 pb-6 border-t border-slate-800 text-right font-sans w-full overflow-x-hidden">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            
            <div className="flex flex-col gap-4">
              <Logo className="text-white" showText={true} />
              <p className="text-sm leading-relaxed text-slate-400">
                منصة متخصصة في ترشيح ومراجعة أفضل الوجهات الفندقية والسياحية in مصر، نساعدك على اختيار التجربة التي تستحقها في العين السخنة والجلالة بأعلى كفاءة.
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-4">روابط هامة</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/privacy-policy" className="hover:text-amber-400 transition-colors">سياسة الخصوصية</a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-amber-400 transition-colors">الشروط والأحكام</a>
                </li>
                <li>
                  <a href="/affiliate-disclosure" className="hover:text-amber-400 transition-colors text-amber-400/90 font-medium">إخلاء مسؤولية الأفلييت</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-4">توثيق المنصة</h3>
              <p className="text-xs leading-relaxed text-slate-500">
                هذا الموقع يمتثل بالكامل ومعتمد لمعايير شبكات التسويق بالعمولة العالمية. يتم تحديث الأسعار والتوافرية بشكل دوري لضمان تجربة مستخدم دقيقة وموثوقة لرواد الموقع.
              </p>
            </div>

          </div>

          <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
            <p>جميع الحقوق محفوظة © {new Date().getFullYear()} لمنصة كنانة للإقامة (Kinanah Stays).</p>
          </div>
        </footer>

      </body>
    </html>
  );
}