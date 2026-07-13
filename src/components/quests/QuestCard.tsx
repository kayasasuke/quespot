import { ChevronRight, Clock, Flame, Navigation, Star, Users, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from '@/lib/mock-data';
import type { Quest } from '@/lib/types';
import { cn } from '@/lib/utils';

interface QuestCardProps {
  quest: Quest;
  variant?: 'default' | 'featured' | 'compact';
}

const difficultyConfig = {
  easy: { label: DIFFICULTY_LABELS.easy, className: 'bg-emerald-100 text-emerald-700' },
  medium: { label: DIFFICULTY_LABELS.medium, className: 'bg-amber-100 text-amber-700' },
  hard: { label: DIFFICULTY_LABELS.hard, className: 'bg-red-100 text-red-700' },
};

const categoryIcons: Record<string, string> = {
  nature: '🌿',
  food: '🍜',
  history: '🏮',
  art: '🎨',
  nightscape: '🌙',
  seasonal: '🌸',
  urban: '🏙️',
};

export default function QuestCard({ quest, variant = 'default' }: QuestCardProps) {
  const diff = difficultyConfig[quest.difficulty];

  if (variant === 'compact') {
    return (
      <Link
        href={`/quests/${quest.id}`}
        className="group flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300"
      >
        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={quest.thumbnailUrl}
            alt={quest.title}
            fill
            sizes="64px"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <span className="absolute bottom-1 left-1 text-base">
            {categoryIcons[quest.category]}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn('badge-pill text-xs', diff.className)}>{diff.label}</span>
            {quest.isNew && (
              <span className="badge-pill bg-[hsl(var(--accent))] text-white">NEW</span>
            )}
          </div>
          <h3 className="font-semibold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {quest.title}
          </h3>
          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {quest.rating}
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-primary" />
              {quest.points}pt
            </span>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link
        href={`/quests/${quest.id}`}
        className="group relative block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 card-hover"
      >
        <div className="relative h-80">
          <Image
            src={quest.coverImageUrl}
            alt={quest.title}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className={cn('badge-pill text-xs shadow-sm', diff.className)}>{diff.label}</span>
            {quest.isFeatured && (
              <span className="badge-pill bg-[hsl(var(--accent))] text-white shadow-sm">
                <Flame className="w-3 h-3" /> 人気
              </span>
            )}
          </div>

          {/* Bottom content */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{categoryIcons[quest.category]}</span>
              <span className="text-white/80 text-xs">{CATEGORY_LABELS[quest.category]}</span>
            </div>
            <h3 className="text-white font-bold text-xl leading-tight mb-2">{quest.title}</h3>
            <p className="text-white/70 text-sm line-clamp-2 mb-4">{quest.shortDescription}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-white/80 text-xs">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {quest.estimatedTime}
                </span>
                <span className="flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5" />
                  {quest.distance}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {quest.completions.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-1 bg-[hsl(var(--accent))] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                <Zap className="w-3 h-3" />
                {quest.points}pt
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/quests/${quest.id}`}
      className="group block rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300 card-hover"
    >
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <Image
          src={quest.thumbnailUrl}
          alt={quest.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-400"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={cn('badge-pill text-xs shadow-sm', diff.className)}>{diff.label}</span>
          {quest.isNew && (
            <span className="badge-pill bg-[hsl(var(--accent))] text-white shadow-sm">NEW</span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-[hsl(var(--accent))] text-white text-xs font-bold px-2.5 py-1 rounded-full">
          <Zap className="w-3 h-3" />
          {quest.points}pt
        </div>

        <div className="absolute bottom-3 left-3 text-xl">{categoryIcons[quest.category]}</div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground font-medium">
            {CATEGORY_LABELS[quest.category]}
          </span>
          <div className="flex items-center gap-1 text-xs">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-foreground">{quest.rating}</span>
            <span className="text-muted-foreground">({quest.reviewCount})</span>
          </div>
        </div>

        <h3 className="font-bold text-foreground leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {quest.title}
        </h3>
        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-3">
          {quest.shortDescription}
        </p>

        <div className="flex items-center gap-3 text-xs text-muted-foreground pt-3 border-t border-border">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {quest.estimatedTime}
          </span>
          <span className="flex items-center gap-1">
            <Navigation className="w-3.5 h-3.5" />
            {quest.distance}
          </span>
          <span className="flex items-center gap-1 ml-auto">
            <Users className="w-3.5 h-3.5" />
            {quest.completions.toLocaleString()}人達成
          </span>
        </div>
      </div>
    </Link>
  );
}
