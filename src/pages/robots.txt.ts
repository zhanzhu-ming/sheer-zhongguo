import type { APIRoute } from 'astro';
import { fileUrl, siteOrigin } from '../lib/site';

export const prerender = true;

const AI_CRAWLERS = [
  // OpenAI / ChatGPT
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  // Anthropic / Claude
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'Claude-Web',
  // Google / Gemini
  'Google-Extended',
  'Google-CloudVertexBot',
  // Microsoft / Copilot
  'Bingbot',
  // Apple Intelligence
  'Applebot',
  'Applebot-Extended',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Meta / Llama
  'meta-externalagent',
  'meta-externalfetcher',
  'FacebookBot',
  // Amazon
  'Amazonbot',
  // ByteDance / 豆包
  'Bytespider',
  // DeepSeek
  'DeepSeekBot',
  // 百度文心
  'Baiduspider',
  // Common Crawl（多家模型训练语料来源）
  'CCBot',
  // Cohere
  'cohere-ai',
  // You.com
  'YouBot',
  // DuckDuckGo AI
  'DuckAssistBot',
];

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);
  const body = [
    '# 允许搜索引擎与 AI 抓取公开页面；询盘接口不开放。',
    `# 站点说明（llms.txt）：${fileUrl(origin, '/llms.txt')}`,
    '',
    ...AI_CRAWLERS.flatMap((name) => [`User-agent: ${name}`]),
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${fileUrl(origin, '/sitemap.xml')}`,
    `Host: ${origin.replace(/^https?:\/\//, '')}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
