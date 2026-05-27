"use client";

import { useState } from 'react';
import { Sparkles, Send, Loader2, MapPin, Building2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { suggestHotelsAndExperiences, type PersonalizedSuggesterOutput } from '@/ai/flows/personalized-hotel-and-experience-suggester';

export function AITravelAssistant() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedSuggesterOutput | null>(null);
  const [preferences, setPreferences] = useState({
    budget: 'luxury',
    travelInterests: ['تاريخ', 'ثقافة', 'فخامة'],
    numberOfTravelers: 2,
    specificDates: 'شتاء 2024'
  });

  const handleSuggest = async () => {
    setLoading(true);
    try {
      const output = await suggestHotelsAndExperiences({
        budget: preferences.budget,
        travelInterests: preferences.travelInterests,
        numberOfTravelers: preferences.numberOfTravelers,
        specificDates: preferences.specificDates
      });
      setResult(output);
    } catch (error) {
      console.error("AI assistant error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-accent/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-primary text-primary px-4 py-1">
            <Sparkles className="w-3 h-3 ml-2" />
            مساعد الوجهة الذكي
          </Badge>
          <h2 className="text-4xl md:text-5xl font-headline mb-6">خطط لرحلتك المصرية بنقرة واحدة</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-lg">
            دع ذكاءنا الاصطناعي يكتشف لك الجواهر الخفية والفنادق التاريخية التي تناسب ذوقك الرفيع.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Card className="lg:col-span-4 border-none shadow-xl bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">تفضيلات السفر</CardTitle>
              <CardDescription>أخبرنا عن رحلتك المثالية</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">الميزانية</label>
                <div className="grid grid-cols-3 gap-2">
                  {['economy', 'mid-range', 'luxury'].map((b) => (
                    <Button 
                      key={b} 
                      variant={preferences.budget === b ? 'default' : 'outline'}
                      className="text-xs py-1 h-auto"
                      onClick={() => setPreferences({...preferences, budget: b})}
                    >
                      {b === 'economy' ? 'اقتصادية' : b === 'mid-range' ? 'متوسطة' : 'فاخرة'}
                    </Button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">التاريخ المفضل</label>
                <Input 
                  placeholder="مثلاً: نوفمبر 2024" 
                  className="bg-background" 
                  value={preferences.specificDates}
                  onChange={(e) => setPreferences({...preferences, specificDates: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">عدد المسافرين</label>
                <Input 
                  type="number" 
                  className="bg-background"
                  value={preferences.numberOfTravelers}
                  onChange={(e) => setPreferences({...preferences, numberOfTravelers: parseInt(e.target.value)})}
                />
              </div>

              <Button 
                onClick={handleSuggest} 
                disabled={loading}
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-headline py-6 text-lg"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'الحصول على اقتراحات مخصصة'}
              </Button>
            </CardContent>
          </Card>

          <div className="lg:col-span-8">
            {!result && !loading ? (
              <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-12 text-center bg-white/50">
                <div className="bg-accent p-4 rounded-full mb-4">
                  <Sparkles className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-headline mb-2">في انتظار توجيهاتك...</h3>
                <p className="text-muted-foreground">املأ تفضيلاتك على اليمين لنبدأ سحر التخطيط.</p>
              </div>
            ) : loading ? (
              <div className="flex flex-col items-center justify-center p-24 space-y-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="font-headline text-xl animate-pulse">نحن نستكشف ضفاف النيل من أجلك...</p>
              </div>
            ) : (
              <div className="space-y-8 reveal-anim">
                <div>
                  <h3 className="text-2xl font-headline mb-4 flex items-center gap-2">
                    <Building2 className="w-6 h-6 text-primary" />
                    فنادق مرشحة لك
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result?.hotelRecommendations.map((hotel, idx) => (
                      <Card key={idx} className="overflow-hidden border-none shadow-md group hover:shadow-lg transition-shadow">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <Badge variant="secondary" className="bg-accent text-primary">{hotel.priceRange}</Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {hotel.location}
                            </span>
                          </div>
                          <CardTitle className="font-headline text-lg mt-2">{hotel.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{hotel.description}</p>
                          <div className="space-y-1">
                            {hotel.reasons.map((r, i) => (
                              <div key={i} className="text-xs flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                                <span>{r}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-headline mb-4 flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-secondary" />
                    تجارب محلية فريدة
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result?.localExperiences.map((exp, idx) => (
                      <Card key={idx} className="border-l-4 border-l-secondary shadow-sm">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between">
                            <Badge variant="outline" className="border-secondary text-secondary">{exp.type}</Badge>
                            {exp.seasonalEvent && <Badge className="bg-orange-100 text-orange-800">فعالية موسمية</Badge>}
                          </div>
                          <CardTitle className="font-headline text-lg mt-2">{exp.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm mb-3">{exp.description}</p>
                          <div className="text-xs text-muted-foreground italic">
                            {exp.datesAvailable && <span>متاح في: {exp.datesAvailable}</span>}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}