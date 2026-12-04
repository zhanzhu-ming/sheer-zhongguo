import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';

export const prerender = false;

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

const readEnv = (name: 'SUPABASE_URL' | 'SUPABASE_SECRET_KEY' | 'SUPABASE_SERVICE_ROLE_KEY') => {
  const fromMeta = import.meta.env[name];
  const fromProcess = typeof process !== 'undefined' ? process.env[name] : undefined;
  return String(fromMeta || fromProcess || '').trim();
};

const insertFailureMessage = (error: {
  code?: string;
  message?: string;
  details?: string;
  hint?: string;
}) => {
  const code = String(error.code ?? '');
  const message = String(error.message ?? '').toLowerCase();
  const blob = `${code} ${message} ${error.details ?? ''} ${error.hint ?? ''}`.toLowerCase();

  if (
    code === 'PGRST205' ||
    code === 'PGRST106' ||
    code === '42P01' ||
    blob.includes('schema cache') ||
    blob.includes('does not exist')
  ) {
    return '询盘表尚未创建。请在 Supabase SQL Editor 执行 supabase/schema.sql，然后重新提交。';
  }

  if (code === 'PGRST204' || (blob.includes('could not find the') && blob.includes('column'))) {
    return '询盘表字段与网站不一致。请在 Supabase SQL Editor 重新执行最新的 supabase/schema.sql。';
  }

  if (
    code === '42501' ||
    code === 'PGRST301' ||
    blob.includes('row-level security') ||
    blob.includes('permission denied')
  ) {
    return '数据库权限阻止了写入。请确认 Vercel 使用 Secret Key 或 legacy service_role，并重新执行 schema.sql。';
  }

  if (
    blob.includes('invalid api key') ||
    blob.includes('invalid jwt') ||
    blob.includes('jws') ||
    blob.includes('unauthorized') ||
    blob.includes('malformed')
  ) {
    return 'Supabase 密钥被拒绝。请确认 SUPABASE_URL 与密钥来自同一项目；若 sb_secret_ 无效，改用 Legacy service_role JWT。';
  }

  return '询盘暂时保存失败，请稍后重试或通过其他方式联系我们。';
};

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

  const missing = [
    name ? '' : '姓名',
    email ? '' : '邮箱',
    product ? '' : '产品',
  ].filter(Boolean);
  if (missing.length) {
    return json({ ok: false, error: `请填写必填项：${missing.join('、')}。` }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: '请输入有效的邮箱地址。' }, 400);
  }
  if (!consent) {
    return json({ ok: false, error: '请勾选同意联系条款。' }, 400);
  }

  const supabaseUrl = readEnv('SUPABASE_URL').replace(/\/+$/, '');
  // Prefer the current Supabase Secret API key; also accept legacy service_role keys.
  const supabaseKey = readEnv('SUPABASE_SECRET_KEY') || readEnv('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !supabaseKey) {
    console.error('Supabase configuration missing: check Vercel environment variables.');
    return json({
      ok: false,
      error: '服务器尚未完成数据库配置，请联系网站管理员。',
    }, 503);
  }

  if (!/^https:\/\//i.test(supabaseUrl) || /postgres/i.test(supabaseUrl)) {
    console.error('SUPABASE_URL is not the https://<project>.supabase.co API URL.');
    return json({
      ok: false,
      error: '数据库地址配置不正确，请使用 https://项目ID.supabase.co，不要使用 Postgres 连接串。',
    }, 503);
  }

  if (supabaseKey.startsWith('sb_publishable_') || supabaseKey.startsWith('eyJ')) {
    // JWT-style keys are accepted only if they are the legacy service_role JWT.
    // The role itself is checked below without logging or returning the secret.
    if (supabaseKey.startsWith('sb_publishable_')) {
      console.error('Invalid Supabase key type: publishable key cannot be used as a server secret.');
      return json({
        ok: false,
        error: '数据库服务端密钥类型不正确，请管理员在 Vercel 中配置 Supabase Secret Key。',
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
    const useOpaqueSecret = supabaseKey.startsWith('sb_secret_');
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: useOpaqueSecret
        ? {
            fetch: (input, init) => {
              const headers = new Headers(init?.headers);
              headers.set('apikey', supabaseKey);
              if (headers.get('Authorization') === `Bearer ${supabaseKey}`) {
                headers.delete('Authorization');
              }
              return fetch(input, { ...init, headers });
            },
          }
        : {},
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
      console.error('Supabase inquiry insert failed:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      return json({
        ok: false,
        error: insertFailureMessage(error),
      }, 502);
    }

    return json({ ok: true });
  } catch (error) {
    console.error('Inquiry API runtime error:', error);
    return json({ ok: false, error: '服务器暂时无法处理询盘，请稍后重试。' }, 500);
  }
};
