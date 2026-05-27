import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-luxor');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage?.imageUrl || ''}
          alt={heroImage?.description || 'Luxury Egypt Travel'}
          fill
          priority
          className="object-cover brightness-[0.85]"
          data-ai-hint="Luxor Temple Egypt"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-20">
        <div className="max-w-2xl text-white">
          <div className="overflow-hidden mb-4">
            <span className="inline-block font-body uppercase tracking-[0.4em] text-sm animate-in slide-in-from-bottom-full duration-700">
              مرحباً بكم في كنانة
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-headline mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            أناقة الإقامة <br />في قلب التاريخ
          </h1>
          <p className="text-xl font-body mb-10 text-white/90 leading-relaxed max-w-lg animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            استكشف أرقى الفنادق والتجارب الحصرية في مصر، حيث تلتقي فخامة الحاضر بعظمة الماضي.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-headline text-lg h-14 px-8 rounded-none">
              ابدأ رحلتك الآن
            </Button>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 border border-white/20">
              <Search className="w-5 h-5 text-white" />
              <input 
                type="text" 
                placeholder="أين تريد الذهاب؟" 
                className="bg-transparent border-none text-white placeholder:text-white/60 focus:ring-0 outline-none w-48 font-body"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-12 z-10 hidden lg:flex items-center gap-6">
        <div className="w-px h-24 bg-white/40" />
        <div className="text-white vertical-text flex flex-col gap-8 text-xs font-medium tracking-[0.3em] uppercase">
          <span className="rotate-180">Instagram</span>
          <span className="rotate-180">Twitter</span>
          <span className="rotate-180">Facebook</span>
        </div>
      </div>
    </section>
  );
}