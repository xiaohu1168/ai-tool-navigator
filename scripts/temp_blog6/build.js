/**
 * Build the two bilingual GitHub-ranking articles from Markdown sources.
 * Outputs:
 *   data/new_blog_posts_batch6.json   (English posts, picked up by sync-blog-posts.js)
 *   data/blog_zh_batch6.json          (Chinese translations, picked up by sync-translations-zh.js)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');

const articles = [
  {
    slug: 'github-open-source-ai-ranking-2026',
    enFile: 'ranking-en.md',
    zhFile: 'ranking-zh.md',
    category: 'Best Of',
    date: '2026-12-08',
    excerpt:
      'A curated snapshot of 40 active open-source AI projects across coding, agents, local LLMs, and RAG, with real star counts, licenses, and maintenance status.',
  },
  {
    slug: 'open-source-ai-coding-assistants',
    enFile: 'coding-en.md',
    zhFile: 'coding-zh.md',
    category: 'Comparison',
    date: '2026-12-08',
    excerpt:
      'Codex CLI, Gemini CLI, Cline, Aider, Continue, Tabby, and four more open-source coding assistants compared on interface, model access, license, and real cost.',
  },
];

function readMarkdown(file) {
  const raw = fs.readFileSync(path.join(__dirname, file), 'utf-8').replace(/^﻿/, '').trim();
  const lines = raw.split(/\r?\n/);
  if (!/^#\s+/.test(lines[0])) {
    throw new Error(`${file} must start with an H1 title`);
  }
  const title = lines[0].replace(/^#\s+/, '').trim();
  const body = lines.slice(1).join('\n').trim();
  return { title, body };
}

function countChinese(text) {
  return (text.match(/[一-鿿]/g) || []).length;
}

const en = [];
const zh = [];

for (const article of articles) {
  const enPost = readMarkdown(article.enFile);
  const zhPost = readMarkdown(article.zhFile);

  en.push({
    slug: article.slug,
    title: enPost.title,
    category: article.category,
    date: article.date,
    excerpt: article.excerpt,
    content: enPost.body,
  });

  zh.push({
    slug: article.slug,
    title_zh: zhPost.title,
    content_zh: zhPost.body,
  });

  const zhChars = countChinese(zhPost.body);
  if (zhChars < 120) {
    throw new Error(`${article.slug}: Chinese content too short (${zhChars} chars)`);
  }
  console.log(
    `${article.slug}: EN ${enPost.body.length} chars, ZH ${zhPost.body.length} chars (${zhChars} hanzi)`
  );
}

fs.writeFileSync(
  path.join(ROOT, 'data', 'new_blog_posts_batch6.json'),
  JSON.stringify(en, null, 2) + '\n',
  'utf-8'
);
fs.writeFileSync(
  path.join(ROOT, 'data', 'blog_zh_batch6.json'),
  JSON.stringify(zh, null, 2) + '\n',
  'utf-8'
);
console.log('Wrote data/new_blog_posts_batch6.json and data/blog_zh_batch6.json');
