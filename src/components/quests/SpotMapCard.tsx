'use client';

import { ChevronDown, ChevronUp, Clock, ExternalLink, Leaf, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import type { Spot } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SpotMapCardProps {
  spot: Spot;
  index: number;
}

const categoryColors: Record<string, string> = {
  nature: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  food: 'bg-amber-100 text-amber-700 border-amber-200',
  history: 'bg-red-100 text-red-700 border-red-200',
  art: 'bg-violet-100 text-violet-700 border-violet-200',
  nightscape: 'bg-blue-100 text-blue-700 border-blue-200',
  seasonal: 'bg-pink-100 text-pink-700 border-pink-200',
  urban: 'bg-slate-100 text-slate-700 border-slate-200',
};

const categoryEmoji: Record<string, string> = {
  nature: '🌿',
  food: '🍜',
  history: '🏮',
  art: '🎨',
  nightscape: '🌙',
  seasonal: '🌸',
  urban: '🏙️',
};

export default function SpotMapCard({ spot, index }: SpotMapCardProps) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const { lat, lng } = spot.location;
  const delta = 0.004;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  const osmLinkUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}&zoom=16`;

  const colorClass = categoryColors[spot.category] ?? categoryColors.urban;

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Header: Number + spot photo */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={spot.imageUrl}
          alt={spot.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Step badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full quest-gradient flex items-center justify-center text-white font-black text-sm shadow-md">
            {index + 1}
          </div>
          <span className={cn('badge-pill border text-xs', colorClass)}>
            {categoryEmoji[spot.category]}
          </span>
        </div>

        {/* Best time badge */}
        {spot.bestTime && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full border border-white/20">
              <Clock className="w-3 h-3" />
              {spot.bestTime}
            </span>
          </div>
        )}

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-base leading-snug">{spot.title}</h3>
          <p className="text-white/70 text-xs mt-0.5 flex items-center gap-1">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            {spot.location.area} — {spot.location.address}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">{spot.description}</p>

        {/* Tags */}
        {spot.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {spot.tags.map((tag) => (
              <span
                key={tag}
                className="bg-muted text-muted-foreground text-xs px-2.5 py-0.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Seasonal note */}
        {spot.seasonalNote && (
          <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
            <Leaf className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-xs text-emerald-800 leading-relaxed">{spot.seasonalNote}</p>
          </div>
        )}

        {/* Map toggle button */}
        <button
          onClick={() => setShowMap((v) => !v)}
          className={cn(
            'w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200',
            showMap
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-muted/60 text-foreground border-border hover:border-primary/40 hover:bg-muted'
          )}
        >
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {showMap ? 'マップを閉じる' : '地図を見る'}
          </span>
          {showMap ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* Embedded Map */}
        {showMap && (
          <div className="rounded-xl overflow-hidden border border-border relative">
            {/* Loading skeleton */}
            {!mapLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center z-10">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2 animate-bounce" />
                  <p className="text-xs text-muted-foreground">マップ読み込み中...</p>
                </div>
              </div>
            )}
            <iframe
              src={osmEmbedUrl}
              width="100%"
              height="240"
              style={{ border: 'none', display: 'block' }}
              title={`${spot.title}の地図`}
              onLoad={() => setMapLoaded(true)}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {/* OpenStreetMap attribution + link */}
            <div className="flex items-center justify-between bg-muted/60 px-3 py-1.5 border-t border-border">
              <p className="text-[10px] text-muted-foreground">
                ©{' '}
                <a
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  OpenStreetMap
                </a>{' '}
                contributors
              </p>
              <a
                href={osmLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[10px] text-primary font-medium hover:underline"
              >
                大きな地図で見る
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
