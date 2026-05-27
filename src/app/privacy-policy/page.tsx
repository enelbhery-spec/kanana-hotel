// src/app/privacy-policy/page.tsx
export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-right" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <h1 className="text-3xl font-bold text-slate-900 mb-6 border-b pb-4">سياسة الخصوصية</h1>
      
      <div className="space-y-6 text-slate-600 leading-relaxed text-base">
        <p>
          في منصة <strong>كنانة للإقامة (Kinanah Stays)</strong>، نولي خصوصية زوارنا أهمية بالغة. تشرح هذه الوثيقة أنواع المعلومات الشخصية التي نجمعها وكيفية استخدامها.
        </p>

        <h2 className="text-xl font-bold text-slate-800 mt-8 mb-2">1. ملفات السجل (Log Files)</h2>
        <p>
          مثل العديد من مواقع الويب الأخرى، تستخدم منصة كنانة ملفات السجل. معلومات السجل تشمل: بروتوكول الإنترنت (IP)، نوع المتصفح، مزود خدمة الإنترنت (ISP)، تاريخ ووقت الزيارة، والصفحات التي تم الدخول إليها. هذه البيانات تُستخدم فقط لتحليل الاتجاهات وإدارة الموقع وتحسين تجربة المستخدم، وهي غير مرتبطة بأي معلومات تحدد هويتك الشخصية.
        </p>

        <h2 className="text-xl font-bold text-slate-800 mt-8 mb-2">2. ملفات تعريف الارتباط (Cookies) وشبكات الإعلانات والأفلييت</h2>
        <p>
          نظراً لأن موقعنا يعتمد على برامج التسويق بالعمولة (Affiliate Programs) لجهات خارجية مثل (Booking.com / Expedia)، فإن هذه الشركات تستخدم ملفات تعريف الارتباط (Cookies) عند نقرك على روابط الحجز الخاصة بها. تساعدهم هذه الملفات في معرفة أن الحجز قد تم من خلال موقعنا لضمان احتساب العمولة، وتخضع هذه العمليات لسياسات الخصوصية الخاصة بتلك الشركات مباشرة.
        </p>

        <h2 className="text-xl font-bold text-slate-800 mt-8 mb-2">3. موافقة المستخدم</h2>
        <p>
          باستخدامك لموقعنا، فإنك توافق على سياسة الخصوصية الخاصة بنا وتلتزم بشروطها.
        </p>
      </div>
    </div>
  );
}