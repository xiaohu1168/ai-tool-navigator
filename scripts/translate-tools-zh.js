/**
 * 批量翻译工具描述为中文，写入 Prisma 数据库的 description_zh 字段。
 *
 * 用法：
 *   node scripts/translate-tools-zh.js            # 翻译所有未翻译的工具
 *   node scripts/translate-tools-zh.js --dry      # 预览
 *   node scripts/translate-tools-zh.js --limit 10 # 只翻译 10 个（测试）
 *
 * 需要环境变量：
 *   ANTHROPIC_API_KEY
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
const LIMIT_ARG = process.argv.find(a => a === '--limit' ? true : a.startsWith('--limit='));
const LIMIT = LIMIT_ARG?.split('=')[1] ? parseInt(LIMIT_ARG.split('=')[1]) : (process.argv.includes('--limit') ? parseInt(process.argv[process.argv.indexOf('--limit') + 1]) : 0);

const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = 'claude-sonnet-4-20250514';

async function callClaude(prompt, maxTokens = 2000) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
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
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  const data = await res.json();
  return data.content?.[0]?.text?.trim() || '';
}

async function translateTool(tool) {
  const prompt = `将以下英文工具描述翻译成简洁专业的中文。
要求：
- 保留产品名、公司名英文
- 语气：科技媒体风格，简洁直接
- 不要添加原文没有的信息
- 只输出翻译结果，不要加解释

【工具名】${tool.name}
【英文描述】${tool.description}
【适用人群】${tool.for_whom}
【不适用】${tool.not_for}

请翻译 description、for_whom、not_for 三个字段，用 JSON 格式输出：
{"description_zh": "...", "for_whom_zh": "...", "not_for_zh": "..."}`;

  const raw = await callClaude(prompt, 1500);
  // Extract JSON
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('No JSON in response');
  return JSON.parse(match[0]);
}

async function main() {
  if (!API_KEY) {
    console.error('ERROR: 请设置 ANTHROPIC_API_KEY');
    process.exit(1);
  }

  let tools = await prisma.tool.findMany({
    where: { description_zh: null },
    select: { id, slug, name, description, for_whom, not_for },
  });

  if (LIMIT > 0) tools = tools.slice(0, LIMIT);

  console.log(`找到 ${tools.length} 个未翻译工具${DRY_RUN ? '（预览）' : ''}`);

  let success = 0, failed = 0;
  for (const tool of tools) {
    try {
      process.stdout.write(`${tool.name.padEnd(30)} ... `);
      const result = await translateTool(tool);

      if (DRY_RUN) {
        console.log(`[DRY] ${result.description_zh?.slice(0, 50) || ''}`);
      } else {
        await prisma.tool.update({
          where: { id: tool.id },
          data: { description_zh: result.description_zh || null },
        });
        console.log('OK');
      }
      success++;
    } catch (err) {
      console.log(`FAIL: ${err.message}`);
      failed++;
    }
    await new Promise(r => setTimeout(r, 800));
  }

  console.log(`\n完成: ${success} 成功, ${failed} 失败`);
  await prisma.$disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
