import { MapPin, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { DrizzleSpotRepository } from '@/modules/spots/infrastructure/drizzle-spot-repository';

export const dynamic = 'force-dynamic';

export default async function SpotsPage() {
  const spots = await new DrizzleSpotRepository().findMany();
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary">SPOTS</p>
          <h1 className="text-3xl font-black">みんなのスポット</h1>
        </div>
        <Link
          href="/spots/register"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          <PlusCircle className="size-4" />
          スポット登録
        </Link>
      </div>
      {spots.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
          まだ公開スポットがありません。
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spots.map((spot) => (
            <Link
              key={spot.id}
              href={`/spots/${spot.id}`}
              className="overflow-hidden rounded-2xl border bg-card transition hover:shadow-lg"
            >
              {/* biome-ignore lint/performance/noImgElement: Supabase Storage URLs are runtime-defined */}
              <img src={spot.imageUrl} alt={spot.title} className="h-48 w-full object-cover" />
              <div className="space-y-3 p-4">
                <p className="text-xs text-primary">{spot.category}</p>
                <h2 className="text-lg font-bold">{spot.title}</h2>
                <p className="line-clamp-2 text-sm text-muted-foreground">{spot.description}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3" />
                  {spot.location.area}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
