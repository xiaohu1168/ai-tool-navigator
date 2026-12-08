/**
 * Export untranslated blog posts and tools to plain Markdown files so they can
 * be translated without JSON-escaping issues.
 *
 * Run: node scripts/temp_translations/export.js
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env.local') });
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const root = path.join(__dirname);
const enDir = path.join(root, 'en');
const zhDir = path.join(root, 'zh');
fs.mkdirSync(enDir, { recursive: true });
fs.mkdirSync(zhDir, { recursive: true });

async function main() {
  const posts = await prisma.blogPost.findMany({
    where: { OR: [{ title_zh: null }, { content_zh: null }] },
    orderBy: { date: 'desc' },
    select: { slug: true, title: true, content: true },
  });

  for (const post of posts) {
    const body = `# ${post.title}\n\n${post.content}\n`;
    fs.writeFileSync(path.join(enDir, `${post.slug}.md`), body, 'utf-8');
  }

  const tools = await prisma.tool.findMany({
    where: { description_zh: null },
    select: { slug: true, name: true, description: true, for_whom: true, not_for: true },
  });

  fs.writeFileSync(
    path.join(root, 'manifest.json'),
    JSON.stringify({ posts, tools }, null, 2),
    'utf-8'
  );

  console.log(`Exported ${posts.length} posts to ${enDir}`);
  console.log(`Exported ${tools.length} tools to manifest.json`);
  console.log('Slugs:');
  for (const post of posts) console.log(`  ${post.slug} (${post.content.length} chars)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
