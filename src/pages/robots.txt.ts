import type { APIRoute } from 'astro';
import { fileUrl, siteOrigin } from '../lib/site';

export const prerender = true;

/**
 * 具名 AI 爬虫。未列入的爬虫走 User-agent: *，同样可以访问公开页面。
 * 具名分组不会继承 * 的规则，所以两组都重复同一套 Allow / Content-Signal。
 */
const AI_CRAWLERS = [
  // OpenAI
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'OAI-AdsBot',
  // Anthropic
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'Claude-Web',
  // Google / Gemini
  'Google-Extended',
  'Google-CloudVertexBot',
  // Microsoft / Copilot（经 Bing 索引）
  'Bingbot',
  // Apple Intelligence
  'Applebot',
  'Applebot-Extended',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Meta
  'meta-externalagent',
  'Meta-WebIndexer',
  'meta-externalfetcher',
  'FacebookBot',
  // Amazon
  'Amazonbot',
  'Amzn-SearchBot',
  'Amzn-User',
  // xAI / Grok
  'GrokBot',
  'xAI-Grok',
  'Grok-DeepSearch',
  'GrokAgent',
  // 字节跳动 / 豆包
  'Bytespider',
  // DeepSeek
  'DeepSeekBot',
  // 百度搜索与文心
  'Baiduspider',
  // 华为
  'PetalBot',
  // Mistral
  'MistralAI-User',
  'MistralAI-Index',
  'MistralAI-Training',
  // Common Crawl（多家模型的训练语料来源）
  'CCBot',
  // Cohere
  'cohere-ai',
  // You.com
  'YouBot',
  // DuckDuckGo AI
  'DuckAssistBot',
  // Allen Institute for AI
  'AI2Bot',
  // Diffbot
  'Diffbot',
  // Timpi
  'Timpibot',
];

const CONTENT_SIGNAL = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';

function allowGroup(agents: string[]) {
  return [...agents.map((name) => `User-agent: ${name}`), 'Disallow: /api/', 'Allow: /', CONTENT_SIGNAL];
}

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);
  const body = [
    '# 所有搜索引擎与 AI 爬虫均可抓取公开页面，可用于搜索、回答引用与模型训练。',
    '# 未单独点名的爬虫适用 User-agent: *，同样允许访问。询盘接口 /api/ 不开放。',
    `# 站点说明（llms.txt）：${fileUrl(origin, '/llms.txt')}`,
    '',
    ...allowGroup(['*']),
    '',
    ...allowGroup(AI_CRAWLERS),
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
