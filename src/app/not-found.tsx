import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60dvh] flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="text-5xl mb-4">🧭</div>
        <h1 className="text-2xl font-black mb-2">ページが見つかりません</h1>
        <p className="text-sm text-muted-foreground mb-6">
          お探しのクエストは移動または削除された可能性があります。
        </p>
        <Link
          href="/quests"
          className="inline-flex h-10 items-center px-5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm"
        >
          クエストを探す
        </Link>
      </div>
    </div>
  );
}
