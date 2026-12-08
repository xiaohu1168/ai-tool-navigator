/**
 * Convert scripts/temp_translations/zh/*.md into data/blog_zh_batch5.json.
 * Each Markdown file starts with "# Chinese title" followed by the body.
 *
 * Run: node scripts/temp_translations/build-batch5.js
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const zhDir = path.join(root, 'zh');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf-8'));
const targetSlugs = new Set(manifest.posts.map((p) => p.slug));

const entries = [];
const problems = [];

for (const slug of targetSlugs) {
  const file = path.join(zhDir, `${slug}.md`);
  if (!fs.existsSync(file)) {
    problems.push(`${slug}: missing translation file`);
    continue;
  }
  const raw = fs.readFileSync(file, 'utf-8').replace(/^﻿/, '').trim();
  if (!raw.startsWith('# ')) {
    problems.push(`${slug}: first line is not "# title"`);
    continue;
  }
  const newline = raw.indexOf('\n');
  const titleZh = raw.slice(2, newline > 0 ? newline : raw.length).trim();
  let contentZh = newline > 0 ? raw.slice(newline + 1).trim() : '';
  // Strip a stray opening code fence if the translator wrapped the article.
  contentZh = contentZh.replace(/^```(?:markdown|md)?\s*\n/i, '').replace(/\n```\s*$/, '').trim();

  const zhChars = (contentZh.match(/[一-鿿]/g) || []).length;
  if (!titleZh || zhChars < 120) {
    problems.push(`${slug}: suspiciously short translation (${zhChars} Chinese chars)`);
    continue;
  }

  entries.push({ slug, title_zh: titleZh, content_zh: contentZh });
  console.log(`${slug}: ${titleZh} (${zhChars} Chinese chars)`);
}

if (problems.length) {
  console.error('\nProblems:');
  for (const p of problems) console.error(' - ' + p);
  process.exitCode = 1;
}

if (entries.length) {
  const out = path.join(root, '..', '..', 'data', 'blog_zh_batch5.json');
  fs.writeFileSync(out, JSON.stringify(entries, null, 2), 'utf-8');
  console.log(`\nWrote ${entries.length} entries to ${out}`);
} else {
  console.error('\nNo entries written.');
  process.exitCode = 1;
}
