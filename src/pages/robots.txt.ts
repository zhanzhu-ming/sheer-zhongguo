import type { APIRoute } from 'astro';
import { fileUrl, siteOrigin } from '../lib/site';

export const prerender = true;

/**
 * 区分「AI 搜索 / 回答引用」与「模型训练」权限。
 *
 * 策略（企业可按意愿调整）：
 * - 传统搜索引擎 + AI 搜索/引用类爬虫：允许公开页面，可用于搜索与回答引用。
 * - 明确以大规模训练语料采集为主的爬虫：默认禁止（Disallow: /），避免整站被直接用于训练。
 * - 未点名的爬虫走 User-agent: *，与搜索组一致。
 * - 所有组均禁止 /api/。
 *
 * Content-Signal 说明：
 * - search=yes, ai-input=yes：允许检索与作为回答输入
 * - ai-train=no：明确不授权用于模型训练（对支持该信号的爬虫生效）
 */

/** 传统搜索 + AI 搜索 / 回答引用（允许） */
const SEARCH_AND_ANSWER_BOTS = [
  // 传统搜索
  'Googlebot',
  'Bingbot',
  'Baiduspider',
  'DuckDuckBot',
  'YandexBot',
  'Sogou',
  'PetalBot',
  // OpenAI 搜索 / 用户代理
  'OAI-SearchBot',
  'ChatGPT-User',
  'OAI-AdsBot',
  // Anthropic 搜索 / 用户
  'Claude-SearchBot',
  'Claude-User',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Apple
  'Applebot',
  // Amazon 搜索
  'Amzn-SearchBot',
  'Amzn-User',
  // xAI / Grok 搜索向
  'Grok-DeepSearch',
  'GrokAgent',
  // You.com / Duck AI 回答
  'YouBot',
  'DuckAssistBot',
  // Mistral 索引 / 用户
  'MistralAI-User',
  'MistralAI-Index',
];

/**
 * 明确以训练语料采集为主的爬虫（默认禁止整站）。
 * 若企业愿意开放训练，可将本组改为与 SEARCH 相同的 Allow 规则，
 * 或单独把某几个 User-agent 移到允许组。
 */
const TRAINING_BOTS = [
  'GPTBot', // OpenAI 训练
  'Google-Extended', // Google / Gemini 训练扩展
  'Google-CloudVertexBot',
  'ClaudeBot', // Anthropic 训练向
  'anthropic-ai',
  'Claude-Web',
  'Applebot-Extended',
  'CCBot', // Common Crawl
  'Bytespider',
  'DeepSeekBot',
  'MistralAI-Training',
  'cohere-ai',
  'AI2Bot',
  'Diffbot',
  'meta-externalagent',
  'Meta-WebIndexer',
  'meta-externalfetcher',
  'FacebookBot',
  'Amazonbot',
  'GrokBot',
  'xAI-Grok',
  'Timpibot',
];

const SIGNAL_SEARCH = 'Content-Signal: search=yes, ai-input=yes, ai-train=no';
const SIGNAL_TRAIN_BLOCK = 'Content-Signal: search=no, ai-input=no, ai-train=no';

function allowSearchGroup(agents: string[]) {
  return [
    ...agents.map((name) => `User-agent: ${name}`),
    'Disallow: /api/',
    'Allow: /',
    SIGNAL_SEARCH,
  ];
}

function blockTrainingGroup(agents: string[]) {
  return [
    ...agents.map((name) => `User-agent: ${name}`),
    'Disallow: /',
    SIGNAL_TRAIN_BLOCK,
  ];
}

export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);
  const body = [
    '# 西安新维禾 robots.txt',
    '# 策略：允许传统搜索与 AI 搜索/回答引用爬虫抓取公开页面；默认禁止以模型训练为主的爬虫。',
    '# 询盘接口 /api/ 对所有爬虫不开放。',
    `# 简洁说明：${fileUrl(origin, '/llms.txt')}`,
    `# 完整目录：${fileUrl(origin, '/llms-full.txt')}`,
    '# 若需开放某训练爬虫，请将该 User-agent 从 TRAINING 组移到 SEARCH 组并重新部署。',
    '',
    '# 默认（未点名爬虫）——与搜索组一致',
    'User-agent: *',
    'Disallow: /api/',
    'Allow: /',
    SIGNAL_SEARCH,
    '',
    ...allowSearchGroup(SEARCH_AND_ANSWER_BOTS),
    '',
    ...blockTrainingGroup(TRAINING_BOTS),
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
