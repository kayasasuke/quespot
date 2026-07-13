import { Search, SlidersHorizontal, X } from 'lucide-react';
import Link from 'next/link';
import QuestCard from '@/components/quests/QuestCard';
import type { DifficultyLevel, QuestCategory } from '@/lib/types';
import { cn } from '@/lib/utils';
import { searchQuests } from '@/modules/quests/server';

export const dynamic = 'force-dynamic';

const SORT_OPTIONS = [
  { value: 'popular', label: '人気順' },
  { value: 'new', label: '新着順' },
  { value: 'rating', label: '評価順' },
  { value: 'points', label: 'ポイント順' },
] as const;

const CATEGORIES = [
  { id: 'all', label: 'すべて', emoji: '✨' },
  { id: 'nature', label: '自然・景色', emoji: '🌿' },
  { id: 'food', label: 'グルメ', emoji: '🍜' },
  { id: 'history', label: '歴史・文化', emoji: '🏮' },
  { id: 'art', label: 'アート', emoji: '🎨' },
  { id: 'nightscape', label: '夜景', emoji: '🌙' },
  { id: 'seasonal', label: '季節限定', emoji: '🌸' },
  { id: 'urban', label: '都市探検', emoji: '🏙️' },
] as const;

const DIFFICULTIES = [
  { id: 'all', label: 'すべて' },
  { id: 'easy', label: 'かんたん' },
  { id: 'medium', label: 'ふつう' },
  { id: 'hard', label: 'むずかしい' },
] as const;

type SearchParams = Promise<{
  q?: string;
  category?: string;
  difficulty?: string;
  sort?: string;
}>;

function isCategory(value: string | undefined): value is QuestCategory {
  return CATEGORIES.some((item) => item.id === value) && value !== 'all';
}

function isDifficulty(value: string | undefined): value is DifficultyLevel {
  return DIFFICULTIES.some((item) => item.id === value) && value !== 'all';
}

function buildHref(
  current: { q: string; category: string; difficulty: string; sort: string },
  next: Partial<{ q: string; category: string; difficulty: string; sort: string }>
) {
  const values = { ...current, ...next };
  const params = new URLSearchParams();

  if (values.q) params.set('q', values.q);
  if (values.category !== 'all') params.set('category', values.category);
  if (values.difficulty !== 'all') params.set('difficulty', values.difficulty);
  if (values.sort !== 'popular') params.set('sort', values.sort);

  const query = params.toString();
  return query ? `/quests?${query}` : '/quests';
}

export default async function QuestsPage({ searchParams }: { searchParams: SearchParams }) {
  const query = await searchParams;
  const search = query.q?.trim() ?? '';
  const category = isCategory(query.category) ? query.category : 'all';
  const difficulty = isDifficulty(query.difficulty) ? query.difficulty : 'all';
  const sortBy = SORT_OPTIONS.some((item) => item.value === query.sort)
    ? (query.sort as (typeof SORT_OPTIONS)[number]['value'])
    : 'popular';

  const current = { q: search, category, difficulty, sort: sortBy };
  const quests = await searchQuests.execute({
    search,
    category: category === 'all' ? undefined : category,
    difficulty: difficulty === 'all' ? undefined : difficulty,
    sort: sortBy,
  });

  const hasActiveFilters = category !== 'all' || difficulty !== 'all' || search !== '';

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-8 pb-8">
        <form action="/quests" className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              name="q"
              defaultValue={search}
              placeholder="クエスト名、タグで検索..."
              className="flex h-11 w-full rounded-xl border border-input bg-card pl-10 pr-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            {search && (
              <Link
                href={buildHref(current, { q: '' })}
                aria-label="検索キーワードをクリア"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </Link>
            )}
          </div>
          {category !== 'all' && <input type="hidden" name="category" value={category} />}
          {difficulty !== 'all' && <input type="hidden" name="difficulty" value={difficulty} />}
          {sortBy !== 'popular' && <input type="hidden" name="sort" value={sortBy} />}
          <button
            type="submit"
            className="h-11 px-4 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">検索</span>
          </button>
        </form>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
          {CATEGORIES.map(({ id, label, emoji }) => (
            <Link
              key={id}
              href={buildHref(current, { category: id })}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0',
                category === id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              <span>{emoji}</span>
              {label}
            </Link>
          ))}
        </div>

        <details className="group bg-card border border-border rounded-2xl mb-6">
          <summary className="flex items-center gap-2 p-4 cursor-pointer text-sm font-semibold list-none">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
            難易度で絞り込む
            {difficulty !== 'all' && (
              <span className="ml-auto text-xs text-primary">
                {DIFFICULTIES.find((item) => item.id === difficulty)?.label}
              </span>
            )}
          </summary>
          <div className="flex flex-wrap gap-2 px-4 pb-4">
            {DIFFICULTIES.map(({ id, label }) => (
              <Link
                key={id}
                href={buildHref(current, { difficulty: id })}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                  difficulty === id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {label}
              </Link>
            ))}
          </div>
        </details>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{quests.length}</span> 件のクエスト
            {hasActiveFilters && (
              <Link
                href="/quests"
                className="ml-3 text-primary hover:underline text-xs font-medium"
              >
                条件をリセット
              </Link>
            )}
          </p>
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {SORT_OPTIONS.map(({ value, label }) => (
              <Link
                key={value}
                href={buildHref(current, { sort: value })}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all',
                  sortBy === value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {quests.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-lg font-semibold text-foreground mb-2">クエストが見つかりません</h2>
            <p className="text-muted-foreground text-sm">検索条件を変えてお試しください</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {quests.map((quest) => (
              <QuestCard key={quest.id} quest={quest} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
