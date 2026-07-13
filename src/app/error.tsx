'use client';

import { AlertTriangle } from 'lucide-react';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60dvh] flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <AlertTriangle className="w-10 h-10 text-destructive mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">読み込みに失敗しました</h2>
        <p className="text-sm text-muted-foreground mb-6">
          一時的な問題が発生しました。時間を置いてもう一度お試しください。
        </p>
        <button
          type="button"
          onClick={reset}
          className="h-10 px-5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm"
        >
          再試行
        </button>
      </div>
    </div>
  );
}
