'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { authClient } from '@/modules/identity/infrastructure/auth-client';

export default function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function signOut() {
    setPending(true);
    const result = await authClient.signOut();
    if (!result.error) router.replace('/');
    setPending(false);
  }

  return (
    <Button
      className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
      type="button"
      variant="outline"
      size="sm"
      onClick={signOut}
      disabled={pending}
    >
      <LogOut className="mr-1.5 h-3.5 w-3.5" />
      {pending ? 'ログアウト中…' : 'ログアウト'}
    </Button>
  );
}
