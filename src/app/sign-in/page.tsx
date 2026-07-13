import { Compass } from 'lucide-react';
import SignInForm from '@/components/auth/SignInForm';

export default function SignInPage() {
  return (
    <div className="min-h-[calc(100dvh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl quest-gradient flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Compass className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-black text-foreground">Quespotへようこそ</h1>
          <p className="text-sm text-muted-foreground mt-2">
            保存、進捗、スポット投稿にはログインが必要です
          </p>
        </div>
        <SignInForm
          googleEnabled={Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET)}
        />
      </div>
    </div>
  );
}
