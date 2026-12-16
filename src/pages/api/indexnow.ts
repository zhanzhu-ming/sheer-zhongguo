import type { APIRoute } from 'astro';

/**
 * IndexNow 推送接口
 * - GET  ?url=https://www.sheerherb.cn/...  推送单条
 * - POST { "url": "..." } 或 { "urls": ["...", "..."] }
 *
 * 环境变量 INDEXNOW_KEY 必须与 public/<key>.txt 内容一致。
 * Google 不参与 IndexNow；主要加速 Bing / Yandex 等。
 */

const INDEXNOW_ENDPOINTS = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
  'https://yandex.com/indexnow',
];

function getKey(): string | null {
  return import.meta.env.INDEXNOW_KEY || process.env.INDEXNOW_KEY || null;
}

function normalizeUrls(input: string | string[]): string[] {
  const list = Array.isArray(input) ? input : [input];
  const origin = 'https://www.sheerherb.cn';
  return [
    ...new Set(
      list
        .map((u) => String(u || '').trim())
        .filter(Boolean)
        .map((u) => {
          if (u.startsWith('http')) return u;
          if (u.startsWith('/')) return `${origin}${u}`;
          return `${origin}/${u}`;
        }),
    ),
  ].slice(0, 10000); // IndexNow 单次上限约 1 万
}

async function submitToIndexNow(urls: string[], key: string) {
  if (urls.length === 0) return { ok: false, error: 'no urls' };

  const host = 'www.sheerherb.cn';
  const keyLocation = `https://${host}/${key}.txt`;

  const body =
    urls.length === 1
      ? {
          host,
          key,
          keyLocation,
          urlList: urls,
        }
      : {
          host,
          key,
          keyLocation,
          urlList: urls,
        };

  const results: { endpoint: string; status: number; text: string }[] = [];

  for (const endpoint of INDEXNOW_ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(body),
      });
      const text = await res.text().catch(() => '');
      results.push({ endpoint, status: res.status, text: text.slice(0, 200) });
    } catch (e) {
      results.push({
        endpoint,
        status: 0,
        text: e instanceof Error ? e.message : String(e),
      });
    }
  }

  const anyOk = results.some((r) => r.status >= 200 && r.status < 300);
  return { ok: anyOk, results, submitted: urls.length };
}

export const GET: APIRoute = async ({ url }) => {
  const key = getKey();
  if (!key) {
    return new Response(JSON.stringify({ error: 'INDEXNOW_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const target = url.searchParams.get('url');
  if (!target) {
    return new Response(
      JSON.stringify({
        usage: 'GET ?url=https://www.sheerherb.cn/path  or POST {url|urls}',
        keyLocation: `https://www.sheerherb.cn/${key}.txt`,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const urls = normalizeUrls(target);
  const result = await submitToIndexNow(urls, key);
  return new Response(JSON.stringify(result), {
    status: result.ok ? 200 : 502,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request }) => {
  const key = getKey();
  if (!key) {
    return new Response(JSON.stringify({ error: 'INDEXNOW_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let payload: { url?: string; urls?: string[] } = {};
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const raw = payload.urls ?? payload.url;
  if (!raw) {
    return new Response(JSON.stringify({ error: 'missing url or urls' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const urls = normalizeUrls(raw);
  const result = await submitToIndexNow(urls, key);
  return new Response(JSON.stringify(result), {
    status: result.ok ? 200 : 502,
    headers: { 'Content-Type': 'application/json' },
  });
};
