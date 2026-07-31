'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { Spot } from '@/lib/types';
import { createQuestAction } from '@/modules/quests/create-server-action';

type MissionDraft = {
  title: string;
  description: string;
  imageRequired: boolean;
};

const emptyMission = (): MissionDraft => ({ title: '', description: '', imageRequired: false });

export default function CreateQuestForm({ spots }: { spots: Spot[] }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [missions, setMissions] = useState<MissionDraft[]>([emptyMission()]);
  async function submit(formData: FormData) {
    setPending(true);
    setError(null);
    const result = await createQuestAction({
      title: String(formData.get('title') ?? ''),
      shortDescription: String(formData.get('shortDescription') ?? ''),
      description: String(formData.get('description') ?? ''),
      difficulty: String(formData.get('difficulty') ?? 'easy') as 'easy',
      category: String(formData.get('category') ?? 'nature') as 'nature',
      estimatedTime: String(formData.get('estimatedTime') ?? ''),
      distance: String(formData.get('distance') ?? ''),
      tags: String(formData.get('tags') ?? ''),
      spotIds: selected,
      missions,
    });
    setPending(false);
    if (result.ok) router.push(`/quests/${result.id}`);
    else
      setError(
        result.code === 'AUTHENTICATION_REQUIRED'
          ? 'ログインが必要です。'
          : '入力内容を確認してください。'
      );
  }
  return (
    <form action={submit} className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <div>
        <p className="text-sm font-semibold text-primary">QUEST CREATOR</p>
        <h1 className="text-3xl font-black">クエストを作成</h1>
      </div>
      <section className="space-y-4 rounded-2xl border bg-card p-5">
        <Input name="title" label="クエスト名" required />
        <Input name="shortDescription" label="一言説明" required />
        <Textarea name="description" label="詳細説明" required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select name="difficulty" label="難易度" options={['easy', 'medium', 'hard']} />
          <Select
            name="category"
            label="カテゴリ"
            options={['nature', 'food', 'history', 'art', 'nightscape', 'seasonal', 'urban']}
          />
          <Input name="estimatedTime" label="目安時間" required />
          <Input name="distance" label="距離" required />
        </div>
        <Input name="tags" label="タグ（カンマ区切り）" />
      </section>
      <section className="rounded-2xl border bg-card p-5">
        <h2 className="mb-3 font-bold">スポットを選択</h2>
        <div className="space-y-2">
          {spots.map((spot) => (
            <label key={spot.id} className="flex gap-3 rounded-xl border p-3">
              <input
                type="checkbox"
                checked={selected.includes(spot.id)}
                onChange={() =>
                  setSelected((ids) =>
                    ids.includes(spot.id) ? ids.filter((id) => id !== spot.id) : [...ids, spot.id]
                  )
                }
              />
              <span>
                <b>{spot.title}</b>
                <small className="ml-2 text-muted-foreground">{spot.location.area}</small>
              </span>
            </label>
          ))}
        </div>
      </section>
      <section className="space-y-4 rounded-2xl border bg-card p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-bold">ミッション</h2>
            <p className="text-sm text-muted-foreground">スポットを巡る順番に追加してください。</p>
          </div>
          <button
            className="rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-muted"
            onClick={() => setMissions((current) => [...current, emptyMission()])}
            type="button"
          >
            ミッションを追加
          </button>
        </div>
        {missions.map((mission, index) => (
          <fieldset
            aria-label={`ミッション ${index + 1}`}
            className="space-y-4 rounded-xl border p-4"
            key={index}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold">ミッション {index + 1}</p>
              {missions.length > 1 && (
                <button
                  className="text-sm font-semibold text-destructive hover:underline"
                  onClick={() =>
                    setMissions((current) => current.filter((_, itemIndex) => itemIndex !== index))
                  }
                  type="button"
                >
                  削除
                </button>
              )}
            </div>
            <Input
              label="タイトル"
              onChange={(event) =>
                setMissions((current) =>
                  current.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, title: event.target.value } : item
                  )
                )
              }
              required
              value={mission.title}
            />
            <Textarea
              label="説明"
              onChange={(event) =>
                setMissions((current) =>
                  current.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, description: event.target.value } : item
                  )
                )
              }
              required
              value={mission.description}
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                checked={mission.imageRequired}
                onChange={(event) =>
                  setMissions((current) =>
                    current.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, imageRequired: event.target.checked } : item
                    )
                  )
                }
                type="checkbox"
              />
              写真撮影を必須にする
            </label>
          </fieldset>
        ))}
      </section>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button
        className="w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-50"
        disabled={pending}
      >
        {pending ? '作成中…' : 'クエストを公開する'}
      </button>
    </form>
  );
}
function Input({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block space-y-1 text-sm font-medium">
      {label}
      <input
        {...props}
        className="block h-11 w-full rounded-xl border bg-background px-3 font-normal"
      />
    </label>
  );
}
function Textarea({
  label,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block space-y-1 text-sm font-medium">
      {label}
      <textarea
        {...props}
        className="block min-h-24 w-full rounded-xl border bg-background p-3 font-normal"
      />
    </label>
  );
}
function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block space-y-1 text-sm font-medium">
      {label}
      <select
        name={name}
        className="block h-11 w-full rounded-xl border bg-background px-3 font-normal"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
