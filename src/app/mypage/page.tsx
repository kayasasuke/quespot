import {
  ChevronRight,
  Clock,
  Compass,
  Crown,
  Flame,
  MapPin,
  Star,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import SignOutButton from '@/components/auth/SignOutButton';
import { Button } from '@/components/ui/button';
import { MOCK_QUESTS, MOCK_USER } from '@/lib/mock-data';
import { getAuth } from '@/modules/identity/infrastructure/auth';

export const dynamic = 'force-dynamic';

function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-full bg-muted ${className ?? 'h-2'}`}>
      <div
        className="h-full bg-primary rounded-full transition-all duration-700"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

const RARITY_CONFIG = {
  common: { label: 'コモン', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  rare: { label: 'レア', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  epic: { label: 'エピック', className: 'bg-violet-100 text-violet-700 border-violet-200' },
  legendary: { label: 'レジェンダリー', className: 'bg-amber-100 text-amber-700 border-amber-200' },
};

const ACTIVITY_ICONS: Record<string, string> = {
  nature: '🌿',
  food: '🍜',
  history: '🏮',
  art: '🎨',
  nightscape: '🌙',
  seasonal: '🌸',
  urban: '🏙️',
  badge: '🏅',
  review: '⭐',
};

const LEADERBOARD = [
  { rank: 1, name: 'アドベンチャー太郎', points: 4250, quests: 8, avatar: '🧭' },
  { rank: 2, name: '冒険者ユキ', points: 3980, quests: 7, avatar: '🌸' },
  { rank: 3, name: 'まち歩きケン', points: 3540, quests: 6, avatar: '🗺️' },
  { rank: 4, name: '写真家アヤ', points: 2890, quests: 5, avatar: '📸' },
  { rank: 5, name: '歴史探偵ソウ', points: 2560, quests: 4, avatar: '🔍' },
];

export default async function MyPage() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect('/sign-in?callbackUrl=/mypage');

  const user = { ...MOCK_USER, name: session.user.name };
  const xpProgress = (user.xp / user.nextLevelXp) * 100;
  const completedQuests = MOCK_QUESTS.slice(0, user.completedQuests);
  const earnedBadges = user.badges.filter((b) => b.earnedAt);
  const pendingBadges = user.badges.filter((b) => !b.earnedAt);

  return (
    <div className="min-h-screen">
      {/* Profile Header */}
      <div className="hero-gradient text-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8 pt-4 md:pt-8 pb-14">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl font-black border border-white/30 shadow-lg flex-shrink-0">
              {user.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h1 className="text-xl font-black truncate">{user.name}</h1>
                <span className="badge-pill bg-amber-400 text-white text-xs font-bold shadow-sm flex-shrink-0">
                  <Crown className="w-3 h-3" />
                  Lv.{user.level}
                </span>
              </div>
              {user.bio && <p className="text-white/70 text-xs mb-2 line-clamp-1">{user.bio}</p>}
              <div>
                <div className="flex items-center justify-between text-[10px] text-white/60 mb-1">
                  <span>Lv.{user.level}</span>
                  <span>
                    {user.xp.toLocaleString()} / {user.nextLevelXp.toLocaleString()} XP
                  </span>
                  <span>Lv.{user.level + 1}</span>
                </div>
                <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full"
                    style={{ width: `${xpProgress}%` }}
                  />
                </div>
              </div>
            </div>
            <SignOutButton />
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5">
            {[
              { icon: Zap, label: '合計pt', value: user.totalPoints.toLocaleString() },
              { icon: Compass, label: '達成', value: `${user.completedQuests}本` },
              { icon: MapPin, label: '登録', value: `${user.registeredSpots}箇所` },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur-sm rounded-xl px-2 py-3 text-center border border-white/20"
              >
                <Icon className="w-4 h-4 mx-auto mb-1 text-white/80" />
                <div className="text-base font-black">{value}</div>
                <div className="text-[10px] text-white/60 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 -mt-6 space-y-4">
        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-base text-foreground mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            最近のアクティビティ
          </h2>
          <div className="space-y-1">
            {user.recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-3 p-2.5 rounded-xl active:bg-muted/50 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-lg flex-shrink-0">
                  {ACTIVITY_ICONS[activity.iconType] ?? '🗺️'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground line-clamp-1">
                    {activity.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{activity.subtitle}</p>
                </div>
                <span className="text-[10px] text-muted-foreground flex-shrink-0">
                  {activity.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Quests */}
        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-base text-foreground flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              達成済みクエスト
            </h2>
            <Button
              variant="ghost"
              size="sm"
              className="text-primary font-semibold text-xs h-7 px-2"
              asChild
            >
              <Link href="/quests">
                もっと <ChevronRight className="w-3 h-3 ml-0.5" />
              </Link>
            </Button>
          </div>
          <div className="space-y-1.5">
            {completedQuests.slice(0, 4).map((quest) => (
              <Link
                key={quest.id}
                href={`/quests/${quest.id}`}
                className="flex items-center gap-3 p-2.5 rounded-xl active:bg-muted/50 transition-colors group"
              >
                <img
                  src={quest.thumbnailUrl}
                  alt={quest.title}
                  className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-foreground line-clamp-1">
                    {quest.title}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-0.5">
                    <span className="flex items-center gap-0.5">
                      <Zap className="w-2.5 h-2.5 text-[hsl(var(--accent))]" />
                      {quest.points}pt
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      {quest.rating}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Badges Earned */}
        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-base text-foreground mb-3 flex items-center gap-2">
            <Flame className="w-4 h-4 text-[hsl(var(--accent))]" />
            獲得バッジ
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {earnedBadges.map((badge) => {
              const rarity = RARITY_CONFIG[badge.rarity];
              return (
                <div
                  key={badge.id}
                  className="flex flex-col items-center gap-1 p-2 rounded-xl border"
                  title={badge.description}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg border ${rarity.className}`}
                  >
                    🏅
                  </div>
                  <span className="text-[9px] font-semibold text-foreground text-center leading-tight line-clamp-1">
                    {badge.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Challenge Badges */}
        {pendingBadges.length > 0 && (
          <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
            <h2 className="font-bold text-base text-foreground mb-3">チャレンジ中</h2>
            <div className="space-y-3">
              {pendingBadges.map((badge) => (
                <div key={badge.id} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-base">🎯</span>
                      <span className="text-xs font-medium text-foreground">{badge.name}</span>
                    </div>
                    {badge.progress !== undefined && badge.maxProgress && (
                      <span className="text-[10px] text-muted-foreground">
                        {badge.progress}/{badge.maxProgress}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-muted-foreground">{badge.description}</p>
                  {badge.progress !== undefined && badge.maxProgress && (
                    <ProgressBar
                      value={(badge.progress / badge.maxProgress) * 100}
                      className="h-1.5"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leaderboard */}
        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-base text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[hsl(var(--secondary))]" />
            ランキング
          </h2>
          <div className="space-y-1.5">
            {LEADERBOARD.map(({ rank, name, points, quests, avatar }) => (
              <div
                key={rank}
                className={`flex items-center gap-3 p-2.5 rounded-xl ${name === user.name ? 'bg-emerald-50 border border-emerald-200' : ''}`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 ${
                    rank === 1
                      ? 'bg-amber-400 text-white'
                      : rank === 2
                        ? 'bg-slate-300 text-slate-700'
                        : rank === 3
                          ? 'bg-orange-300 text-white'
                          : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {rank}
                </div>
                <span className="text-base flex-shrink-0">{avatar}</span>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs font-semibold truncate ${name === user.name ? 'text-primary' : 'text-foreground'}`}
                  >
                    {name}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{quests}クエスト</p>
                </div>
                <span className="text-xs font-bold text-[hsl(var(--accent))] flex-shrink-0">
                  {points.toLocaleString()}pt
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="h-2" />
      </div>
    </div>
  );
}
