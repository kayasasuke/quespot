import { Bookmark, ChevronRight, Clock, MapPin, Route } from 'lucide-react';
import { headers } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import SignOutButton from '@/components/auth/SignOutButton';
import { getAuth } from '@/modules/identity/infrastructure/auth';
import { DrizzleMyPageRepository } from '@/modules/profile/infrastructure/drizzle-mypage-repository';

export const dynamic = 'force-dynamic';

export default async function MyPage() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect('/sign-in?callbackUrl=/mypage');
  const dashboard = await new DrizzleMyPageRepository(session.user.id).getDashboard();
  const profile = dashboard.profile;
  const completed = dashboard.progress.filter((item) => item.isCompleted).length;
  const inProgress = dashboard.progress.filter((item) => !item.isCompleted);

  return (
    <main className="min-h-screen bg-background pb-6">
      <section className="hero-gradient relative mx-3 mt-2 overflow-hidden rounded-3xl text-white md:mx-auto md:mt-6 md:max-w-7xl">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute right-4 top-4 size-32 rounded-full bg-emerald-300 blur-2xl" />
          <div className="absolute bottom-4 left-4 size-24 rounded-full bg-amber-400 blur-2xl" />
        </div>
        <div className="relative mx-auto max-w-5xl px-5 py-7 md:px-8 md:py-10">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-3xl font-black">
              {session.user.name[0]}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-2xl font-black">{session.user.name}</h1>
              <p className="mt-1 text-sm text-white/70">
                {profile?.bio ?? 'Quespotで新しい冒険を見つけよう'}
              </p>
              <p className="mt-2 text-xs text-white/60">
                Lv.{profile?.level ?? 1} ・ {(profile?.totalPoints ?? 0).toLocaleString()} pt
              </p>
            </div>
            <SignOutButton />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 md:max-w-md">
            <Stat label="投稿" value={`${dashboard.registeredSpots.length}件`} />
            <Stat label="保存" value={`${dashboard.saved.length}件`} />
            <Stat label="達成" value={`${completed}件`} />
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-5 px-4 pt-5 pb-10 md:px-8">
        <Section
          title="進行中のクエスト"
          icon={<Route className="h-4 w-4 text-primary" />}
          empty="進行中のクエストはありません。"
          hasContent={inProgress.length > 0}
        >
          <div className="space-y-2">
            {inProgress.map((quest) => (
              <Link
                key={quest.id}
                href={`/quests/${quest.id}`}
                className="flex items-center gap-3 rounded-xl border bg-card p-3"
              >
                <Image
                  src={quest.thumbnailUrl}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{quest.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {quest.completedMissions} ミッション完了 ・ {quest.estimatedTime}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                    {quest.category}
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </Section>
        <Section
          title="保存したクエスト"
          icon={<Bookmark className="h-4 w-4 text-primary" />}
          empty="保存したクエストはありません。"
          hasContent={dashboard.saved.length > 0}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {dashboard.saved.map((quest) => (
              <Link
                key={quest.id}
                href={`/quests/${quest.id}`}
                className="flex items-center gap-3 rounded-xl border bg-card p-3"
              >
                <Image
                  src={quest.thumbnailUrl}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-semibold">{quest.title}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {quest.estimatedTime}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                    {quest.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Section>
        <Section
          title="登録したスポット"
          icon={<MapPin className="h-4 w-4 text-primary" />}
          empty="まだスポットを登録していません。"
          hasContent={dashboard.registeredSpots.length > 0}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {dashboard.registeredSpots.map((spot) => (
              <Link
                key={spot.id}
                href={`/spots/${spot.id}`}
                className="flex items-center gap-3 rounded-xl border bg-card p-3"
              >
                <Image
                  src={spot.imageUrl}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                />
                <p className="line-clamp-2 text-sm font-semibold">{spot.title}</p>
              </Link>
            ))}
          </div>
        </Section>
      </div>
    </main>
  );
}
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center">
      <b className="block text-lg">{value}</b>
      <span className="text-xs text-white/70">{label}</span>
    </div>
  );
}
function Section({
  title,
  icon,
  empty,
  hasContent,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  empty: string;
  hasContent: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm">
      <h2 className="mb-3 flex items-center gap-2 font-bold">
        {icon}
        {title}
      </h2>
      {hasContent ? children : <p className="py-3 text-sm text-muted-foreground">{empty}</p>}
    </section>
  );
}
