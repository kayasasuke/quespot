'use client';

import { Bell, Compass, Map, PlusCircle, Search, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { authClient } from '@/modules/identity/infrastructure/auth-client';

const PAGE_TITLES: Record<string, string> = {
  '/': '',
  '/quests': 'クエストを探す',
  '/quests/register': 'クエストを作成',
  '/spots': 'スポットを探す',
  '/spots/register': 'スポットを登録',
  '/mypage': 'マイページ',
};

export default function MobileHeader() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const isHome = pathname === '/';
  const title = PAGE_TITLES[pathname] ?? '';
  const accountLabel = session?.user ? 'マイページ' : 'ログイン';
  const accountInitial = session?.user?.name?.trim().slice(0, 1).toUpperCase() ?? 'U';

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-card/95 backdrop-blur-xl border-b border-border/60 h-14 md:h-16">
      <div className="h-full max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8">
        {isHome ? (
          <>
            <Link href="/" className="flex items-center gap-2" aria-label="Quespot ホーム">
              <div className="w-7 h-7 rounded-lg quest-gradient flex items-center justify-center shadow-sm">
                <Map className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-black text-lg tracking-tight leading-none">
                <span className="text-primary">Que</span>
                <span className="text-[hsl(var(--accent))]">spot</span>
              </span>
            </Link>
            <div className="flex md:hidden items-center gap-1">
              <Link
                href="/quests"
                aria-label="クエストを検索"
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors touch-item"
              >
                <Search className="w-4.5 h-4.5 text-muted-foreground" />
              </Link>
              <button
                type="button"
                aria-label="通知"
                className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors touch-item"
              >
                <Bell className="w-4.5 h-4.5 text-muted-foreground" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[hsl(var(--accent))] rounded-full border-2 border-card" />
              </button>
              <Link
                href="/mypage"
                aria-label={accountLabel}
                className="w-8 h-8 rounded-full quest-gradient flex items-center justify-center text-white font-bold text-xs ml-1 touch-item shadow-sm"
              >
                {accountInitial}
              </Link>
            </div>
          </>
        ) : (
          <>
            <Link
              href="/"
              className="hidden md:flex items-center gap-2"
              aria-label="Quespot ホーム"
            >
              <div className="w-8 h-8 rounded-lg quest-gradient flex items-center justify-center shadow-sm">
                <Map className="w-4 h-4 text-white" />
              </div>
              <span className="font-black text-xl tracking-tight">
                <span className="text-primary">Que</span>
                <span className="text-[hsl(var(--accent))]">spot</span>
              </span>
            </Link>
            <div className="w-9 md:hidden" />
            <h1 className="font-bold text-base text-foreground">{title}</h1>
            <Link
              href="/mypage"
              aria-label={accountLabel}
              className="md:hidden w-8 h-8 rounded-full quest-gradient flex items-center justify-center text-white font-bold text-xs touch-item shadow-sm"
            >
              {accountInitial}
            </Link>
          </>
        )}
        <nav className="hidden md:flex items-center gap-1 ml-auto mr-4">
          {[
            { href: '/quests', label: 'クエスト', icon: Compass },
            { href: '/quests/register', label: 'クエスト作成', icon: PlusCircle },
            { href: '/spots', label: 'スポット', icon: Map },
            { href: '/spots/register', label: 'スポット登録', icon: PlusCircle },
            { href: '/mypage', label: accountLabel, icon: User },
          ].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${pathname.startsWith(href) ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
