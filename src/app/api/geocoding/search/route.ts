import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAuth } from '@/modules/identity/infrastructure/auth';

const querySchema = z.string().trim().min(2).max(120);
const resultSchema = z.array(
  z.object({
    display_name: z.string(),
    lat: z.string(),
    lon: z.string(),
  })
);

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  if (!session?.user) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });

  const query = querySchema.safeParse(new URL(request.url).searchParams.get('q'));
  if (!query.success) return NextResponse.json({ error: 'INVALID_QUERY' }, { status: 400 });

  const baseUrl = process.env.GEOCODING_BASE_URL ?? 'https://nominatim.openstreetmap.org';
  const url = new URL('/search', baseUrl);
  url.searchParams.set('q', query.data);
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '5');
  url.searchParams.set('accept-language', 'ja');

  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Quespot/0.1 (+https://github.com/kayasasuke/quespot)',
      },
      next: { revalidate: 86_400 },
    });
    if (!response.ok) return NextResponse.json({ error: 'SEARCH_UNAVAILABLE' }, { status: 503 });

    const results = resultSchema.safeParse(await response.json());
    if (!results.success)
      return NextResponse.json({ error: 'SEARCH_UNAVAILABLE' }, { status: 503 });

    return NextResponse.json({
      results: results.data
        .map((result) => ({
          label: result.display_name,
          latitude: Number(result.lat),
          longitude: Number(result.lon),
        }))
        .filter((result) => Number.isFinite(result.latitude) && Number.isFinite(result.longitude)),
    });
  } catch {
    return NextResponse.json({ error: 'SEARCH_UNAVAILABLE' }, { status: 503 });
  }
}
