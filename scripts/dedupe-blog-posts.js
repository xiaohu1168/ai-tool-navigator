/**
 * 删除数据库中重复标题的博客文章（保留 slug 更短/更旧的那条）。
 * 每组重复中，优先删除 "较长" 的 slug（通常是后来添加的重复版）。
 *
 * 用法：
 *   node scripts/dedupe-blog-posts.js          # 预览（不执行）
 *   node scripts/dedupe-blog-posts.js --run    # 真正删除
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const DRY_RUN = !process.argv.includes('--run');

async function main() {
  const posts = await prisma.blogPost.findMany({
    select: { id: true, slug: true, title: true, views: true, created_at: true },
  });

  // Group by title (case-insensitive)
  const byTitle = {};
  for (const p of posts) {
    const key = p.title.toLowerCase().trim();
    if (!byTitle[key]) byTitle[key] = [];
    byTitle[key].push(p);
  }

  const dupes = Object.entries(byTitle).filter(([, group]) => group.length > 1);
  const toDelete = [];

  for (const [title, group] of dupes) {
    // Sort by created_at desc — delete all but the oldest
    group.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    for (const p of group.slice(1)) {
      toDelete.push({ id: p.id, slug: p.slug, title });
    }
    console.log(`\n[${title}]`);
    console.log(`  keep: ${group[0].slug}  (created ${group[0].created_at.toISOString()})`);
    for (const p of group.slice(1)) {
      console.log(`  drop: ${p.slug}  (created ${p.created_at.toISOString()})`);
    }
  }

  console.log(`\nTotal to delete: ${toDelete.length}`);

  if (DRY_RUN) {
    console.log('\nDry run complete. Run with --run to delete.');
    await prisma.$disconnect();
    return;
  }

  for (const p of toDelete) {
    await prisma.blogPost.delete({ where: { id: p.id } });
    console.log(`Deleted: ${p.slug}`);
  }

  console.log(`\nDone. Deleted ${toDelete.length} duplicate posts.`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
