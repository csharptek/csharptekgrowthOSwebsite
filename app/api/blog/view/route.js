import { NextResponse } from 'next/server';
import { query } from '../../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

let ready = false;
async function ensure() {
  if (ready) return;
  await query('CREATE TABLE IF NOT EXISTS tg_blog_views (slug text NOT NULL, day date NOT NULL, views integer NOT NULL DEFAULT 0, reads integer NOT NULL DEFAULT 0, PRIMARY KEY (slug, day))');
  ready = true;
}

/** Anonymous blog view / read counter (BlogViewBeacon). Never fails for the visitor. */
export async function POST(request) {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (!ua || /bot|crawler|spider|preview|scanner|headless|lighthouse|slurp|facebookexternalhit|linkedinbot/i.test(ua)) return new NextResponse(null, { status: 204 });
    const body = JSON.parse(await request.text());
    const slug = typeof body?.slug === 'string' ? body.slug.trim().toLowerCase() : '';
    const kind = body?.kind === 'read' ? 'reads' : 'views';
    if (!/^[a-z0-9-]{3,120}$/.test(slug)) return new NextResponse(null, { status: 204 });
    await ensure();
    await query(`INSERT INTO tg_blog_views (slug, day, ${kind}) VALUES ($1, CURRENT_DATE, 1) ON CONFLICT (slug, day) DO UPDATE SET ${kind} = tg_blog_views.${kind} + 1`, [slug]);
  } catch (error) {
    console.error('blog view', error.message);
  }
  return new NextResponse(null, { status: 204 });
}
