import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const clean = (value, limit = 300) => (typeof value === 'string' ? value.trim().slice(0, limit) : '');

// TekGrowth endpoint: TEKGROWTH_TRACK_URL, or derived from the lead webhook URL (…/api/leads/website → …/api/track).
function trackUrl() {
  if (process.env.TEKGROWTH_TRACK_URL) return process.env.TEKGROWTH_TRACK_URL;
  const lead = process.env.TEKGROWTH_LEAD_WEBHOOK_URL || '';
  return lead ? lead.replace(/\/api\/leads\/website\/?$/, '/api/track') : '';
}

/** Page view from a visitor who came on a ?r= email link. Never fails for the visitor. */
export async function POST(request) {
  let body;
  try { body = JSON.parse(await request.text()); } catch { return new NextResponse(null, { status: 204 }); }
  const r = clean(body?.r, 16);
  if (!/^[A-Za-z0-9]{4,16}$/.test(r)) return new NextResponse(null, { status: 204 });
  const url = trackUrl();
  if (!url) return new NextResponse(null, { status: 204 });
  const ua = clean(request.headers.get('user-agent') || '', 300);
  // Behind Cloudflare: cf-connecting-ip is the visitor's own IP. x-forwarded-for can carry a Cloudflare edge address,
  // which made real visitors look like "Cloudflare network" in another city (10 Dec 2026).
  const ip = clean(
    request.headers.get('cf-connecting-ip') || request.headers.get('true-client-ip') ||
    (request.headers.get('x-forwarded-for') || '').split(',')[0] || request.headers.get('x-real-ip') || '', 64);
  if (/bot|crawler|spider|preview|scanner|safelinks|proofpoint|mimecast|barracuda/i.test(ua)) return new NextResponse(null, { status: 204 });
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.TEKGROWTH_LEAD_WEBHOOK_SECRET) headers.Authorization = `Bearer ${process.env.TEKGROWTH_LEAD_WEBHOOK_SECRET}`;
    await fetch(url, {
      method: 'POST', headers, cache: 'no-store', signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        r, path: clean(body?.path, 300) || '/', referrer: clean(body?.referrer, 300), ua, ip,
        ev: body?.ev === 'engaged' || body?.ev === 'read' ? body.ev : 'view',
        secs: Math.max(0, Math.min(3600, Math.round(Number(body?.secs) || 0))),
        scroll: Math.max(0, Math.min(100, Math.round(Number(body?.scroll) || 0))),
        tz: clean(body?.tz, 64), lang: clean(body?.lang, 32),
        sw: Number(body?.sw) || 0, sh: Number(body?.sh) || 0, wd: body?.wd === true
      })
    });
  } catch (error) {
    console.error('TekGrowth track failed:', error.message);
  }
  return new NextResponse(null, { status: 204 });
}
