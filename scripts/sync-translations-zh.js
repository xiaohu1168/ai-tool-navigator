/**
 * Fill missing Chinese translations from the data/*.json translation files.
 *
 * Used by seed_db3.js during deployment so new blog posts and tools get their
 * Chinese content without touching rows that already have a translation.
 *
 * Run manually:
 *   node scripts/sync-translations-zh.js            # fill missing only
 *   node scripts/sync-translations-zh.js --force    # overwrite existing
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function readJson(file) {
  const raw = fs.readFileSync(path.join(DATA_DIR, file), 'utf-8').replace(/^﻿/, '');
  return JSON.parse(raw);
}

function blogTranslationFiles() {
  return fs
    .readdirSync(DATA_DIR)
    .filter((name) => /^blog_zh_batch\d+\.json$/.test(name))
    .sort();
}

async function syncTranslations(prisma, { force = false } = {}) {
  let blogUpdated = 0;
  let blogSkipped = 0;
  let toolUpdated = 0;
  let toolSkipped = 0;
  let missing = 0;

  for (const file of blogTranslationFiles()) {
    let entries;
    try {
      entries = readJson(file);
    } catch (err) {
      console.warn(`[translations] skipped ${file}: ${err.message}`);
      continue;
    }

    for (const entry of entries) {
      if (!entry.slug || !entry.title_zh || !entry.content_zh) {
        missing++;
        continue;
      }
      const post = await prisma.blogPost.findUnique({
        where: { slug: entry.slug },
        select: { id: true, title_zh: true, content_zh: true },
      });
      if (!post) continue;
      if (!force && post.title_zh && post.content_zh) {
        blogSkipped++;
        continue;
      }
      await prisma.blogPost.update({
        where: { id: post.id },
        data: { title_zh: entry.title_zh, content_zh: entry.content_zh },
      });
      blogUpdated++;
    }
  }

  const toolFiles = ['tools_zh_merged.json', 'tool_translations_zh.json'];
  for (const file of toolFiles) {
    let entries;
    try {
      entries = readJson(file);
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (!entry.slug || !entry.description_zh) {
        missing++;
        continue;
      }
      const tool = await prisma.tool.findUnique({
        where: { slug: entry.slug },
        select: { id: true, description_zh: true },
      });
      if (!tool) continue;
      if (!force && tool.description_zh) {
        toolSkipped++;
        continue;
      }
      await prisma.tool.update({
        where: { id: tool.id },
        data: { description_zh: entry.description_zh },
      });
      toolUpdated++;
    }
  }

  const summary = {
    blogUpdated,
    blogSkipped,
    toolUpdated,
    toolSkipped,
    invalid: missing,
  };
  console.log(
    `[translations] blogs +${blogUpdated} (${blogSkipped} already translated), ` +
      `tools +${toolUpdated} (${toolSkipped} already translated)` +
      (missing ? `, ${missing} invalid entries` : '')
  );
  return summary;
}

module.exports = { syncTranslations };

if (require.main === module) {
  try {
    const envLocal = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf-8');
    for (const line of envLocal.split('\n')) {
      const m = line.match(/^([A-Z_]+)=(.*)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch { /* ignore */ }

  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  syncTranslations(prisma, { force: process.argv.includes('--force') })
    .catch((err) => {
      console.error(err);
      process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
}
