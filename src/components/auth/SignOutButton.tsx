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
    <Button type="button" variant="outline" size="sm" onClick={signOut} disabled={pending}>
      <LogOut className="mr-1.5 size-3.5" />
      {pending ? 'ログアウト中…' : 'ログアウト'}
    </Button>
  );
}
