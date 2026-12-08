/**
 * Build static SVG charts for the GitHub ranking articles.
 * Input:  data/github_rankings.json
 * Output: public/images/github/*.svg
 *
 * Run: node scripts/github/build-charts.js
 * Called by the weekly refresh workflow after data/github_rankings.json updates.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data', 'github_rankings.json');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'github');

const INK = '#191919';
const INK_2 = '#666666';
const GRID = '#e7e7e7';
const SERIES = '#257de0';
const SURFACE = '#ffffff';
const BORDER = 'rgba(11,11,11,0.10)';
const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatStars(stars, isZh) {
  if (isZh) {
    if (stars >= 10000) return `${(stars / 10000).toFixed(1)}万`;
    if (stars >= 1000) return `${(stars / 1000).toFixed(1)}k`;
    return String(stars);
  }
  if (stars >= 100000) return `${Math.round(stars / 1000)}k`;
  if (stars >= 10000) return `${(stars / 1000).toFixed(1)}k`;
  if (stars >= 1000) return `${(stars / 1000).toFixed(2)}k`;
  return String(stars);
}

function formatDate(iso, isZh) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return isZh
    ? `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`
    : d.toLocaleDateString('en-US', {
        timeZone: 'UTC',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
}

/** Rounded value-end bar path, square at baseline (x). */
function barPath(x, y, w, h, r = 4) {
  if (w <= 0) return '';
  const rr = Math.min(r, w, h / 2);
  return [
    `M ${x} ${y}`,
    `H ${x + w - rr}`,
    `Q ${x + w} ${y} ${x + w} ${y + rr}`,
    `V ${y + h - rr}`,
    `Q ${x + w} ${y + h} ${x + w - rr} ${y + h}`,
    `H ${x}`,
    'Z',
  ].join(' ');
}

function barChart({ title, subtitle, rows, isZh, valueSuffix, rowHeight = 30, barHeight = 14, labelWidth = 220 }) {
  const width = 880;
  const marginX = 24;
  const titleY = 36;
  const subtitleY = 56;
  const chartTop = 84;
  const height = chartTop + rows.length * rowHeight + 18;
  const plotLeft = marginX + labelWidth;
  const plotRight = width - marginX - 92;
  const plotWidth = plotRight - plotLeft;
  const max = Math.max(...rows.map((r) => r.value), 1);

  const bars = rows
    .map((row, i) => {
      const y = chartTop + i * rowHeight;
      const barY = y + (rowHeight - barHeight) / 2;
      const w = Math.max(2, (row.value / max) * plotWidth);
      const value = formatStars(row.value, isZh) + (valueSuffix || '');
      const detail = row.detail
        ? `<text x="${marginX}" y="${y + rowHeight / 2 + 11}" font-size="10.5" fill="${INK_2}" font-family="${FONT}">${esc(row.detail)}</text>`
        : '';
      return `
    <g>
      <text x="${marginX}" y="${y + rowHeight / 2 - 2}" font-size="12.5" font-weight="500" fill="${INK}" font-family="${FONT}">${esc(row.label)}</text>
      ${detail}
      <path d="${barPath(plotLeft, barY, w, barHeight)}" fill="${SERIES}"/>
      <text x="${plotLeft + w + 10}" y="${y + rowHeight / 2 + 4.5}" font-size="12" fill="${INK}" font-variant-numeric="tabular-nums" font-family="${FONT}">${esc(value)}</text>
    </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="12" fill="${SURFACE}" stroke="${BORDER}"/>
  <text x="${marginX}" y="${titleY}" font-family="${FONT}" font-size="17" font-weight="700" fill="${INK}">${esc(title)}</text>
  <text x="${marginX}" y="${subtitleY}" font-family="${FONT}" font-size="11.5" fill="${INK_2}">${esc(subtitle)}</text>
  <line x1="${marginX}" y1="${chartTop - 10}" x2="${width - marginX}" y2="${chartTop - 10}" stroke="${GRID}" stroke-width="1"/>
  <g font-family="${FONT}">
${bars}
  </g>
</svg>
`;
}

function build() {
  const rankings = JSON.parse(fs.readFileSync(DATA, 'utf-8'));
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const top = [...rankings.repos].sort((a, b) => b.stars - a.stars).slice(0, 12);
  const coding = rankings.repos
    .filter((r) => r.category === 'coding')
    .sort((a, b) => b.stars - a.stars);

  const categoryRows = rankings.categories.map((cat) => {
    const items = rankings.repos.filter((r) => r.category === cat.id);
    return {
      id: cat.id,
      name: cat.name,
      nameZh: cat.name_zh,
      total: items.reduce((sum, r) => sum + r.stars, 0),
      count: items.length,
    };
  });

  const dateZh = formatDate(rankings.generated_at, true);
  const dateEn = formatDate(rankings.generated_at, false);

  const files = {};

  for (const isZh of [true, false]) {
    const lang = isZh ? 'zh' : 'en';
    const topRows = top.map((r) => ({
      label: r.name,
      value: r.stars,
      detail: r.repo,
    }));
    files[`top-repos-${lang}.svg`] = barChart({
      title: isZh
        ? 'GitHub 上 star 最多的 12 个 AI 开源项目'
        : 'The 12 most-starred AI open-source projects on GitHub',
      subtitle: isZh
        ? `按 GitHub star 总数排名 · 快照日期 ${dateZh}`
        : `Ranked by total GitHub stars · Snapshot ${dateEn}`,
      rows: topRows,
      isZh,
      rowHeight: 32,
    });

    const catRows = [...categoryRows]
      .sort((a, b) => b.total - a.total)
      .map((c) => ({
        label: isZh ? c.nameZh : c.name,
        value: c.total,
        detail: isZh ? `${c.count} 个项目` : `${c.count} projects`,
      }));
    files[`categories-${lang}.svg`] = barChart({
      title: isZh
        ? '四个分类的 star 总量'
        : 'Total stars by category',
      subtitle: isZh
        ? `本榜收录项目的 star 合计 · ${dateZh}`
        : `Combined stars of the projects tracked here · ${dateEn}`,
      rows: catRows,
      isZh,
      rowHeight: 48,
      barHeight: 18,
      labelWidth: 190,
    });

    const codingRows = coding.map((r) => ({
      label: r.name,
      value: r.stars,
      detail: r.repo,
    }));
    files[`coding-repos-${lang}.svg`] = barChart({
      title: isZh
        ? 'AI 编程类：10 个开源项目的 star 对比'
        : 'AI coding: stars across 10 open-source projects',
      subtitle: isZh
        ? `按 star 总数排序 · 快照日期 ${dateZh}`
        : `Sorted by total stars · Snapshot ${dateEn}`,
      rows: codingRows,
      isZh,
      rowHeight: 32,
    });
  }

  for (const [name, svg] of Object.entries(files)) {
    fs.writeFileSync(path.join(OUT_DIR, name), svg, 'utf-8');
    console.log(`[charts] wrote public/images/github/${name}`);
  }
  return Object.keys(files);
}

if (require.main === module) {
  build();
}

module.exports = { build };
