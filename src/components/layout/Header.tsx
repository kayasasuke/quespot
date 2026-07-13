'use client';

import { Compass, Flame, Map, Menu, PlusCircle, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'ホーム', icon: Flame },
  { href: '/quests', label: 'クエスト', icon: Compass },
  { href: '/spots/register', label: 'スポット登録', icon: PlusCircle },
  { href: '/mypage', label: 'マイページ', icon: User },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Quespot ホーム">
            <div className="w-8 h-8 rounded-lg quest-gradient flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <Map className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-xl tracking-tight">
              <span className="text-primary">Que</span>
              <span className="text-[hsl(var(--accent))]">spot</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  pathname === href
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-muted-foreground" asChild>
              <Link href="/mypage">ログイン</Link>
            </Button>
            <Button
              size="sm"
              className="quest-gradient text-white border-0 shadow-sm hover:shadow-md hover:opacity-90 transition-all"
              asChild
            >
              <Link href="/quests">クエストを探す</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="メニューを開く"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 pt-12">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 rounded-lg quest-gradient flex items-center justify-center">
                  <Map className="w-4 h-4 text-white" />
                </div>
                <span className="font-black text-xl">
                  <span className="text-primary">Que</span>
                  <span className="text-[hsl(var(--accent))]">spot</span>
                </span>
              </div>
              <nav className="flex flex-col gap-2">
                {navItems.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                      pathname === href
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 pt-8 border-t border-border flex flex-col gap-3">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/mypage" onClick={() => setOpen(false)}>
                    ログイン
                  </Link>
                </Button>
                <Button className="w-full quest-gradient text-white border-0" asChild>
                  <Link href="/quests" onClick={() => setOpen(false)}>
                    クエストを探す
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
