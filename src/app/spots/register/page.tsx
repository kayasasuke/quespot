'use client';

import { CheckCircle2, ChevronRight, Info, LocateFixed, Upload } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import SpotLocationPicker from '@/components/spots/SpotLocationPicker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { authClient } from '@/modules/identity/infrastructure/auth-client';
import type { SpotCategory } from '@/modules/submissions/domain/spot-submission';
import {
  createSpotSubmissionAction,
  uploadSpotImageAction,
} from '@/modules/submissions/server-actions';

const CATEGORIES = [
  { id: 'nature', label: '自然・景色', emoji: '🌿' },
  { id: 'food', label: 'グルメ', emoji: '🍜' },
  { id: 'history', label: '歴史・文化', emoji: '🏮' },
  { id: 'art', label: 'アート', emoji: '🎨' },
  { id: 'nightscape', label: '夜景', emoji: '🌙' },
  { id: 'seasonal', label: '季節限定', emoji: '🌸' },
  { id: 'urban', label: '都市探検', emoji: '🏙️' },
] as const;

const STEPS = ['基本情報', 'スポット詳細', '確認・送信'];

const emptyForm = {
  title: '',
  shortDescription: '',
  description: '',
  category: '',
  area: '',
  address: '',
  latitude: '',
  longitude: '',
  bestTime: '',
  seasonalNote: '',
  tags: '',
};

type LocationSearchResult = {
  label: string;
  latitude: number;
  longitude: number;
};

