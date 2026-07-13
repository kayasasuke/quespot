'use client';

import { ChevronRight, Compass, Map, MapPin, Sparkles, Star, Users } from 'lucide-react';
import { useState } from 'react';

/* ------------------------------------------------------------------ */
/* Shared design tokens                                                 */
/* ------------------------------------------------------------------ */
const BRAND = {
  que: '#1d7a4f',
  spot: '#e8650a',
  bg: 'linear-gradient(155deg,#0f3d25 0%,#162637 55%,#3b1a06 100%)',
  bgLight: 'linear-gradient(155deg,#e8f5ee 0%,#f0f4f8 55%,#fdf0e8 100%)',
  amber: 'linear-gradient(135deg,#f59e0b 0%,#e8650a 100%)',
  green: 'linear-gradient(135deg,#1d7a4f 0%,#0f3d25 100%)',
};

/* ------------------------------------------------------------------ */
/* Reusable sub-components                                              */
/* ------------------------------------------------------------------ */
function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sz = size === 'lg' ? 56 : size === 'md' ? 40 : 28;
  const icon = size === 'lg' ? 28 : size === 'md' ? 20 : 14;
  const text = size === 'lg' ? 'text-4xl' : size === 'md' ? 'text-2xl' : 'text-lg';
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="rounded-xl flex items-center justify-center shadow-lg"
        style={{ width: sz, height: sz, background: BRAND.green }}
      >
        <Map style={{ width: icon, height: icon, color: '#fff' }} />
      </div>
      <span className={`font-black tracking-tight ${text}`}>
        <span style={{ color: BRAND.que }}>Que</span>
        <span style={{ color: BRAND.spot }}>spot</span>
      </span>
    </div>
  );
}

function StatBadge({
  icon: Icon,
  value,
  label,
  light,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div
      className="flex flex-col items-center rounded-2xl px-4 py-3"
      style={{
        background: light ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.15)',
      }}
    >
      <Icon style={{ width: 18, height: 18, color: '#f59e0b', marginBottom: 4 }} />
      <span className="font-black text-white text-lg leading-none">{value}</span>
      <span className="text-white/60 text-xs mt-0.5">{label}</span>
    </div>
  );
}

