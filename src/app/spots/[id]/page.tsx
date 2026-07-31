import { MapPin } from 'lucide-react';
import { notFound } from 'next/navigation';
import { DrizzleSpotRepository } from '@/modules/spots/infrastructure/drizzle-spot-repository';

export const dynamic = 'force-dynamic';

export default async function SpotDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const spot = await new DrizzleSpotRepository().findById((await params).id);
  if (!spot) notFound();
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <div className="overflow-hidden rounded-3xl border bg-card">
        {/* biome-ignore lint/performance/noImgElement: Supabase Storage URLs are runtime-defined */}
        <img src={spot.imageUrl} alt={spot.title} className="h-72 w-full object-cover" />
        <div className="space-y-5 p-6">
          <p className="text-sm font-semibold text-primary">{spot.category}</p>
          <h1 className="text-3xl font-black">{spot.title}</h1>
          <p className="whitespace-pre-wrap leading-7 text-muted-foreground">{spot.description}</p>
          <p className="flex items-center gap-2 text-sm">
            <MapPin className="size-4 text-primary" />
            {spot.location.address}（{spot.location.area}）
          </p>
          {spot.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {spot.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          )}
          <p className="text-xs text-muted-foreground">登録者：{spot.registeredBy}</p>
        </div>
      </div>
    </main>
  );
}
