import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { env as cfEnv } from 'cloudflare:workers';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    // 1. 同时兼容 JSON 和 FormData 两种提交格式
    const contentType = request.headers.get('content-type') || '';
    let body: Record<string, unknown> = {};

    if (contentType.includes('application/json')) {
      body = await request.json();
    } else if (
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded')
    ) {
      const formData = await request.formData();
      body = Object.fromEntries(formData.entries());
    } else {
      const rawText = await request.text();
      body = rawText ? JSON.parse(rawText) : {};
    }

    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const product = String(body.product ?? '').trim();
    const company = String(body.company ?? '').trim();
    const intent = String(body.intent ?? '').trim();
    const quantity = String(body.quantity ?? '').trim();
    const message = String(body.message ?? '').trim();
    const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';
    const sourcePage = String(body.sourcePage ?? body.source_page ?? '').trim();

    if (!name || !email || !product) {
      return new Response(
        JSON.stringify({ ok: false, error: '请填写必填项：姓名、邮箱、产品。' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!consent) {
      return new Response(
        JSON.stringify({ ok: false, error: '请勾选同意联系条款。' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 2. Astro v6 + Cloudflare Workers 获取环境变量
    const workerEnv = (cfEnv ?? {}) as Record<string, string | undefined>;
    const supabaseUrl = workerEnv.SUPABASE_URL || import.meta.env.SUPABASE_URL;
    const supabaseKey =
      workerEnv.SUPABASE_SERVICE_ROLE_KEY ||
      workerEnv.SUPABASE_ANON_KEY ||
      import.meta.env.SUPABASE_SERVICE_ROLE_KEY ||
      import.meta.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: '数据库连接未配置，请在环境变量中设置 SUPABASE_URL 和 SUPABASE_SERVICE_ROLE_KEY。',
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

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
      console.error('Supabase insert error:', error);
      return new Response(
        JSON.stringify({ ok: false, error: `保存询盘数据失败：${error.message}` }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return new Response(
      JSON.stringify({
        ok: false,
        error: `请求处理异常：${err instanceof Error ? err.message : '请求格式错误'}`,
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
};