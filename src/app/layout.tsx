import './globals.css';
import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import BottomNav from '@/components/layout/BottomNav';
import MobileHeader from '@/components/layout/MobileHeader';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Quespot - 穴場スポットをクエストで発見',
  description: '観光ガイドには載らない地域の隠れた魅力を、クエスト形式で楽しく発見できるアプリ',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Quespot',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={notoSansJP.className}>
        <div id="mobile-shell">
          <MobileHeader />
          <main className="page-content">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
