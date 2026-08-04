'use client';

import { Bell, Compass, Map, PlusCircle, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { authClient } from '@/modules/identity/infrastructure/auth-client';

const navItems = [
  { href: '/quests', label: 'クエスト', icon: Compass },
  { href: '/quests/register', label: 'クエスト作成', icon: PlusCircle },
  { href: '/spots', label: 'スポット', icon: Map },
  { href: '/spots/register', label: 'スポット登録', icon: PlusCircle },
];

function isNavItemActive(pathname: string, href: string) {
  if (pathname === href) return true;
  if (href === '/quests') return pathname.startsWith('/quests/') && pathname !== '/quests/register';
  if (href === '/spots') return pathname.startsWith('/spots/') && pathname !== '/spots/register';
  return false;
}

export default function MobileHeader() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const accountLabel = session?.user ? 'マイページ' : 'ログイン';
  const accountInitial = session?.user?.name?.trim().slice(0, 1).toUpperCase() ?? 'U';

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-card/95 backdrop-blur-xl border-b border-border/60 h-14 md:h-16">
      <div className="relative h-full max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Quespot ホーム">
          <div className="w-7 h-7 rounded-lg quest-gradient flex items-center justify-center shadow-sm md:w-8 md:h-8">
            <Map className="w-3.5 h-3.5 text-white md:w-4 md:h-4" />
          </div>
          <span className="font-black text-lg tracking-tight leading-none md:text-xl">
            <span className="text-primary">Que</span>
            <span className="text-[hsl(var(--accent))]">spot</span>
          </span>
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${isNavItemActive(pathname, href) ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 md:hidden">
          <Link
            href="/quests"
            aria-label="クエストを検索"
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors touch-item"
          >
            <Search className="w-4.5 h-4.5 text-muted-foreground" />
          </Link>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label="通知を開く"
                className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors touch-item"
              >
                <Bell className="w-4.5 h-4.5 text-muted-foreground" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-72 p-4">
              <p className="font-semibold text-sm">通知</p>
              <p className="mt-3 text-sm text-muted-foreground">新しい通知はありません。</p>
            </PopoverContent>
          </Popover>
        </div>
        <Link
          href="/mypage"
          aria-label={accountLabel}
          className="w-8 h-8 rounded-full quest-gradient flex items-center justify-center text-white font-bold text-xs ml-1 touch-item shadow-sm md:ml-0"
        >
          {accountInitial}
        </Link>
      </div>
    </header>
  );
}
