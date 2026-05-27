// src/app/page.tsx
import { supabase } from '@/lib/supabase';

// إعداد جلب البيانات من Supabase مع ميزة إعادة التحقق لضمان السرعة والسيو (SEO)
async function getHotels() {
  const { data: hotels, error } = await supabase
    .from('hotels')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching hotels:', error.message);
    return [];
  }

  return hotels || [];
}

export default async function Home() {
  const hotels = await getHotels();

  return (
    <div className="relative">
      {/* قسم الخلفية الجمالية (Hero Section) */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="font-serif text-4xl md:text-6xl text-white mb-6 leading-tight drop-shadow-lg">
            اكتشف سحر الإقامة في <span className="text-amber-400">كنانة</span>
          </h1>
          <p className="text-slate-200 text-lg md:text-xl mb-10 font-light max-w-2xl mx-auto">
            من شواطئ العين السخنة الهادئة إلى قلب التراث المصري، نحجز لك التجربة التي تستحقها.
          </p>

          {/* محرك البحث (Search Bar) */}
          <div className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto items-center">
            
            {/* 1. حقل الوجهة */}
            <div className="flex-1 w-full p-3 border-b md:border-b-0 md:border-l border-slate-100 text-right">
              <label htmlFor="destination" className="block text-xs text-slate-400 mb-1">الوجهة أو الفندق</label>
              <input 
                id="destination"
                type="text" 
                placeholder="العين السخنة، الجلالة..." 
                className="w-full outline-none text-slate-700 font-medium bg-transparent" 
              />
            </div>

            {/* 2. حقل التاريخ */}
            <div className="flex-1 w-full p-3 text-right">
              <label htmlFor="travel-date" className="block text-xs text-slate-400 mb-1">تاريخ الرحلة</label>
              <input 
                id="travel-date"
                type="date" 
                placeholder="اختر التاريخ"
                className="w-full outline-none text-slate-700 bg-transparent" 
              />
            </div>

            {/* 3. زر البحث */}
            <button className="w-full md:w-auto bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-amber-500 transition-colors duration-300 whitespace-nowrap">
              بحث الآن
            </button>
            
          </div>
        </div>
      </section>

      {/* قسم الفنادق المقترحة (الديناميكي الحقيقي) */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-3xl text-slate-800">أبرز الوجهات في السخنة</h2>
          <button className="text-amber-600 font-bold border-b-2 border-amber-600 pb-1">عرض الكل</button>
        </div>
        
        {/* شبكة عرض كروت الفنادق الحقيقية من الداتابيز */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hotels.length === 0 ? (
            <p className="text-slate-500 text-center col-span-3">جاري تحميل الفنادق أو لا توجد بيانات حالياً...</p>
          ) : (
            hotels.map((hotel) => (
              <div key={hotel.id} className="group cursor-pointer rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all">
                <div className="h-64 bg-slate-200 relative overflow-hidden">
                   {/* عرض صورة الفندق الحقيقية القادمة من السيرفر */}
                   <img 
                     src={hotel.image_url || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600"} 
                     alt={hotel.name}
                     className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                   />
                   <span className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold">
                     ⭐ {hotel.stars || '4.5'}
                   </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-slate-800">{hotel.name}</h3>
                  <p className="text-slate-500 text-sm mb-4">{hotel.location}</p>
                  <div className="flex justify-between items-center border-t border-slate-50 pt-4">
                    <span className="text-slate-900 font-bold">
                      {Number(hotel.price_per_night).toLocaleString('ar-EG')} ج.م 
                      <small className="font-light text-slate-400"> / ليلة</small>
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}