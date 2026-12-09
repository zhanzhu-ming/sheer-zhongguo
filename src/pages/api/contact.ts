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
  // Vercel Node.js Functions expose project variables at runtime through process.env.
  // The import.meta.env fallback is only for local `astro dev` with a .env file;
  // do not bake production secrets into the generated server bundle at build time.
  const runtimeEnv = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env;
  const fromRuntime = runtimeEnv?.[name];
  const fromLocalDev = import.meta.env.DEV ? import.meta.env[name] : undefined;
  return String(fromRuntime || fromLocalDev || '').trim();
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

const SHEERDDS_INTAKE_URL = 'https://admin.sheerdds.com/api/public/inquiries';
const SHEERDDS_SITE_CODE = 'SH-13042953216';

const forwardToInquiryAdmin = async (
  record: {
    name: string;
    email: string;
    phone: string;
    product: string;
    company: string;
    intent: string;
    quantity: string;
    message: string;
  },
  sourcePage: string,
) => {
  const fields = (
    [
      ['name', 'text', '姓名', record.name],
      ['email', 'email', '邮箱', record.email],
      ['phone', 'text', '电话', record.phone],
      ['product', 'text', '产品', record.product],
      ['company', 'text', '公司', record.company],
      ['intent', 'select-one', '我要', record.intent],
      ['quantity', 'select-one', '订购数量', record.quantity],
      ['message', 'textarea', '留言', record.message],
    ] as const
  )
    .filter((field) => field[3])
    .map(([name, type, label, value]) => ({
      name,
      type,
      label,
      autocomplete: '',
      value,
    }));

  const response = await fetch(SHEERDDS_INTAKE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Site-Code': SHEERDDS_SITE_CODE,
    },
    body: JSON.stringify({
      fields,
      form_kind: 'inquiry',
      form_id: 'inquiry-form',
      form_name: '',
      form_action: '',
      form_class: 'inquiry-card',
      form_role: '',
      source_page: sourcePage,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    console.error('SheerDDS intake rejected the inquiry:', response.status);
    return false;
  }
  return true;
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
  const pageUrl = clean(body.pageUrl ?? body.page_url, 500);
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

    const { data: inserted, error } = await supabase.from('inquiries').insert({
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
    }).select('id').single();

    if (error || !inserted) {
      console.error('Supabase inquiry insert failed:', {
        code: error?.code,
        message: error?.message,
        details: error?.details,
        hint: error?.hint,
      });
      return json({
        ok: false,
        error: insertFailureMessage(error ?? {}),
      }, 502);
    }

    const adminSource = /^https?:\/\//i.test(pageUrl) ? pageUrl : sourcePage;
    let forwarded = false;
    try {
      forwarded = await forwardToInquiryAdmin(
        { name, email, phone, product, company, intent, quantity, message },
        adminSource,
      );
    } catch (forwardError) {
      console.error('SheerDDS intake request failed:', forwardError);
    }

    if (!forwarded) {
      const { error: deleteError } = await supabase.from('inquiries').delete().eq('id', inserted.id);
      if (deleteError) {
        console.error('Could not roll back inquiry after SheerDDS failure:', deleteError.message);
      }
      return json({
        ok: false,
        error: '询盘后台没有收到，请再试一次。',
      }, 502);
    }

    return json({ ok: true });
  } catch (error) {
    console.error('Inquiry API runtime error:', error);
    return json({ ok: false, error: '服务器暂时无法处理询盘，请稍后重试。' }, 500);
  }
};
