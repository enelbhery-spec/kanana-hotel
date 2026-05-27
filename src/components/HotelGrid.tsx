import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HotelGrid() {
  const featuredHotels = [
    {
      id: 1,
      name: 'قصر كتاركت القديم',
      location: 'أسوان، النيل',
      image: PlaceHolderImages.find(img => img.id === 'hotel-aswan')?.imageUrl,
      price: '٤٥٠٠ ج.م',
      rating: 4.9,
      tags: ['تراثي', 'إطلالة نيلية']
    },
    {
      id: 2,
      name: 'ريتز كارلتون النيل',
      location: 'القاهرة، وسط المدينة',
      image: PlaceHolderImages.find(img => img.id === 'hotel-cairo')?.imageUrl,
      price: '٥٢٠٠ ج.م',
      rating: 4.8,
      tags: ['فاخر', 'وسط المدينة']
    },
    {
      id: 3,
      name: 'سيسل الإسكندرية',
      location: 'الإسكندرية، محطة الرمل',
      image: PlaceHolderImages.find(img => img.id === 'hotel-alexandria')?.imageUrl,
      price: '٣١٠٠ ج.م',
      rating: 4.7,
      tags: ['تاريخي', 'بحر المتوسط']
    }
  ];

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-5xl font-headline mb-6 leading-tight">استكشف ملاذك القادم في أرض الكنانة</h2>
            <p className="text-lg text-muted-foreground font-body">
              مجموعة مختارة بعناية من الفنادق التي تجمع بين أصالة التاريخ وفخامة الضيافة الحديثة.
            </p>
          </div>
          <Button variant="link" className="text-secondary font-headline text-lg gap-2 group">
            عرض كل الفنادق
            <ArrowRight className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
          </Button>
        </div>

        <div className="asymmetric-grid">
          {featuredHotels.map((hotel, idx) => (
            <div key={hotel.id} className="reveal-anim" style={{ animationDelay: `${idx * 0.2}s` }}>
              <Card className="group border-none bg-transparent overflow-hidden shadow-none">
                <div className="relative aspect-[16/10] overflow-hidden mb-6">
                  <Image
                    src={hotel.image || ''}
                    alt={hotel.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    {hotel.tags.map(tag => (
                      <Badge key={tag} className="bg-white/90 text-primary hover:bg-white">{tag}</Badge>
                    ))}
                  </div>
                </div>
                <CardContent className="p-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-2xl font-headline mb-1 group-hover:text-secondary transition-colors">{hotel.name}</h3>
                      <p className="text-muted-foreground flex items-center gap-1 text-sm">
                        <MapPin className="w-4 h-4" />
                        {hotel.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-amber-600">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-bold">{hotel.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t">
                    <p className="text-xl font-headline">
                      <span className="text-sm font-body text-muted-foreground ml-1">تبدأ من</span>
                      {hotel.price}
                    </p>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-none px-8">
                      حجز الآن
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}