/** Mini phone mockup showing app UI */
function PhoneMockup({ scale = 1 }: { scale?: number }) {
  const w = Math.round(180 * scale);
  const h = Math.round(360 * scale);
  const r = Math.round(28 * scale);

  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background: '#1a1a2e',
        border: `${Math.round(3 * scale)}px solid rgba(255,255,255,0.25)`,
        boxShadow: '0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
        overflow: 'hidden',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Notch */}
      <div
        style={{
          position: 'absolute',
          top: Math.round(10 * scale),
          left: '50%',
          transform: 'translateX(-50%)',
          width: Math.round(48 * scale),
          height: Math.round(8 * scale),
          background: '#0a0a14',
          borderRadius: 99,
          zIndex: 10,
        }}
      />

      {/* Screen content */}
      <div
        style={{
          padding: Math.round(10 * scale),
          paddingTop: Math.round(24 * scale),
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: Math.round(6 * scale),
        }}
      >
        {/* Header bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: Math.round(4 * scale),
          }}
        >
          <span style={{ color: '#1d7a4f', fontWeight: 900, fontSize: Math.round(11 * scale) }}>
            <span style={{ color: '#1d7a4f' }}>Que</span>
            <span style={{ color: '#e8650a' }}>spot</span>
          </span>
          <div
            style={{
              width: Math.round(18 * scale),
              height: Math.round(18 * scale),
              borderRadius: 99,
              background: 'linear-gradient(135deg,#1d7a4f,#0f3d25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ color: '#fff', fontSize: Math.round(8 * scale), fontWeight: 900 }}>
              U
            </span>
          </div>
        </div>

        {/* Hero card */}
        <div
          style={{
            borderRadius: Math.round(12 * scale),
            overflow: 'hidden',
            flexShrink: 0,
            background: 'linear-gradient(155deg,#0f3d25,#162637,#3b1a06)',
            padding: Math.round(10 * scale),
          }}
        >
          <div
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: Math.round(6 * scale),
              marginBottom: Math.round(2 * scale),
            }}
          >
            ✨ 穴場スポットを発見
          </div>
          <div
            style={{
              color: '#fff',
              fontWeight: 900,
              fontSize: Math.round(9 * scale),
              lineHeight: 1.3,
            }}
          >
            まちの隠れた魅力を
            <br />
            クエストで発見
          </div>
          <div
            style={{
              marginTop: Math.round(6 * scale),
              display: 'inline-flex',
              alignItems: 'center',
              gap: Math.round(3 * scale),
              background: 'linear-gradient(135deg,#f59e0b,#e8650a)',
              borderRadius: 99,
              padding: `${Math.round(3 * scale)}px ${Math.round(7 * scale)}px`,
            }}
          >
            <span style={{ color: '#fff', fontSize: Math.round(6.5 * scale), fontWeight: 700 }}>
              始める
            </span>
          </div>
        </div>

        {/* Category strip */}
        <div style={{ display: 'flex', gap: Math.round(4 * scale), overflow: 'hidden' }}>
          {['🌿', '🍜', '🏮', '🎨', '🌙'].map((e, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                width: Math.round(28 * scale),
                height: Math.round(28 * scale),
                borderRadius: Math.round(8 * scale),
                background: ['#166534', '#92400e', '#991b1b', '#5b21b6', '#1e3a8a'][i],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: Math.round(11 * scale),
              }}
            >
              {e}
            </div>
          ))}
        </div>

        {/* Quest cards */}
        {[
          {
            title: '函館B級グルメ制覇',
            pt: '320',
            img: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=200',
          },
          {
            title: '小樽運河夜景探索',
            pt: '280',
            img: 'https://images.pexels.com/photos/3839351/pexels-photo-3839351.jpeg?auto=compress&cs=tinysrgb&w=200',
          },
        ].map((q) => (
          <div
            key={q.title}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: Math.round(6 * scale),
              background: 'rgba(255,255,255,0.05)',
              borderRadius: Math.round(8 * scale),
              padding: Math.round(6 * scale),
            }}
          >
            <img
              src={q.img}
              alt=""
              style={{
                width: Math.round(30 * scale),
                height: Math.round(30 * scale),
                borderRadius: Math.round(6 * scale),
                objectFit: 'cover',
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div
                style={{
                  color: '#f0f0f0',
                  fontSize: Math.round(7 * scale),
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {q.title}
              </div>
              <div style={{ color: '#f59e0b', fontSize: Math.round(6 * scale), fontWeight: 700 }}>
                ⚡{q.pt}pt
              </div>
            </div>
          </div>
        ))}

        {/* Bottom nav */}
        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            justifyContent: 'space-around',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: Math.round(10 * scale),
            padding: `${Math.round(5 * scale)}px 0`,
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {['🔥', '🧭', '＋', '👤'].map((icon, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: Math.round(2 * scale),
              }}
            >
              <span style={{ fontSize: Math.round(9 * scale) }}>{icon}</span>
              {i === 0 && (
                <div
                  style={{
                    width: Math.round(4 * scale),
                    height: Math.round(2 * scale),
                    background: '#1d7a4f',
                    borderRadius: 99,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ad formats                                                           */
/* ------------------------------------------------------------------ */

/** 1200×630 — Facebook / Twitter / OG */
function AdHorizontal() {
  return (
    <div
      className="relative overflow-hidden select-none"
      style={{
        width: 1200,
        height: 630,
        background: BRAND.bg,
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      {/* Glow blobs */}
      <div
        style={{
          position: 'absolute',
          top: -80,
          left: -60,
          width: 420,
          height: 420,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(29,122,79,0.35) 0%,transparent 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -80,
          right: -60,
          width: 500,
          height: 500,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(232,101,10,0.3) 0%,transparent 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 600,
          height: 600,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(255,255,255,0.02) 0%,transparent 60%)',
        }}
      />

      {/* Left content */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 660,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 72px',
        }}
      >
        <Logo size="md" />

        <div
          style={{
            marginTop: 28,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 99,
            padding: '7px 16px',
            width: 'fit-content',
          }}
        >
          <Sparkles style={{ width: 14, height: 14, color: '#f59e0b' }} />
          <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>
            観光ガイドには載らない穴場を発見
          </span>
        </div>

        <h1
          style={{
            marginTop: 20,
            color: '#fff',
            fontWeight: 900,
            fontSize: 56,
            lineHeight: 1.15,
            letterSpacing: '-1px',
          }}
        >
          まちの隠れた魅力を、
          <br />
          <span
            style={{
              background: 'linear-gradient(90deg,#6ee7b7,#fbbf24)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            クエストで発見。
          </span>
        </h1>

        <p
          style={{
            marginTop: 16,
            color: 'rgba(255,255,255,0.65)',
            fontSize: 17,
            lineHeight: 1.7,
            maxWidth: 440,
          }}
        >
          地元の人だけが知るスポットを、ゲーム感覚で巡る新しい旅のスタイル。全国148のクエストで冒険が始まる。
        </p>

        {/* Stats */}
        <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
          {[
            { icon: Compass, value: '148', label: 'クエスト' },
            { icon: Users, value: '12,400', label: '達成者数' },
            { icon: Star, value: '4.7', label: '平均評価' },
          ].map(({ icon: Icon, value, label }) => (
            <StatBadge key={label} icon={Icon} value={value} label={label} />
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 36, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              background: BRAND.amber,
              borderRadius: 14,
              padding: '14px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 8px 24px rgba(232,101,10,0.4)',
            }}
          >
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>
              無料でクエストを始める
            </span>
            <ChevronRight style={{ width: 18, height: 18, color: '#fff' }} />
          </div>
          <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>quespot.app</span>
        </div>
      </div>

      {/* Right — phone mockup */}
      <div
        style={{
          position: 'absolute',
          right: 72,
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <PhoneMockup scale={1.4} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { emoji: '🗺️', title: 'クエストを選ぶ', sub: '難易度・カテゴリで検索' },
            { emoji: '📍', title: 'スポットを巡る', sub: '地図で確認しながら冒険' },
            { emoji: '⚡', title: 'ポイントを獲得', sub: 'バッジ＆レベルアップ' },
          ].map(({ emoji, title, sub }) => (
            <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                {emoji}
              </div>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{title}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 1080×1080 — Instagram square */
function AdSquare() {
  return (
    <div
      className="relative overflow-hidden select-none"
      style={{
        width: 1080,
        height: 1080,
        background: BRAND.bg,
        fontFamily: 'system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Blobs */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          left: -100,
          width: 560,
          height: 560,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(29,122,79,0.4) 0%,transparent 65%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -120,
          right: -100,
          width: 640,
          height: 640,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(232,101,10,0.35) 0%,transparent 65%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 80px',
          width: '100%',
        }}
      >
        <Logo size="lg" />

        <div
          style={{
            marginTop: 32,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 99,
            padding: '8px 20px',
          }}
        >
          <Sparkles style={{ width: 16, height: 16, color: '#f59e0b' }} />
          <span style={{ color: '#fff', fontSize: 15, fontWeight: 600 }}>
            観光ガイドには載らない穴場を発見
          </span>
        </div>

        <div style={{ marginTop: 280, position: 'relative' }}>
          <div
            style={{ position: 'absolute', top: -240, left: '50%', transform: 'translateX(-50%)' }}
          >
            <PhoneMockup scale={1.3} />
          </div>
        </div>

        <h1
          style={{
            marginTop: 16,
            color: '#fff',
            fontWeight: 900,
            fontSize: 68,
            lineHeight: 1.2,
            letterSpacing: '-1.5px',
          }}
        >
          まちの隠れた魅力を、
          <br />
          <span
            style={{
              background: 'linear-gradient(90deg,#6ee7b7,#fbbf24)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            クエストで発見。
          </span>
        </h1>

        <p
          style={{
            marginTop: 20,
            color: 'rgba(255,255,255,0.65)',
            fontSize: 20,
            lineHeight: 1.7,
            maxWidth: 680,
          }}
        >
          地元の人だけが知るスポットを、ゲーム感覚で巡る新しい旅のスタイル。
        </p>

        <div style={{ marginTop: 40, display: 'flex', gap: 16, justifyContent: 'center' }}>
          {[
            { icon: Compass, value: '148', label: 'クエスト' },
            { icon: Users, value: '12,400', label: '達成者数' },
            { icon: Star, value: '4.7', label: '平均評価' },
            { icon: MapPin, value: '523', label: 'スポット' },
          ].map(({ icon, value, label }) => (
            <StatBadge key={label} icon={icon} value={value} label={label} />
          ))}
        </div>

        <div
          style={{
            marginTop: 48,
            background: BRAND.amber,
            borderRadius: 20,
            padding: '18px 56px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 12px 32px rgba(232,101,10,0.45)',
          }}
        >
          <span style={{ color: '#fff', fontWeight: 900, fontSize: 22 }}>
            無料でクエストを始める
          </span>
          <ChevronRight style={{ width: 22, height: 22, color: '#fff' }} />
        </div>

        <span
          style={{ marginTop: 24, color: 'rgba(255,255,255,0.35)', fontSize: 15, letterSpacing: 1 }}
        >
          quespot.app
        </span>
      </div>
    </div>
  );
}

/** 1080×1920 — Instagram Stories / TikTok vertical */
function AdStories() {
  return (
    <div
      className="relative overflow-hidden select-none"
      style={{
        width: 1080,
        height: 1920,
        background: BRAND.bg,
        fontFamily: 'system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Blobs */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: -150,
          width: 700,
          height: 700,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(29,122,79,0.4) 0%,transparent 65%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '38%',
          right: -150,
          width: 600,
          height: 600,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(232,101,10,0.3) 0%,transparent 65%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -200,
          left: '20%',
          width: 700,
          height: 700,
          borderRadius: 999,
          background: 'radial-gradient(circle,rgba(29,122,79,0.25) 0%,transparent 65%)',
        }}
      />

      {/* Top area */}
      <div
        style={{
          padding: '120px 90px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Logo size="lg" />

        <div
          style={{
            marginTop: 32,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 99,
            padding: '10px 24px',
          }}
        >
          <Sparkles style={{ width: 18, height: 18, color: '#f59e0b' }} />
          <span style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>
            観光ガイドには載らない穴場を発見
          </span>
        </div>

        <h1
          style={{
            marginTop: 36,
            color: '#fff',
            fontWeight: 900,
            fontSize: 80,
            lineHeight: 1.2,
            letterSpacing: '-2px',
          }}
        >
          まちの隠れた魅力を、
          <br />
          <span
            style={{
              background: 'linear-gradient(90deg,#6ee7b7,#fbbf24)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            クエストで発見。
          </span>
        </h1>

        <p
          style={{ marginTop: 24, color: 'rgba(255,255,255,0.65)', fontSize: 24, lineHeight: 1.7 }}
        >
          地元の人だけが知るスポットを、
          <br />
          ゲーム感覚で巡る新しい旅のスタイル。
        </p>
      </div>

      {/* Phone centered */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 72,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <PhoneMockup scale={2.0} />
      </div>

      {/* Bottom area */}
      <div
        style={{
          padding: '60px 90px 120px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
          marginTop: 'auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            width: '100%',
            maxWidth: 700,
          }}
        >
          {[
            { icon: Compass, value: '148', label: 'クエスト' },
            { icon: Users, value: '12,400', label: '達成者数' },
            { icon: Star, value: '4.7', label: '平均評価' },
            { icon: MapPin, value: '523', label: '登録スポット' },
          ].map(({ icon, value, label }) => (
            <div
              key={label}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 20,
                padding: '20px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {(() => {
                const Icon = icon;
                return <Icon style={{ width: 24, height: 24, color: '#f59e0b' }} />;
              })()}
              <span style={{ color: '#fff', fontWeight: 900, fontSize: 32 }}>{value}</span>
              <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16 }}>{label}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 52,
            background: BRAND.amber,
            borderRadius: 24,
            padding: '22px 80px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 16px 40px rgba(232,101,10,0.5)',
          }}
        >
          <span style={{ color: '#fff', fontWeight: 900, fontSize: 28 }}>
            無料でクエストを始める
          </span>
          <ChevronRight style={{ width: 28, height: 28, color: '#fff' }} />
        </div>

        <span
          style={{ marginTop: 28, color: 'rgba(255,255,255,0.35)', fontSize: 18, letterSpacing: 2 }}
        >
          quespot.app
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */
const FORMATS = [
  {
    id: 'horizontal',
    label: 'Facebook / Twitter',
    sub: '1200 × 630',
    component: AdHorizontal,
    scale: 0.72,
  },
  { id: 'square', label: 'Instagram 正方形', sub: '1080 × 1080', scale: 0.52, component: AdSquare },
  {
    id: 'stories',
    label: 'ストーリーズ / TikTok',
    sub: '1080 × 1920',
    scale: 0.3,
    component: AdStories,
  },
];

export default function AdPage() {
  const [active, setActive] = useState('horizontal');
  const fmt = FORMATS.find((f) => f.id === active)!;
  const Comp = fmt.component;

  return (
    <div style={{ minHeight: '100vh', background: '#0d0d14', fontFamily: 'system-ui,sans-serif' }}>
      {/* Tab bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(13,13,20,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '14px 24px',
          display: 'flex',
          gap: 12,
          overflowX: 'auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 16 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'linear-gradient(135deg,#1d7a4f,#0f3d25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Map style={{ width: 14, height: 14, color: '#fff' }} />
          </div>
          <span style={{ color: '#fff', fontWeight: 800, fontSize: 15 }}>
            <span style={{ color: '#1d7a4f' }}>Que</span>
            <span style={{ color: '#e8650a' }}>spot</span>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400, marginLeft: 8 }}>
              SNS広告素材
            </span>
          </span>
        </div>
        {FORMATS.map((f) => (
          <button
            key={f.id}
            onClick={() => setActive(f.id)}
            style={{
              flexShrink: 0,
              padding: '8px 18px',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 13,
              transition: 'all 0.15s',
              background:
                active === f.id
                  ? 'linear-gradient(135deg,#1d7a4f,#0a2e1a)'
                  : 'rgba(255,255,255,0.07)',
              color: active === f.id ? '#fff' : 'rgba(255,255,255,0.55)',
              boxShadow: active === f.id ? '0 4px 16px rgba(29,122,79,0.4)' : 'none',
            }}
          >
            {f.label}
            <span style={{ marginLeft: 6, opacity: 0.55, fontWeight: 400, fontSize: 11 }}>
              {f.sub}
            </span>
          </button>
        ))}
      </div>

      {/* Preview area */}
      <div
        style={{
          padding: '40px 24px 80px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
        }}
      >
        {/* Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              background: 'rgba(29,122,79,0.15)',
              border: '1px solid rgba(29,122,79,0.3)',
              borderRadius: 10,
              padding: '6px 16px',
            }}
          >
            <span style={{ color: '#6ee7b7', fontWeight: 600, fontSize: 13 }}>{fmt.label}</span>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>
            {fmt.sub}px — スクリーンショットで保存できます
          </span>
        </div>

        {/* Scaled preview */}
        <div
          style={{
            transform: `scale(${fmt.scale})`,
            transformOrigin: 'top center',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
            outline: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <Comp />
        </div>

        {/* Spacer for scaled content */}
        <div
          style={{ height: fmt.id === 'stories' ? '200px' : fmt.id === 'square' ? '80px' : '0px' }}
        />
      </div>
    </div>
  );
}
