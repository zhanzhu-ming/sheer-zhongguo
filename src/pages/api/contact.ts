import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { env } from 'cloudflare:workers';

export const prerender = false;

type RuntimeEnv = {
  SUPABASE_URL?: string;
  SUPABASE_SECRET_KEY?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const clean = (value: unknown, maxLength: number) =>
  String(value ?? '').trim().slice(0, maxLength);

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;

  try {
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const parsed: unknown = await request.json();
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return json({ ok: false, error: '提交内容格式不正确。' }, 400);
      }
      body = parsed as Record<string, unknown>;
    } else if (
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded')
    ) {
      body = Object.fromEntries((await request.formData()).entries());
    } else {
      return json({ ok: false, error: '不支持的提交格式。' }, 415);
    }
  } catch {
    return json({ ok: false, error: '请求格式错误，请检查提交数据。' }, 400);
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 60);
  const product = clean(body.product, 180);
  const company = clean(body.company, 180);
  const intent = clean(body.intent, 120);
  const quantity = clean(body.quantity, 120);
  const message = clean(body.message, 5000);
  const sourcePage = clean(body.sourcePage ?? body.source_page, 300);
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';

  if (!name || !email || !product) {
    return json({ ok: false, error: '请填写必填项：姓名、邮箱、产品。' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: '请输入有效的邮箱地址。' }, 400);
  }
  if (!consent) {
    return json({ ok: false, error: '请勾选同意联系条款。' }, 400);
  }

  // Astro 6 / @astrojs/cloudflare v13+ exposes bindings via cloudflare:workers.
  const workerEnv = env as unknown as RuntimeEnv;
  const supabaseUrl = workerEnv.SUPABASE_URL;
  // Prefer the current Supabase Secret API key; also accept legacy service_role keys.
  const supabaseKey = workerEnv.SUPABASE_SECRET_KEY || workerEnv.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Supabase configuration missing: check Cloudflare Worker bindings.');
    return json({
      ok: false,
      error: '服务器尚未完成数据库配置，请联系网站管理员。',
    }, 503);
  }

  if (supabaseKey.startsWith('sb_publishable_') || supabaseKey.startsWith('eyJ')) {
    // JWT-style keys are accepted only if they are the legacy service_role JWT.
    // The role itself is checked below without logging or returning the secret.
    if (supabaseKey.startsWith('sb_publishable_')) {
      console.error('Invalid Supabase key type: publishable key cannot be used as a server secret.');
      return json({
        ok: false,
        error: '数据库服务端密钥类型不正确，请管理员在 Cloudflare 中配置 Supabase Secret Key。',
      }, 503);
    }
    try {
      const payload = JSON.parse(atob(supabaseKey.split('.')[1]));
      if (payload.role !== 'service_role') {
        console.error('Invalid Supabase JWT role for server-side inquiry insert.');
        return json({
          ok: false,
          error: '数据库服务端密钥权限不足，请管理员配置 Service Role Key。',
        }, 503);
      }
    } catch {
      console.error('Invalid Supabase server key format.');
      return json({ ok: false, error: '数据库服务端密钥格式不正确。' }, 503);
    }
  } else if (!supabaseKey.startsWith('sb_secret_')) {
    console.error('Unrecognized Supabase server key format.');
    return json({ ok: false, error: '数据库服务端密钥格式不正确。' }, 503);
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });

    const { error } = await supabase.from('inquiries').insert({
      name,
      email,
      phone: phone || null,
      product,
      company: company || null,
      intent: intent || null,
      quantity: quantity || null,
      message: message || null,
      consent,
      source_page: sourcePage || null,
    });

    if (error) {
      // Keep provider details in server logs only; do not expose schema or auth internals.
      console.error('Supabase inquiry insert failed:', {
        code: error.code,
        message: error.message,
      });
      return json({
        ok: false,
        error: '询盘暂时保存失败，请稍后重试或通过其他方式联系我们。',
      }, 502);
    }

    return json({ ok: true });
  } catch (error) {
    console.error('Inquiry API runtime error:', error);
    return json({ ok: false, error: '服务器暂时无法处理询盘，请稍后重试。' }, 500);
  }
};
