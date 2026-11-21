'use client';

import { useEffect } from 'react';

/** Anonymous blog counter: one "view" per browser per day; one "read" when the reader reaches 75% of the article or stays 45 s. */
export default function BlogViewBeacon({ slug }) {
  useEffect(() => {
    if (!slug) return;
    const day = new Date().toISOString().slice(0, 10);
    const send = (kind) => {
      const key = `ct_bv_${kind}_${slug}`;
      try { if (localStorage.getItem(key) === day) return; localStorage.setItem(key, day); } catch {}
      const payload = JSON.stringify({ slug, kind });
      try {
        if (navigator.sendBeacon) navigator.sendBeacon('/api/blog/view', new Blob([payload], { type: 'application/json' }));
        else fetch('/api/blog/view', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(() => {});
      } catch {}
    };
    send('view');
    let done = false;
    const read = () => { if (!done) { done = true; send('read'); cleanup(); } };
    const onScroll = () => {
      const el = document.querySelector('.article-prose');
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.height > 0 && (window.innerHeight - r.top) / r.height >= 0.75) read();
    };
    const timer = setTimeout(read, 45000);
    window.addEventListener('scroll', onScroll, { passive: true });
    function cleanup() { clearTimeout(timer); window.removeEventListener('scroll', onScroll); }
    return cleanup;
  }, [slug]);
  return null;
}
