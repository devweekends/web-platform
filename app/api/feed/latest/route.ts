import { NextResponse } from 'next/server';
import { getFeedPosts } from '@/lib/linkedin-feed';
import { MIN_EXCERPT, OFFICIAL_HANDLES, tidyExcerpt } from '@/lib/linkedin-feed-shared';

// Read at request time (the build has no database), then cached at the edge.
export const dynamic = 'force-dynamic';

/** Posts shown in the feed rail on the homepage; the full wall is /feed */
const RAIL_SIZE = 10;

// GET: the latest member posts with an excerpt, for the feed rail under Fellow voices
export async function GET() {
  const posts = await getFeedPosts();
  const latest = posts
    .map((post) => ({ ...post, excerpt: tidyExcerpt(post.excerpt) }))
    .filter((post) => !OFFICIAL_HANDLES.has(post.handle) && post.author.trim() && post.excerpt.length >= MIN_EXCERPT)
    .slice(0, RAIL_SIZE);
  return NextResponse.json(latest, {
    headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=86400' },
  });
}
