/**
 * 将 tools_zh_merged.json 中的工具翻译同步到数据库的 description_zh 字段。
 * 运行：node scripts/sync-tools-zh.js
 */

const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

// Load .env.local
try {
  const envLocal = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf-8');
  for (const line of envLocal.split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch { /* no .env.local */ }

const prisma = new PrismaClient();

async function main() {
  const filepath = path.join(__dirname, '..', 'data', 'tools_zh_merged.json');
  if (!fs.existsSync(filepath)) {
    console.error('tools_zh_merged.json not found. Run translation agents first.');
    process.exit(1);
  }

  const translations = JSON.parse(fs.readFileSync(filepath, 'utf-8'));
  console.log(`[SYNC] ${translations.length} tool translations`);

  let updated = 0, missed = 0;

  for (const { slug, description_zh, for_whom_zh, not_for_zh } of translations) {
    const data = {};
    if (description_zh) data.description_zh = description_zh;
    if (Object.keys(data).length === 0) continue;

    const result = await prisma.tool.updateMany({
      where: { slug },
      data,
    });

    if (result.count > 0) {
      updated++;
    } else {
      missed++;
      if (missed <= 5) console.log(`  [MISS] ${slug}`);
    }
  }

  console.log(`\nDone. Updated: ${updated}, Not found in DB: ${missed}`);
  await prisma.$disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
