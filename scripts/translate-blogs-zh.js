/**
 * 批量翻译博客文章为中文，写入 Prisma 数据库的 title_zh / content_zh 字段。
 *
 * 用法：
 *   node scripts/translate-blogs-zh.js            # 翻译所有未翻译的文章
 *   node scripts/translate-blogs-zh.js --dry      # 预览，不写数据库
 *   node scripts/translate-blogs-zh.js --limit 5 # 只翻译 5 篇（测试用）
 *
 * 需要环境变量：
 *   ANTHROPIC_API_KEY — Claude API key
 */

const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

// Load .env.local for ANTHROPIC_API_KEY and DATABASE_URL
try {
  const envLocal = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf-8');
  for (const line of envLocal.split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch { /* .env.local not found */ }

const prisma = new PrismaClient();
const DRY_RUN = process.argv.includes('--dry');
const LIMIT = parseInt(process.argv.find(a => a.startsWith('--limit'))?.split('=')[1] || process.argv[process.argv.indexOf('--limit') + 1] || '0');

const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = 'claude-sonnet-4-20250514';

function callClaude(prompt, maxTokens = 8000) {
  return new Promise((resolve, reject) => {
    fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: maxTokens,
        messages: [{ role: 'user', content: prompt }],
      }),
    })
      .then(res => {
        if (!res.ok) return res.text().then(t => reject(new Error(`API ${res.status}: ${t}`)));
        return res.json();
      })
      .then(data => {
        const text = data.content?.[0]?.text || '';
        resolve(text.trim());
      })
      .catch(reject);
  });
}

const TRANSLATE_PROMPT = `你是专业中英翻译，负责将英文科技博客翻译成中文。

规则：
1. 标题翻译成自然、地道的中文（不是逐字翻译）
2. 正文保留所有 Markdown 格式（## 标题、列表、表格、代码块、链接）
3. 工具名、产品名、人名保留英文（如 "Cursor"、"ChatGPT"、"Claude"）
4. 语气：专业但不僵硬，像技术博客作者写的中文，避免翻译腔
5. 不要添加原文没有的内容，不要删减
6. 输出格式：第一行是中文标题，空一行后是中文正文

请直接输出翻译结果，不要加任何解释或前缀。`;

async function translateOne(post) {
  const prompt = `${TRANSLATE_PROMPT}

【英文标题】
${post.title}

【英文正文】
${post.content}`;

  const result = await callClaude(prompt, Math.min(8000, Math.ceil(post.content.length * 2.5)));

  // Split title from body
  const firstNewline = result.indexOf('\n');
  const titleZh = firstNewline > 0 ? result.slice(0, firstNewline).trim() : result.slice(0, 80).trim();
  const contentZh = firstNewline > 0 ? result.slice(firstNewline + 1).trim() : result;

  return { titleZh, contentZh };
}

async function main() {
  if (!API_KEY) {
    console.error('ERROR: 请设置 ANTHROPIC_API_KEY 环境变量');
    process.exit(1);
  }

  const where = {};
  if (LIMIT > 0) where._count = {}; // handled below

  // Find posts without translation
  let posts = await prisma.blogPost.findMany({
    where: { title_zh: null },
    orderBy: { date: 'desc' },
    select: { id, slug, title, content },
  });

  if (LIMIT > 0) posts = posts.slice(0, LIMIT);

  console.log(`找到 ${posts.length} 篇未翻译文章${DRY_RUN ? '（预览模式）' : ''}`);

  let success = 0;
  let failed = 0;

  for (const post of posts) {
    try {
      process.stdout.write(`翻译中: ${post.title.slice(0, 50)}... `);
      const { titleZh, contentZh } = await translateOne(post);

      if (DRY_RUN) {
        console.log(`[DRY] 标题: ${titleZh.slice(0, 60)}`);
      } else {
        await prisma.blogPost.update({
          where: { id: post.id },
          data: { title_zh: titleZh, content_zh: contentZh },
        });
        console.log(`OK (${contentZh.length} chars)`);
      }
      success++;
    } catch (err) {
      console.log(`FAILED: ${err.message}`);
      failed++;
    }

    // Rate limit: 1s between calls
    await new Promise(r => setTimeout(r, 1000));
  }

  console.log(`\n完成: ${success} 成功, ${failed} 失败`);
  await prisma.$disconnect();
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
