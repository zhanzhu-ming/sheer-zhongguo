import type { APIRoute } from 'astro';

/**
 * IndexNow 推送接口（带域名校验、认证与简易限流）
 *
 * 安全机制：
 * 1. 仅允许提交本站（www.sheerherb.cn / sheerherb.cn）URL
 * 2. 必须提供正确的 key（与 INDEXNOW_KEY 一致），可通过：
 *    - 请求头 Authorization: Bearer <key>
 *    - 或 query/body 中的 key 字段
 * 3. 内存级限流：同一 IP 每分钟最多 30 次请求（Serverless 实例内有效，可按需换 Redis）
 *
 * 环境变量：INDEXNOW_KEY（须与 public/<key>.txt 内容一致）
 */

const ALLOWED_HOSTS = new Set(['www.sheerherb.cn', 'sheerherb.cn']);
const INDEXNOW_ENDPOINTS = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
  'https://yandex.com/indexnow',
];

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 30;

/** 简易内存限流（单实例；多实例可换 KV/Redis） */
const rateMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function getKey(): string | null {
  return (import.meta.env.INDEXNOW_KEY as string) || process.env.INDEXNOW_KEY || null;
}

function extractAuthKey(request: Request, url: URL, bodyKey?: string): string | null {
  const auth = request.headers.get('authorization');
  if (auth?.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  const headerKey = request.headers.get('x-indexnow-key');
  if (headerKey) return headerKey.trim();
  const q = url.searchParams.get('key');
  if (q) return q.trim();
  if (bodyKey) return String(bodyKey).trim();
  return null;
}

function isAllowedUrl(u: string): boolean {
  try {
    const parsed = new URL(u);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    return ALLOWED_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function normalizeUrls(input: string | string[]): { ok: string[]; rejected: string[] } {
  const list = Array.isArray(input) ? input : [input];
  const origin = 'https://www.sheerherb.cn';
  const ok: string[] = [];
  const rejected: string[] = [];

  for (const raw of list) {
    let u = String(raw || '').trim();
    if (!u) continue;
    if (!u.startsWith('http')) {
      u = u.startsWith('/') ? `${origin}${u}` : `${origin}/${u}`;
    }
    if (isAllowedUrl(u)) ok.push(u);
    else rejected.push(u);
  }

  return {
    ok: [...new Set(ok)].slice(0, 10000),
    rejected: [...new Set(rejected)],
  };
}

async function submitToIndexNow(urls: string[], key: string) {
  if (urls.length === 0) return { ok: false, error: 'no valid urls' };

  const host = 'www.sheerherb.cn';
  const keyLocation = `https://${host}/${key}.txt`;
  const body = { host, key, keyLocation, urlList: urls };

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

function unauthorized() {
  return new Response(JSON.stringify({ error: 'unauthorized', message: 'valid key required' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}

function rateLimited() {
  return new Response(JSON.stringify({ error: 'rate_limited', message: 'too many requests' }), {
    status: 429,
    headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
  });
}

export const GET: APIRoute = async ({ request, url }) => {
  const key = getKey();
  if (!key) {
    return new Response(JSON.stringify({ error: 'INDEXNOW_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) return rateLimited();

  const provided = extractAuthKey(request, url);
  if (!provided || provided !== key) return unauthorized();

  const target = url.searchParams.get('url');
  if (!target) {
    return new Response(
      JSON.stringify({
        usage: 'GET ?url=https://www.sheerherb.cn/path&key=...  or Authorization: Bearer <key>',
        keyLocation: `https://www.sheerherb.cn/${key}.txt`,
        allowedHosts: [...ALLOWED_HOSTS],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const { ok: urls, rejected } = normalizeUrls(target);
  if (urls.length === 0) {
    return new Response(
      JSON.stringify({ error: 'no_allowed_urls', rejected }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const result = await submitToIndexNow(urls, key);
  return new Response(JSON.stringify({ ...result, rejected }), {
    status: result.ok ? 200 : 502,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, url }) => {
  const key = getKey();
  if (!key) {
    return new Response(JSON.stringify({ error: 'INDEXNOW_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) return rateLimited();

  let payload: { url?: string; urls?: string[]; key?: string } = {};
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const provided = extractAuthKey(request, url, payload.key);
  if (!provided || provided !== key) return unauthorized();

  const raw = payload.urls ?? payload.url;
  if (!raw) {
    return new Response(JSON.stringify({ error: 'missing url or urls' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { ok: urls, rejected } = normalizeUrls(raw);
  if (urls.length === 0) {
    return new Response(
      JSON.stringify({ error: 'no_allowed_urls', rejected }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const result = await submitToIndexNow(urls, key);
  return new Response(JSON.stringify({ ...result, rejected }), {
    status: result.ok ? 200 : 502,
    headers: { 'Content-Type': 'application/json' },
  });
};
