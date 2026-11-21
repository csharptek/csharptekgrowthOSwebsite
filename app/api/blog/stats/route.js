import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { query } from '../../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function authorized(request) {
  const secret = process.env.BLOG_PUBLISH_SECRET || '';
  if (!secret) return false;
  const got = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const a = Buffer.from(got);
  const b = Buffer.from(secret);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** TekGrowth Blog Studio: views and reads per post (last 7 days and all time). */
export async function GET(request) {
  if (!authorized(request)) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  try {
    await query('CREATE TABLE IF NOT EXISTS tg_blog_views (slug text NOT NULL, day date NOT NULL, views integer NOT NULL DEFAULT 0, reads integer NOT NULL DEFAULT 0, PRIMARY KEY (slug, day))');
    const r = await query(`SELECT slug,
        COALESCE(SUM(views) FILTER (WHERE day > CURRENT_DATE - 7), 0)::int AS views7,
        COALESCE(SUM(reads) FILTER (WHERE day > CURRENT_DATE - 7), 0)::int AS reads7,
        COALESCE(SUM(views), 0)::int AS views, COALESCE(SUM(reads), 0)::int AS reads
      FROM tg_blog_views GROUP BY slug`);
    return NextResponse.json({ ok: true, posts: r.rows });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error.message.slice(0, 200) }, { status: 500 });
  }
}
