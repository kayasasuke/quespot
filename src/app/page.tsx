import {
  ArrowRight,
  ChevronRight,
  Compass,
  Flame,
  MapPin,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { searchQuests } from '@/modules/quests/server';

export const dynamic = 'force-dynamic';

const STATS = [
  { label: 'クエスト', value: '148', icon: Compass, color: 'text-primary', bg: 'bg-primary/10' },
  {
    label: 'スポット',
    value: '523',
    icon: MapPin,
    color: 'text-[hsl(var(--accent))]',
    bg: 'bg-[hsl(var(--accent))]/10',
  },
  {
    label: '達成者',
    value: '12.4K',
    icon: Users,
    color: 'text-[hsl(var(--secondary))]',
    bg: 'bg-[hsl(var(--secondary))]/10',
  },
  { label: '平均評価', value: '4.7', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
];

const CATEGORIES = [
  { id: 'nature', label: '自然', emoji: '🌿', bg: 'from-green-500 to-emerald-600' },
  { id: 'food', label: 'グルメ', emoji: '🍜', bg: 'from-amber-500 to-orange-500' },
  { id: 'history', label: '歴史', emoji: '🏮', bg: 'from-red-500 to-rose-600' },
  { id: 'art', label: 'アート', emoji: '🎨', bg: 'from-violet-500 to-purple-600' },
  { id: 'nightscape', label: '夜景', emoji: '🌙', bg: 'from-blue-600 to-indigo-700' },
  { id: 'seasonal', label: '季節', emoji: '🌸', bg: 'from-pink-500 to-rose-500' },
  { id: 'urban', label: '街歩き', emoji: '🏙️', bg: 'from-slate-500 to-zinc-600' },
];

const difficultyConfig = {
  easy: { label: 'かんたん', className: 'bg-emerald-100 text-emerald-700' },
  medium: { label: 'ふつう', className: 'bg-amber-100 text-amber-700' },
  hard: { label: 'むずかしい', className: 'bg-red-100 text-red-700' },
};

export default async function HomePage() {
  const allQuests = await searchQuests.execute();
  const featuredQuests = allQuests.filter((quest) => quest.isFeatured).slice(0, 3);
  const newQuests = allQuests.filter((quest) => quest.isNew).slice(0, 4);
  const popularQuests = allQuests.slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Hero Banner */}
      <section className="relative hero-gradient text-white overflow-hidden mx-3 md:mx-auto md:max-w-7xl mt-2 md:mt-6 rounded-3xl">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-emerald-300 blur-2xl" />
          <div className="absolute bottom-4 left-4 w-24 h-24 rounded-full bg-amber-400 blur-2xl" />
        </div>
        <div className="relative px-5 py-7 md:px-12 md:py-14">
          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1 text-xs font-medium mb-3">
            <Sparkles className="w-3 h-3 text-amber-300" />
            観光ガイドには載らない穴場を発見
          </div>
          <h1 className="text-2xl md:text-5xl font-black leading-tight mb-2 md:mb-4 tracking-tight">
            まちの隠れた魅力を、
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-amber-300">
              クエストで発見。
            </span>
          </h1>
          <p className="text-white/70 text-xs md:text-base leading-relaxed mb-4 md:mb-7 max-w-xl">
            地元の人だけが知るスポットを、ゲーム感覚で巡る新しい旅のスタイル。
          </p>
          <Link
            href="/quests"
            className="inline-flex items-center gap-2 amber-gradient text-white font-semibold text-sm px-5 py-2.5 rounded-2xl shadow-lg touch-item"
          >
            クエストを始める
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="px-3 md:px-8 mt-4 md:max-w-7xl md:mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4">
          {STATS.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className={cn('rounded-2xl p-3 text-center', bg)}>
              <Icon className={cn('w-4 h-4 mx-auto mb-1', color)} />
              <div className="font-black text-foreground text-sm leading-none">{value}</div>
              <div className="text-[10px] text-muted-foreground mt-0.5 font-medium">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Scroll */}
      <section className="mt-5 md:max-w-7xl md:mx-auto">
        <div className="flex items-center justify-between px-4 mb-3">
          <h2 className="font-bold text-base text-foreground">カテゴリ</h2>
          <Link
            href="/quests"
            className="text-xs text-primary font-semibold flex items-center gap-0.5 touch-item"
          >
            すべて <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="flex gap-2.5 px-4 md:px-8 overflow-x-auto md:overflow-visible md:justify-between no-scrollbar pb-1">
          {CATEGORIES.map(({ id, label, emoji, bg }) => (
            <Link
              key={id}
              href={`/quests?category=${id}`}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 touch-item"
            >
              <div
                className={cn(
                  'w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br text-2xl shadow-sm',
                  bg
                )}
              >
                {emoji}
              </div>
              <span className="text-[10px] font-semibold text-muted-foreground whitespace-nowrap">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Quests (horizontal scroll) */}
      <section className="mt-6 md:max-w-7xl md:mx-auto">
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 rounded-full quest-gradient" />
            <h2 className="font-bold text-base text-foreground">注目のクエスト</h2>
          </div>
          <Link
            href="/quests"
            className="text-xs text-primary font-semibold flex items-center gap-0.5 touch-item"
          >
            すべて <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-5 px-4 md:px-8 overflow-x-auto md:overflow-visible no-scrollbar pb-1">
          {featuredQuests.map((quest) => {
            const diff = difficultyConfig[quest.difficulty];
            return (
              <Link
                key={quest.id}
                href={`/quests/${quest.id}`}
                className="flex-shrink-0 w-64 md:w-auto rounded-2xl overflow-hidden bg-card border border-border shadow-sm touch-item"
              >
                <div className="relative h-36 overflow-hidden">
                  <Image
                    src={quest.thumbnailUrl}
                    alt={quest.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 256px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {quest.isNew && (
                    <span className="absolute top-2 left-2 bg-[hsl(var(--accent))] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      NEW
                    </span>
                  )}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                    <span
                      className={cn(
                        'text-[10px] font-bold px-2 py-0.5 rounded-full',
                        diff.className
                      )}
                    >
                      {diff.label}
                    </span>
                    <span className="flex items-center gap-0.5 text-white text-xs font-bold">
                      <Zap className="w-3 h-3 text-amber-400" />
                      {quest.points}pt
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-xs text-foreground leading-snug line-clamp-2 mb-1.5">
                    {quest.title}
                  </h3>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {quest.rating}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Users className="w-3 h-3" />
                      {quest.completions}人
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Ranking */}
      <section className="mt-6 px-4 md:px-8 md:max-w-7xl md:mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-[hsl(var(--accent))]" />
          <h2 className="font-bold text-base text-foreground">人気ランキング</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-2 md:gap-4">
          {popularQuests.map((quest, i) => {
            const rankColors = [
              'bg-amber-400 text-white',
              'bg-slate-300 text-slate-700',
              'bg-orange-300 text-white',
              'bg-muted text-muted-foreground',
            ];
            return (
              <Link
                key={quest.id}
                href={`/quests/${quest.id}`}
                className="flex items-center gap-3 bg-card rounded-2xl p-3 border border-border touch-item"
              >
                <div
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center font-black text-xs flex-shrink-0',
                    rankColors[i]
                  )}
                >
                  {i + 1}
                </div>
                <Image
                  src={quest.thumbnailUrl}
                  alt={quest.title}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-xs text-foreground line-clamp-1">
                    {quest.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      {quest.rating}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Zap className="w-2.5 h-2.5 text-primary" />
                      {quest.points}pt
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Users className="w-2.5 h-2.5" />
                      {quest.completions}人
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* New Quests */}
      <section className="mt-6 px-4 md:px-8 md:max-w-7xl md:mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-[hsl(var(--accent))]" />
            <h2 className="font-bold text-base text-foreground">新着クエスト</h2>
          </div>
          <Link
            href="/quests?sort=new"
            className="text-xs text-primary font-semibold flex items-center gap-0.5 touch-item"
          >
            すべて <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {newQuests.map((quest) => {
            const diff = difficultyConfig[quest.difficulty];
            return (
              <Link
                key={quest.id}
                href={`/quests/${quest.id}`}
                className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm touch-item"
              >
                <div className="relative h-28 overflow-hidden">
                  <Image
                    src={quest.thumbnailUrl}
                    alt={quest.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-2 right-2 bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    NEW
                  </span>
                </div>
                <div className="p-2.5">
                  <h3 className="font-bold text-[11px] text-foreground line-clamp-2 leading-snug mb-1.5">
                    {quest.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'text-[9px] font-bold px-1.5 py-0.5 rounded-full',
                        diff.className
                      )}
                    >
                      {diff.label}
                    </span>
                    <span className="flex items-center gap-0.5 text-[10px] font-bold text-[hsl(var(--accent))]">
                      <Zap className="w-2.5 h-2.5" />
                      {quest.points}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-3 md:mx-auto md:max-w-[1216px] mt-6 rounded-3xl overflow-hidden quest-gradient text-white relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white blur-2xl" />
        </div>
        <div className="relative px-5 py-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-white/70 mb-1">あなたのスポットを共有</p>
            <h3 className="font-black text-base leading-tight">
              地元の穴場を
              <br />
              みんなに伝えよう
            </h3>
          </div>
          <Link
            href="/spots/register"
            className="flex-shrink-0 amber-gradient text-white font-bold text-xs px-4 py-2.5 rounded-2xl shadow-lg touch-item whitespace-nowrap flex items-center gap-1"
          >
            登録する
            <MapPin className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <div className="h-4" />
    </div>
  );
}
