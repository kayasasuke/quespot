import { Github, Instagram, Map, Twitter } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[hsl(var(--quest-navy))] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg quest-gradient flex items-center justify-center">
                <Map className="w-4 h-4 text-white" />
              </div>
              <span className="font-black text-xl">
                <span className="text-emerald-400">Que</span>
                <span className="text-amber-400">spot</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              観光ガイドには載らない「本物の穴場」を、クエスト形式で発見する新しい旅のプラットフォーム。地域の人たちと一緒に、まちの魅力を再発見しましょう。
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                aria-label="X（旧Twitter）"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-sm text-white mb-4">メニュー</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {[
                { href: '/quests', label: 'クエストを探す' },
                { href: '/spots/register', label: 'スポットを登録' },
                { href: '/mypage', label: 'マイページ' },
                { href: '/leaderboard', label: 'ランキング' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-white mb-4">サポート</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {[
                { href: '#', label: '使い方ガイド' },
                { href: '#', label: 'よくある質問' },
                { href: '#', label: 'プライバシーポリシー' },
                { href: '#', label: 'お問い合わせ' },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2024 Quespot. All rights reserved.</p>
          <p>地域の魅力を、みんなで育てよう。</p>
        </div>
      </div>
    </footer>
  );
}
