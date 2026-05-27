import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Compass, Camera, Map } from 'lucide-react';

export function ExperienceCards() {
  const experiences = [
    {
      title: 'عشاء تحت ضوء النجوم',
      location: 'الصحراء البيضاء',
      icon: Compass,
      image: PlaceHolderImages.find(img => img.id === 'experience-desert')?.imageUrl
    },
    {
      title: 'جولة فلوكة عند الغروب',
      location: 'نيل القاهرة',
      icon: Camera,
      image: PlaceHolderImages.find(img => img.id === 'experience-nile')?.imageUrl
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-headline mb-8">تجارب تتجاوز مجرد الإقامة</h2>
            <p className="text-lg text-muted-foreground font-body mb-8">
              نحن لا نقدم لك مكاناً للنوم فحسب، بل نفتح لك أبواباً لاكتشاف روح مصر الحقيقية من خلال تجارب محلية منسقة بعناية.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 p-4 border rounded-none hover:bg-accent transition-colors">
                <Map className="w-8 h-8 text-secondary shrink-0" />
                <div>
                  <h4 className="font-headline text-xl mb-1">بطاقات المواقع الذكية</h4>
                  <p className="text-sm text-muted-foreground">اكتشف المواقع التاريخية القريبة والمسافات الدقيقة من مكان إقامتك.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {experiences.map((exp, idx) => (
              <Card key={idx} className="overflow-hidden border-none group">
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-48 h-48 shrink-0 overflow-hidden">
                    <Image 
                      src={exp.image || ''} 
                      alt={exp.title} 
                      fill 
                      className="object-cover transition-transform group-hover:scale-110" 
                    />
                  </div>
                  <CardContent className="p-6 flex flex-col justify-center">
                    <exp.icon className="w-6 h-6 text-primary mb-3" />
                    <h3 className="text-2xl font-headline mb-1">{exp.title}</h3>
                    <p className="text-muted-foreground">{exp.location}</p>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}