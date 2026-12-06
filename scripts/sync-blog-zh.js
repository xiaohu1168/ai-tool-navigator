/**
 * 将本地翻译好的 blog_zh_*.json 文件同步到数据库的 title_zh / content_zh 字段。
 * 运行：node scripts/sync-blog-zh.js
 */

const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const zhFiles = [
  'blog_zh_batch1.json',
  'blog_zh_batch2.json',
  'blog_zh_batch3.json',
  'blog_zh_batch4.json',
];

async function main() {
  let totalUpdated = 0;

  for (const filename of zhFiles) {
    const filepath = path.join(__dirname, '..', 'data', filename);
    if (!fs.existsSync(filepath)) {
      console.log(`[SKIP] ${filename} not found`);
      continue;
    }

    const translations = JSON.parse(fs.readFileSync(filepath, 'utf-8'));
    console.log(`[SYNC] ${filename}: ${translations.length} translations`);

    for (const { slug, title_zh, content_zh } of translations) {
      if (!title_zh || !content_zh) continue;

      const result = await prisma.blogPost.updateMany({
        where: { slug },
        data: { title_zh, content_zh },
      });

      if (result.count > 0) {
        totalUpdated++;
        console.log(`  [OK]  ${slug}  (${content_zh.length} chars)`);
      } else {
        console.log(`  [MISS] ${slug} — not found in DB`);
      }
    }
  }

  console.log(`\nDone. Updated ${totalUpdated} blog posts.`);
  await prisma.$disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
