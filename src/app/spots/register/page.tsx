'use client';

import {
  Camera,
  CheckCircle2,
  ChevronRight,
  Info,
  MapPin,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { id: 'nature', label: '自然・景色', emoji: '🌿' },
  { id: 'food', label: 'グルメ', emoji: '🍜' },
  { id: 'history', label: '歴史・文化', emoji: '🏮' },
  { id: 'art', label: 'アート', emoji: '🎨' },
  { id: 'nightscape', label: '夜景', emoji: '🌙' },
  { id: 'seasonal', label: '季節限定', emoji: '🌸' },
  { id: 'urban', label: '都市探検', emoji: '🏙️' },
];

const STEPS = ['基本情報', 'スポット詳細', 'ミッション設定', '確認・送信'];

type MissionItem = { id: string; title: string; description: string; imageRequired: boolean };

export default function RegisterSpotPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    description: '',
    category: '',
    area: '',
    address: '',
    bestTime: '',
    seasonalNote: '',
    tags: '',
  });

  const [missions, setMissions] = useState<MissionItem[]>([
    { id: '1', title: '', description: '', imageRequired: false },
  ]);

  const setField = (key: string, val: string) => setForm((prev) => ({ ...prev, [key]: val }));

  const addMission = () =>
    setMissions((prev) => [
      ...prev,
      { id: Date.now().toString(), title: '', description: '', imageRequired: false },
    ]);

  const removeMission = (id: string) => setMissions((prev) => prev.filter((m) => m.id !== id));

  const updateMission = (id: string, key: keyof MissionItem, val: string | boolean) =>
    setMissions((prev) => prev.map((m) => (m.id === id ? { ...m, [key]: val } : m)));

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-black text-foreground mb-3">スポットを登録しました！</h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            ありがとうございます！あなたの登録したスポットがレビューされ、クエストとして公開されると通知します。地域の冒険者たちが喜ぶこと間違いなし！
          </p>
          <div className="flex flex-col gap-3">
            <Button
              type="button"
              className="quest-gradient text-white border-0 font-semibold"
              onClick={() => router.push('/quests')}
            >
              クエストを見る
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSubmitted(false);
                setStep(0);
                setForm({
                  title: '',
                  shortDescription: '',
                  description: '',
                  category: '',
                  area: '',
                  address: '',
                  bestTime: '',
                  seasonalNote: '',
                  tags: '',
                });
              }}
            >
              もう一つ登録する
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-[hsl(var(--quest-navy))] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black mb-2">スポットを登録する</h1>
          <p className="text-white/70">あなただけが知る穴場を、みんなの冒険に加えよう</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-10 relative">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-border -z-0" />
          <div
            className="absolute top-4 left-0 h-0.5 bg-primary -z-0 transition-all duration-500"
            style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
          />
          {STEPS.map((label, i) => (
            <div key={i} className="flex flex-col items-center gap-2 relative z-10">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300',
                  i < step
                    ? 'bg-primary text-white'
                    : i === step
                      ? 'bg-primary text-white ring-4 ring-emerald-100'
                      : 'bg-background border-2 border-border text-muted-foreground'
                )}
              >
                {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span
                className={cn(
                  'text-xs font-medium hidden sm:block',
                  i === step ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Step 0: Basic Info */}
        {step === 0 && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <h2 className="font-bold text-lg text-foreground">基本情報</h2>

              <div className="space-y-2">
                <Label htmlFor="spot-title" className="font-medium">
                  スポット名 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="spot-title"
                  placeholder="例：夕焼けが美しい河川敷の展望デッキ"
                  value={form.title}
                  onChange={(e) => setField('title', e.target.value)}
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="spot-short-description" className="font-medium">
                  一言説明 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="spot-short-description"
                  placeholder="例：地元の人しか知らない、絶景の夕暮れスポット"
                  value={form.shortDescription}
                  onChange={(e) => setField('shortDescription', e.target.value)}
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="spot-description" className="font-medium">
                  詳細説明
                </Label>
                <Textarea
                  id="spot-description"
                  placeholder="このスポットの魅力、アクセス方法、注意事項などを詳しく書いてください..."
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                  className="rounded-xl min-h-28"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-medium">
                  カテゴリ <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {CATEGORIES.map(({ id, label, emoji }) => (
                    <button
                      type="button"
                      key={id}
                      onClick={() => setField('category', id)}
                      aria-pressed={form.category === id}
                      className={cn(
                        'flex flex-col items-center gap-1.5 p-3 rounded-xl border text-sm font-medium transition-all',
                        form.category === id
                          ? 'border-primary bg-emerald-50 text-primary'
                          : 'border-border bg-card text-muted-foreground hover:border-primary/40'
                      )}
                    >
                      <span className="text-xl">{emoji}</span>
                      <span className="text-xs text-center leading-tight">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Photo Upload */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-bold text-lg text-foreground mb-4">写真をアップロード</h2>
              <div className="border-2 border-dashed border-border rounded-xl p-10 text-center cursor-pointer hover:border-primary/50 hover:bg-emerald-50/30 transition-all">
                <Camera className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-medium text-foreground mb-1">写真をドラッグ＆ドロップ</p>
                <p className="text-sm text-muted-foreground mb-4">または</p>
                <Button type="button" variant="outline" size="sm" className="rounded-xl">
                  <Upload className="w-4 h-4 mr-2" />
                  ファイルを選択
                </Button>
                <p className="text-xs text-muted-foreground mt-3">PNG, JPG, WEBP（最大10MB）</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Location Details */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <h2 className="font-bold text-lg text-foreground">スポット詳細</h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="spot-area" className="font-medium">
                    エリア <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="spot-area"
                    placeholder="例：世田谷区"
                    value={form.area}
                    onChange={(e) => setField('area', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="spot-address" className="font-medium">
                    住所・目安
                  </Label>
                  <Input
                    id="spot-address"
                    placeholder="例：〇〇公園付近"
                    value={form.address}
                    onChange={(e) => setField('address', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="space-y-2">
                <p className="text-sm font-medium">位置をマップで確認（Supabase連携後実装予定）</p>
                <div className="relative bg-muted rounded-xl h-52 flex items-center justify-center overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d1d5db' fill-opacity='0.4'%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20z'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  />
                  <div className="relative text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm font-medium text-foreground">
                      地図連携（バックエンド接続後）
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      位置情報を正確に設定できます
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="spot-best-time" className="font-medium">
                  ベストタイム
                </Label>
                <Input
                  id="spot-best-time"
                  placeholder="例：日没30分前〜日没後15分"
                  value={form.bestTime}
                  onChange={(e) => setField('bestTime', e.target.value)}
                  className="rounded-xl"
                />
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  このスポットをいつ訪れると最もよいかを教えてください
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="spot-seasonal-note" className="font-medium">
                  季節の補足
                </Label>
                <Input
                  id="spot-seasonal-note"
                  placeholder="例：春（3月下旬〜4月上旬）は桜が見頃"
                  value={form.seasonalNote}
                  onChange={(e) => setField('seasonalNote', e.target.value)}
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="spot-tags" className="font-medium">
                  タグ
                </Label>
                <Input
                  id="spot-tags"
                  placeholder="例：夕焼け, 散歩, 写真, 無料（カンマ区切り）"
                  value={form.tags}
                  onChange={(e) => setField('tags', e.target.value)}
                  className="rounded-xl"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Missions */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-amber-800">
                  ミッションは、ユーザーがスポットを発見するための手がかりです。「どこで何をするか」を具体的に書くと、クエストがより楽しくなります。
                </p>
              </div>
            </div>

            {missions.map((mission, i) => (
              <div
                key={mission.id}
                className="bg-card border border-border rounded-2xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">ミッション {i + 1}</h3>
                  {missions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMission(mission.id)}
                      aria-label={`ミッション ${i + 1}を削除`}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`mission-title-${mission.id}`} className="font-medium text-sm">
                    タイトル
                  </Label>
                  <Input
                    id={`mission-title-${mission.id}`}
                    placeholder="例：スタート地点を見つけよう"
                    value={mission.title}
                    onChange={(e) => updateMission(mission.id, 'title', e.target.value)}
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor={`mission-description-${mission.id}`}
                    className="font-medium text-sm"
                  >
                    説明
                  </Label>
                  <Textarea
                    id={`mission-description-${mission.id}`}
                    placeholder="ユーザーへの具体的な指示を書いてください..."
                    value={mission.description}
                    onChange={(e) => updateMission(mission.id, 'description', e.target.value)}
                    className="rounded-xl min-h-20"
                  />
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mission.imageRequired}
                    onChange={(e) => updateMission(mission.id, 'imageRequired', e.target.checked)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'w-5 h-5 rounded border-2 flex items-center justify-center transition-colors',
                      mission.imageRequired ? 'bg-primary border-primary' : 'border-border'
                    )}
                  >
                    {mission.imageRequired && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </span>
                  <span className="text-sm text-foreground">写真撮影を必須にする</span>
                </label>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              className="w-full rounded-xl border-dashed h-12 text-muted-foreground hover:text-primary hover:border-primary"
              onClick={addMission}
            >
              <Plus className="w-4 h-4 mr-2" />
              ミッションを追加
            </Button>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
              <h2 className="font-bold text-lg">登録内容の確認</h2>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2 pb-3 border-b border-border">
                  <span className="text-muted-foreground w-24 flex-shrink-0">スポット名</span>
                  <span className="text-foreground font-medium">{form.title || '（未入力）'}</span>
                </div>
                <div className="flex items-start gap-2 pb-3 border-b border-border">
                  <span className="text-muted-foreground w-24 flex-shrink-0">カテゴリ</span>
                  <span className="text-foreground font-medium">
                    {CATEGORIES.find((c) => c.id === form.category)?.label || '（未選択）'}
                  </span>
                </div>
                <div className="flex items-start gap-2 pb-3 border-b border-border">
                  <span className="text-muted-foreground w-24 flex-shrink-0">エリア</span>
                  <span className="text-foreground font-medium">{form.area || '（未入力）'}</span>
                </div>
                <div className="flex items-start gap-2 pb-3 border-b border-border">
                  <span className="text-muted-foreground w-24 flex-shrink-0">ミッション数</span>
                  <span className="text-foreground font-medium">{missions.length}つ</span>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-800">
                登録後、スタッフによるレビューが行われます。承認されるとクエストとして公開されます（通常1〜3日）。
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-xl"
          >
            戻る
          </Button>
          <div className="flex gap-1">
            {STEPS.map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  i === step ? 'bg-primary w-5' : i < step ? 'bg-primary' : 'bg-border'
                )}
              />
            ))}
          </div>
          {step < STEPS.length - 1 ? (
            <Button
              type="button"
              className="quest-gradient text-white border-0 rounded-xl"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            >
              次へ <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              type="button"
              className="amber-gradient text-white border-0 rounded-xl"
              onClick={handleSubmit}
            >
              登録する
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
