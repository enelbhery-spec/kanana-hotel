import Link from 'next/link';
import { Menu, Search, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="group">
            <h1 className="font-headline text-3xl font-bold tracking-tighter text-primary group-hover:text-secondary transition-colors">
              كنانة
            </h1>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium tracking-widest uppercase">
            <Link href="/hotels" className="hover:text-secondary transition-colors">استكشاف</Link>
            <Link href="/experiences" className="hover:text-secondary transition-colors">تجارب</Link>
            <Link href="/about" className="hover:text-secondary transition-colors">قصتنا</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-primary">
            <Search className="w-5 h-5" />
          </Button>
          <Link href="/assistant">
            <Button variant="outline" className="hidden sm:flex items-center gap-2 border-primary text-primary hover:bg-primary hover:text-white">
              <Sparkles className="w-4 h-4" />
              <span>المساعد الذكي</span>
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="text-primary">
              <User className="w-5 h-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}