export default function RegisterSpotPage() {
  const router = useRouter();
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [requiresSignIn, setRequiresSignIn] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);
  const [locationQuery, setLocationQuery] = useState('');
  const [locationResults, setLocationResults] = useState<LocationSearchResult[]>([]);
  const [form, setForm] = useState(emptyForm);

  if (isSessionPending) {
    return <div className="min-h-screen" aria-busy="true" />;
  }

  if (!session?.user) {
    return (
      <div className="min-h-screen px-4 py-20">
        <section className="mx-auto max-w-md rounded-2xl border bg-card p-6 text-center shadow-sm">
          <h1 className="text-2xl font-black">スポットを登録するにはログインが必要です</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            ログインまたは新規登録すると、写真付きのスポットを投稿できます。
          </p>
          <Button className="mt-6 w-full" asChild>
            <Link href="/sign-in?callbackUrl=/spots/register">ログイン・新規登録へ進む</Link>
          </Button>
          <Button className="mt-3 w-full" variant="outline" asChild>
            <Link href="/spots">スポット一覧へ戻る</Link>
          </Button>
        </section>
      </div>
    );
  }

  const setField = (key: keyof typeof emptyForm, value: string) =>
    setForm((previous) => ({ ...previous, [key]: value }));
  const parsedLatitude = Number(form.latitude);
  const parsedLongitude = Number(form.longitude);
  const selectedLatitude = Number.isFinite(parsedLatitude) ? parsedLatitude : null;
  const selectedLongitude = Number.isFinite(parsedLongitude) ? parsedLongitude : null;

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setFormError('このブラウザは位置情報に対応していません。');
      return;
    }
    setIsLocating(true);
    const setLocation = ({ coords }: GeolocationPosition) => {
      setField('latitude', coords.latitude.toFixed(6));
      setField('longitude', coords.longitude.toFixed(6));
      setIsLocating(false);
    };
    const showLocationError = (error: GeolocationPositionError) => {
      const message = {
        [error.PERMISSION_DENIED]:
          '位置情報の利用が許可されていません。ブラウザの許可設定を確認してください。',
        [error.POSITION_UNAVAILABLE]:
          '現在地を取得できませんでした。通信状況を確認するか、地図をクリックして指定してください。',
        [error.TIMEOUT]: '現在地の取得が時間切れになりました。地図をクリックして指定してください。',
      }[error.code];
      setFormError(message ?? '現在地を取得できませんでした。地図をクリックして指定してください。');
      setIsLocating(false);
    };
    const requestPosition = (options: PositionOptions, retryWithLowAccuracy: boolean) => {
      navigator.geolocation.getCurrentPosition(
        setLocation,
        (error) => {
          if (retryWithLowAccuracy && error.code !== error.PERMISSION_DENIED) {
            requestPosition(
              { enableHighAccuracy: false, maximumAge: 300_000, timeout: 15_000 },
              false
            );
            return;
          }
          showLocationError(error);
        },
        options
      );
    };
    requestPosition({ enableHighAccuracy: true, maximumAge: 0, timeout: 10_000 }, true);
  };

  const searchLocation = async () => {
    const query = locationQuery.trim();
    if (query.length < 2) {
      setFormError('検索語を2文字以上入力してください。');
      return;
    }

    setFormError(null);
    setIsSearchingLocation(true);
    setLocationResults([]);
    try {
      const response = await fetch(`/api/geocoding/search?q=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('SEARCH_FAILED');
      const data = (await response.json()) as { results: LocationSearchResult[] };
      setLocationResults(data.results);
      if (data.results.length === 0)
        setFormError('該当する場所が見つかりませんでした。検索語を変えてください。');
    } catch {
      setFormError('場所の検索に失敗しました。時間をおいて再度お試しください。');
    } finally {
      setIsSearchingLocation(false);
    }
  };

  const selectLocation = (result: LocationSearchResult) => {
    setForm((previous) => ({
      ...previous,
      address: result.label,
      latitude: result.latitude.toFixed(6),
      longitude: result.longitude.toFixed(6),
    }));
    setLocationQuery(result.label);
    setLocationResults([]);
  };

  const handleSubmit = async () => {
    setFormError(null);
    setRequiresSignIn(false);
    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);
    if (
      !form.title.trim() ||
      !form.shortDescription.trim() ||
      !form.category ||
      !form.area.trim() ||
      !form.address.trim() ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      setFormError('必須項目と緯度・経度を入力してください。');
      return;
    }

    if (!imageFile) {
      setFormError('スポットの写真を1枚選択してください。');
      return;
    }
    setIsSubmitting(true);
    const imageFormData = new FormData();
    imageFormData.set('file', imageFile);
    const upload = await uploadSpotImageAction(imageFormData);
    if (!upload.ok) {
      setIsSubmitting(false);
      if (upload.code === 'AUTHENTICATION_REQUIRED') {
        setRequiresSignIn(true);
        setFormError('スポットを登録するにはログインが必要です。');
        return;
      }
      setFormError(
        upload.code === 'INVALID_FILE'
          ? 'PNG、JPG、WEBP形式で10MB以下の画像を選択してください。'
          : '画像のアップロードに失敗しました。'
      );
      return;
    }
    const result = await createSpotSubmissionAction({
      ...form,
      category: form.category as SpotCategory,
      latitude,
      longitude,
      imageUrl: upload.url,
    });
    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      return;
    }
    if (result.code === 'AUTHENTICATION_REQUIRED') {
      setRequiresSignIn(true);
      setFormError('スポットを登録するにはログインが必要です。');
      return;
    }
    setFormError(
      result.code === 'VALIDATION_ERROR'
        ? '入力内容を確認してください。'
        : '登録に失敗しました。時間をおいて再度お試しください。'
    );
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
            登録したスポットを公開しました。写真の追加は、次のアップロード対応後に行えます。
          </p>
          <div className="flex flex-col gap-3">
            <Button
              className="quest-gradient text-white border-0 font-semibold"
              onClick={() => router.push('/quests')}
            >
              クエストを見る
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSubmitted(false);
                setStep(0);
                setForm(emptyForm);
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
      <div className="bg-[hsl(var(--quest-navy))] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black mb-2">スポットを登録する</h1>
          <p className="text-white/70">あなただけが知る穴場を、みんなの冒険に加えよう</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-10 relative">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-border -z-0" />
          <div
            className="absolute top-4 left-0 h-0.5 bg-primary -z-0 transition-all duration-500"
            style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
          />
          {STEPS.map((label, index) => (
            <div key={label} className="flex flex-col items-center gap-2 relative z-10">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300',
                  index < step
                    ? 'bg-primary text-white'
                    : index === step
                      ? 'bg-primary text-white ring-4 ring-emerald-100'
                      : 'bg-background border-2 border-border text-muted-foreground'
                )}
              >
                {index < step ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
              </div>
              <span
                className={cn(
                  'text-xs font-medium hidden sm:block',
                  index === step ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <h2 className="font-bold text-lg text-foreground">基本情報</h2>
              <Field label="スポット名" required>
                <Input
                  placeholder="例：夕焼けが美しい河川敷の展望デッキ"
                  value={form.title}
                  onChange={(event) => setField('title', event.target.value)}
                  className="rounded-xl"
                />
              </Field>
              <Field label="一言説明" required>
                <Input
                  placeholder="例：地元の人しか知らない、絶景の夕暮れスポット"
                  value={form.shortDescription}
                  onChange={(event) => setField('shortDescription', event.target.value)}
                  className="rounded-xl"
                />
              </Field>
              <Field label="詳細説明">
                <Textarea
                  placeholder="このスポットの魅力、アクセス方法、注意事項などを詳しく書いてください..."
                  value={form.description}
                  onChange={(event) => setField('description', event.target.value)}
                  className="rounded-xl min-h-28"
                />
              </Field>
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
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-bold text-lg text-foreground mb-2">写真</h2>
              <label className="block rounded-xl border-2 border-dashed border-border p-5 text-center cursor-pointer hover:border-primary/50">
                <Upload className="mx-auto mb-2 size-6 text-primary" />
                <span className="block text-sm font-medium">
                  {imageFile ? imageFile.name : '写真を選択'}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  PNG、JPG、WEBP（最大10MB）
                </span>
                <input
                  className="sr-only"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <h2 className="font-bold text-lg text-foreground">スポット詳細</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="エリア" required>
                  <Input
                    placeholder="例：世田谷区"
                    value={form.area}
                    onChange={(event) => setField('area', event.target.value)}
                    className="rounded-xl"
                  />
                </Field>
                <Field label="住所・目安" required>
                  <Input
                    placeholder="例：〇〇公園付近"
                    value={form.address}
                    onChange={(event) => setField('address', event.target.value)}
                    className="rounded-xl"
                  />
                </Field>
                <Field label="緯度" required>
                  <Input
                    inputMode="decimal"
                    placeholder="例：35.681236"
                    value={form.latitude}
                    onChange={(event) => setField('latitude', event.target.value)}
                    className="rounded-xl"
                  />
                </Field>
                <Field label="経度" required>
                  <Input
                    inputMode="decimal"
                    placeholder="例：139.767125"
                    value={form.longitude}
                    onChange={(event) => setField('longitude', event.target.value)}
                    className="rounded-xl"
                  />
                </Field>
              </div>
              <button
                type="button"
                onClick={useCurrentLocation}
                disabled={isLocating}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-50"
              >
                <LocateFixed className="size-4" />
                {isLocating ? '位置情報を取得中…' : '現在地から座標を入力'}
              </button>
              <div className="space-y-2 rounded-xl border bg-muted/30 p-4">
                <Label htmlFor="location-search">場所を簡易検索</Label>
                <div className="flex gap-2">
                  <Input
                    id="location-search"
                    onChange={(event) => setLocationQuery(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault();
                        void searchLocation();
                      }
                    }}
                    placeholder="例：東京駅、上野公園"
                    value={locationQuery}
                  />
                  <Button
                    disabled={isSearchingLocation}
                    onClick={() => void searchLocation()}
                    type="button"
                    variant="outline"
                  >
                    {isSearchingLocation ? '検索中…' : '検索'}
                  </Button>
                </div>
                {locationResults.length > 0 && (
                  <ul className="divide-y rounded-lg border bg-card">
                    {locationResults.map((result) => (
                      <li key={`${result.latitude}-${result.longitude}`}>
                        <button
                          className="w-full px-3 py-2 text-left text-sm hover:bg-muted"
                          onClick={() => selectLocation(result)}
                          type="button"
                        >
                          {result.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-xs text-muted-foreground">
                  検索は明示的に実行した場合のみ行われます。候補を選ぶと住所と地図位置に反映されます。
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">地図から位置を指定</p>
                <SpotLocationPicker
                  latitude={selectedLatitude}
                  longitude={selectedLongitude}
                  onLocationChange={({ latitude: nextLatitude, longitude: nextLongitude }) =>
                    setForm((previous) => ({
                      ...previous,
                      latitude: nextLatitude.toFixed(6),
                      longitude: nextLongitude.toFixed(6),
                    }))
                  }
                />
                {form.latitude && form.longitude && (
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${form.latitude}&mlon=${form.longitude}#map=17/${form.latitude}/${form.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-right text-xs font-medium text-primary hover:underline"
                  >
                    OpenStreetMapで開く
                  </a>
                )}
              </div>
              <Field label="ベストタイム">
                <Input
                  placeholder="例：日没30分前〜日没後15分"
                  value={form.bestTime}
                  onChange={(event) => setField('bestTime', event.target.value)}
                  className="rounded-xl"
                />
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  このスポットをいつ訪れると最もよいかを教えてください
                </p>
              </Field>
              <Field label="季節の補足">
                <Input
                  placeholder="例：春（3月下旬〜4月上旬）は桜が見頃"
                  value={form.seasonalNote}
                  onChange={(event) => setField('seasonalNote', event.target.value)}
                  className="rounded-xl"
                />
              </Field>
              <Field label="タグ">
                <Input
                  placeholder="例：夕焼け, 散歩, 写真, 無料（カンマ区切り）"
                  value={form.tags}
                  onChange={(event) => setField('tags', event.target.value)}
                  className="rounded-xl"
                />
              </Field>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            <h2 className="font-bold text-lg">登録内容の確認</h2>
            <dl className="space-y-3 text-sm">
              <Summary label="スポット名" value={form.title} />
              <Summary
                label="カテゴリ"
                value={CATEGORIES.find((category) => category.id === form.category)?.label ?? ''}
              />
              <Summary label="エリア" value={form.area} />
              <Summary
                label="位置情報"
                value={form.latitude && form.longitude ? `${form.latitude}, ${form.longitude}` : ''}
              />
            </dl>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-800">
              登録後すぐにスポットとして公開します。クエストとミッションの作成は、専用の作成フローで対応します。
            </div>
          </div>
        )}

        {formError && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3">
            <p className="text-sm text-destructive">{formError}</p>
            {requiresSignIn && (
              <Button
                onClick={() => router.push('/sign-in?callbackUrl=/spots/register')}
                size="sm"
                type="button"
              >
                ログインへ進む
              </Button>
            )}
          </div>
        )}
        <div className="flex items-center justify-between mt-8">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setStep((current) => Math.max(0, current - 1))}
            disabled={step === 0}
            className="rounded-xl"
          >
            戻る
          </Button>
          <div className="flex gap-1">
            {STEPS.map((label, index) => (
              <div
                key={label}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  index === step ? 'bg-primary w-5' : index < step ? 'bg-primary' : 'bg-border'
                )}
              />
            ))}
          </div>
          {step < STEPS.length - 1 ? (
            <Button
              type="button"
              className="quest-gradient text-white border-0 rounded-xl"
              onClick={() => setStep((current) => Math.min(STEPS.length - 1, current + 1))}
            >
              次へ <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              type="button"
              className="amber-gradient text-white border-0 rounded-xl"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? '登録中…' : '登録する'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  children,
  label,
  required = false,
}: {
  children: React.ReactNode;
  label: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label className="font-medium">
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-2 pb-3 border-b border-border">
      <dt className="text-muted-foreground w-24 flex-shrink-0">{label}</dt>
      <dd className="text-foreground font-medium">{value || '（未入力）'}</dd>
    </div>
  );
}
