'use client';

import { Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { authClient } from '@/modules/identity/infrastructure/auth-client';

type Mode = 'sign-in' | 'sign-up';

interface SignInFormProps {
  googleEnabled: boolean;
}

export default function SignInForm({ googleEnabled }: SignInFormProps) {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>('sign-in');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestedCallbackURL = searchParams.get('callbackUrl');
  const callbackURL = requestedCallbackURL?.startsWith('/') ? requestedCallbackURL : '/';

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError(null);

    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');
    const name = String(formData.get('name') ?? '');

    const result =
      mode === 'sign-in'
        ? await authClient.signIn.email({ email, password, callbackURL })
        : await authClient.signUp.email({ email, password, name, callbackURL });

    if (result.error) {
      setError(result.error.message ?? '認証に失敗しました');
      setPending(false);
      return;
    }

    window.location.assign(callbackURL);
  }

  async function signInWithGoogle() {
    setPending(true);
    setError(null);
    const result = await authClient.signIn.social({
      provider: 'google',
      callbackURL,
    });
    if (result.error) {
      setError(result.error.message ?? 'Googleログインを開始できませんでした');
      setPending(false);
    }
  }

  return (
    <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
      {googleEnabled && (
        <>
          <button
            type="button"
            onClick={signInWithGoogle}
            disabled={pending}
            className="w-full h-11 rounded-xl border border-border bg-background font-semibold text-sm hover:bg-muted transition-colors disabled:opacity-50"
          >
            Googleで続ける
          </button>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">または</span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </>
      )}

      <form action={handleSubmit} className="space-y-4">
        {mode === 'sign-up' && (
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">表示名</span>
            <input
              name="name"
              required
              autoComplete="name"
              className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm"
            />
          </label>
        )}
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">メールアドレス</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">パスワード</span>
          <input
            type="password"
            name="password"
            required
            minLength={8}
            autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
            className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm"
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full h-11 rounded-xl quest-gradient text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {pending && <Loader2 className="w-4 h-4 animate-spin" />}
          {mode === 'sign-in' ? 'ログイン' : 'アカウントを作成'}
        </button>
      </form>

      <button
        type="button"
        disabled={pending}
        onClick={() => {
          setMode((current) => (current === 'sign-in' ? 'sign-up' : 'sign-in'));
          setError(null);
        }}
        className="w-full mt-4 text-xs text-primary font-semibold"
      >
        {mode === 'sign-in' ? 'はじめての方はこちら' : 'すでにアカウントをお持ちの方はこちら'}
      </button>
    </div>
  );
}
