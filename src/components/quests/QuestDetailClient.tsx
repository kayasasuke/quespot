'use client';

import {
  ArrowLeft,
  Bookmark,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Flag,
  Lightbulb,
  MapPin,
  Navigation,
  Share2,
  Sparkles,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import SpotMapCard from '@/components/quests/SpotMapCard';
import { Button } from '@/components/ui/button';
import { CATEGORY_LABELS } from '@/lib/mock-data';
import type { Quest } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  completeMissionAction,
  startQuestAction,
  toggleSavedQuestAction,
} from '@/modules/progress/server-actions';

const difficultyConfig = {
  easy: { label: '★ かんたん', className: 'bg-emerald-100 text-emerald-700' },
  medium: { label: '★★ ふつう', className: 'bg-amber-100 text-amber-700' },
  hard: { label: '★★★ むずかしい', className: 'bg-red-100 text-red-700' },
};

interface Props {
  quest: Quest;
  initialEngagement: {
    saved: boolean;
    progress: { completedMissionIds: string[] } | null;
  };
}

export default function QuestDetailClient({ initialEngagement, quest }: Props) {
  const [completedMissions, setCompletedMissions] = useState<Set<string>>(
    new Set(initialEngagement.progress?.completedMissionIds ?? [])
  );
  const [expandedMission, setExpandedMission] = useState<string | null>(
    quest.missions[0]?.id ?? null
  );
  const [showHint, setShowHint] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState(initialEngagement.saved);
  const [started, setStarted] = useState(initialEngagement.progress !== null);
  const [pending, startTransition] = useTransition();

  const diff = difficultyConfig[quest.difficulty];
  const progress =
    quest.missions.length > 0 ? (completedMissions.size / quest.missions.length) * 100 : 0;

  const requireSignIn = (error: unknown) => {
    if (error instanceof Error && error.message === 'AUTHENTICATION_REQUIRED') {
      window.location.assign(`/sign-in?callbackUrl=/quests/${quest.id}`);
      return true;
    }
    return false;
  };

  const toggleSaved = () => {
    startTransition(async () => {
      try {
        const result = await toggleSavedQuestAction(quest.id);
        setSaved(result.saved);
      } catch (error) {
        requireSignIn(error);
      }
    });
  };

  const completeMission = (id: string) => {
    if (completedMissions.has(id)) return;
    setCompletedMissions((previous) => new Set(previous).add(id));
    startTransition(async () => {
      try {
        const result = await completeMissionAction(quest.id, id);
        setCompletedMissions(new Set(result.completedMissionIds));
      } catch (error) {
        setCompletedMissions((previous) => {
          const next = new Set(previous);
          next.delete(id);
          return next;
        });
        requireSignIn(error);
      }
    });
  };

  const startQuest = () => {
    startTransition(async () => {
      try {
        const result = await startQuestAction(quest.id);
        setStarted(true);
        setCompletedMissions(new Set(result.completedMissionIds));
        setExpandedMission(quest.missions[0]?.id ?? null);
      } catch (error) {
        requireSignIn(error);
      }
    });
  };

  const toggleHint = (id: string) => {
    setShowHint((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen pb-0">
      {/* Cover Image */}
      <div className="relative h-56 md:h-[420px] overflow-hidden -mt-14 md:mt-0">
        <Image
          src={quest.coverImageUrl}
          alt={quest.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Back button */}
        <div className="absolute top-4 left-4">
          <Button
            variant="ghost"
            size="sm"
            className="bg-black/30 hover:bg-black/50 text-white border-0 rounded-xl backdrop-blur-sm"
            asChild
          >
            <Link href="/quests">
              <ArrowLeft className="w-4 h-4 mr-2" />
              戻る
            </Link>
          </Button>
        </div>

        {/* Action buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="w-9 h-9 bg-black/30 hover:bg-black/50 text-white border-0 rounded-xl backdrop-blur-sm"
            onClick={toggleSaved}
            disabled={pending}
          >
            <Bookmark className={cn('w-4 h-4', saved && 'fill-white')} />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="w-9 h-9 bg-black/30 hover:bg-black/50 text-white border-0 rounded-xl backdrop-blur-sm"
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 md:max-w-7xl md:mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn('badge-pill text-xs', diff.className)}>{diff.label}</span>
            <span className="badge-pill bg-white/15 text-white backdrop-blur-sm">
              {CATEGORY_LABELS[quest.category]}
            </span>
          </div>
          <h1 className="text-white text-2xl md:text-4xl font-black leading-tight">
            {quest.title}
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-4 md:py-8">
        {/* Meta info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mb-4 md:mb-8">
          {[
            { icon: Clock, label: quest.estimatedTime, sub: '目安時間' },
            { icon: Navigation, label: quest.distance, sub: '距離' },
            { icon: Zap, label: `${quest.points}pt`, sub: '獲得ポイント' },
            { icon: Users, label: `${quest.completions.toLocaleString()}人`, sub: '達成者数' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={sub} className="bg-card border border-border rounded-xl p-3 text-center">
              <Icon className="w-4 h-4 mx-auto mb-1 text-primary" />
              <div className="font-bold text-foreground text-sm">{label}</div>
              <div className="text-[10px] text-muted-foreground">{sub}</div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {/* Description */}
          <div className="bg-card border border-border rounded-2xl p-5">
            <h2 className="font-bold text-lg text-foreground mb-3">クエスト概要</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">{quest.description}</p>
            {quest.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {quest.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* AI Insight */}
          {quest.aiInsight && (
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-primary">AIインサイト</span>
              </div>
              <p className="text-sm text-emerald-800 leading-relaxed">{quest.aiInsight}</p>
            </div>
          )}

          {/* Spots with Maps */}
          {quest.spots.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[hsl(var(--accent))]" />
                <h2 className="font-bold text-lg text-foreground">訪問スポット</h2>
                <span className="text-sm text-muted-foreground ml-1">
                  （{quest.spots.length}箇所）
                </span>
              </div>
              <div className="space-y-4">
                {quest.spots.map((spot, i) => (
                  <SpotMapCard key={spot.id} spot={spot} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Missions */}
          {quest.missions.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg text-foreground">ミッション</h2>
                <span className="text-sm text-muted-foreground">
                  {completedMissions.size} / {quest.missions.length} 完了
                </span>
              </div>

              {quest.missions.length > 0 && (
                <div className="mb-4">
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {quest.missions.map((mission) => {
                  const done = completedMissions.has(mission.id);
                  const expanded = expandedMission === mission.id;
                  const hintVisible = showHint.has(mission.id);

                  return (
                    <div
                      key={mission.id}
                      className={cn(
                        'rounded-xl border transition-all duration-200',
                        done ? 'bg-emerald-50 border-emerald-200' : 'bg-background border-border'
                      )}
                    >
                      <button
                        className="w-full flex items-center gap-3 p-4 text-left"
                        onClick={() => setExpandedMission(expanded ? null : mission.id)}
                      >
                        <button
                          disabled={!started || pending}
                          onClick={(e) => {
                            e.stopPropagation();
                            completeMission(mission.id);
                          }}
                          className="flex-shrink-0"
                        >
                          {done ? (
                            <CheckCircle2 className="w-6 h-6 text-primary" />
                          ) : (
                            <Circle className="w-6 h-6 text-muted-foreground" />
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-muted-foreground">
                              STEP {mission.order}
                            </span>
                            {mission.imageRequired && (
                              <span className="badge-pill bg-amber-100 text-amber-700 text-xs">
                                <Camera className="w-2.5 h-2.5" />
                                写真必須
                              </span>
                            )}
                          </div>
                          <p
                            className={cn(
                              'font-semibold text-sm mt-0.5',
                              done && 'line-through text-muted-foreground'
                            )}
                          >
                            {mission.title}
                          </p>
                        </div>
                        {expanded ? (
                          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        )}
                      </button>

                      {expanded && (
                        <div className="px-4 pb-4 pt-0">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {mission.description}
                          </p>
                          {mission.hint && (
                            <div className="mt-3">
                              {hintVisible ? (
                                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                                  <div className="flex items-center gap-1.5 mb-1.5">
                                    <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                                    <span className="text-xs font-semibold text-amber-700">
                                      ヒント
                                    </span>
                                  </div>
                                  <p className="text-xs text-amber-800">{mission.hint}</p>
                                </div>
                              ) : (
                                <button
                                  onClick={() => toggleHint(mission.id)}
                                  className="flex items-center gap-1.5 text-xs text-amber-600 hover:text-amber-700 font-medium"
                                >
                                  <Lightbulb className="w-3.5 h-3.5" />
                                  ヒントを見る
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reviews */}
          {quest.reviews.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg text-foreground">レビュー</h2>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold">{quest.rating}</span>
                  <span className="text-muted-foreground text-sm">({quest.reviewCount}件)</span>
                </div>
              </div>
              <div className="space-y-4">
                {quest.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="pb-4 border-b border-border last:border-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {review.userName[0]}
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          {review.userName}
                        </span>
                      </div>
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              'w-3.5 h-3.5',
                              i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted'
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {review.comment}
                    </p>
                    {review.aiSummary && (
                      <div className="mt-2 flex items-start gap-1.5 text-xs text-primary bg-emerald-50 rounded-lg px-3 py-2">
                        <Sparkles className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        <span>AI分析: {review.aiSummary}</span>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">{review.createdAt}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Creator */}
          <div className="bg-card border border-border rounded-2xl p-4">
            <p className="text-xs text-muted-foreground mb-2 font-medium">登録者</p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                {quest.createdBy[0]}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{quest.createdBy}</p>
                <p className="text-xs text-muted-foreground">{quest.createdAt} 登録</p>
              </div>
            </div>
          </div>

          {/* Report */}
          <button className="w-full flex items-center justify-center gap-2 text-xs text-muted-foreground transition-colors py-2 touch-item">
            <Flag className="w-3.5 h-3.5" />
            問題を報告する
          </button>

          <div className="h-20" />
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-[var(--bottom-nav-height)] md:bottom-0 inset-x-0 w-full px-4 md:px-8 pb-3 pt-2 bg-gradient-to-t from-background via-background to-transparent z-40">
        <div className="flex gap-2 max-w-5xl mx-auto">
          <Button
            variant="outline"
            className="h-11 rounded-xl flex-shrink-0 w-11 p-0"
            onClick={toggleSaved}
            disabled={pending}
          >
            <Bookmark className={cn('w-4 h-4', saved && 'fill-primary text-primary')} />
          </Button>
          <Button
            className="flex-1 quest-gradient text-white border-0 font-semibold h-11 rounded-xl shadow-sm hover:opacity-90 transition-all"
            onClick={startQuest}
            disabled={pending || started}
          >
            {started ? 'クエストを進行中' : 'クエスト開始'}
          </Button>
        </div>
      </div>
    </div>
  );
}
