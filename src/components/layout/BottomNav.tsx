'use client';

import { Compass, Flame, PlusCircle, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { authClient } from '@/modules/identity/infrastructure/auth-client';

const tabs = [
  { href: '/', label: 'ホーム', icon: Flame },
  { href: '/quests', label: 'クエスト', icon: Compass },
  { href: '/spots/register', label: '登録', icon: PlusCircle, accent: true },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const accountLabel = session?.user ? 'マイページ' : 'ログイン';
  const navigationTabs = [...tabs, { href: '/mypage', label: accountLabel, icon: User }];

  return (
    <nav className="bottom-nav fixed bottom-0 inset-x-0 z-50 bg-card/95 backdrop-blur-xl border-t border-border/60 flex md:hidden items-start justify-around px-2 pt-2">
      {navigationTabs.map(({ href, label, icon: Icon, accent }) => {
        const active = href === '/' ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl transition-all duration-200 min-w-[56px] touch-item',
              active ? 'text-primary' : 'text-muted-foreground',
              accent && !active && 'text-[hsl(var(--accent))]'
            )}
          >
            <div
              className={cn(
                'relative flex items-center justify-center w-10 h-8 rounded-2xl transition-all duration-200',
                active && 'bg-primary/10',
                accent && !active && 'bg-[hsl(var(--accent))]/10'
              )}
            >
              <Icon
                className={cn(
                  'w-5 h-5 transition-all duration-200',
                  active ? 'stroke-[2.5]' : 'stroke-[1.8]',
                  accent && !active && 'text-[hsl(var(--accent))]'
                )}
              />
              {active && (
                <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
              )}
            </div>
            <span
              className={cn(
                'text-[10px] font-semibold transition-all',
                active ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
