/**
 * Build the initial data/github_rankings.json from the verified metadata cache.
 * Used once (or when the GitHub API quota is exhausted locally). The weekly
 * refresh uses refresh.js instead.
 *
 * Run: node scripts/github/build-snapshot.js
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const repoRoot = path.join(root, '..', '..');
const seed = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data', 'github_repos_seed.json'), 'utf-8'));
const verified = JSON.parse(fs.readFileSync(path.join(root, 'verified.json'), 'utf-8'));

const byRepo = new Map(verified.filter((v) => v.ok).map((v) => [v.repo.toLowerCase(), v]));
const today = new Date().toISOString().slice(0, 10);

const missing = [];
const repos = [];

for (const entry of seed) {
  const meta = byRepo.get(entry.repo.toLowerCase());
  if (!meta) {
    missing.push(entry.repo);
    continue;
  }
  repos.push({
    repo: meta.repo,
    category: entry.category,
    name: entry.name,
    why_zh: entry.why_zh,
    why_en: entry.why_en,
    tags: entry.tags || [],
    stars: meta.stars,
    forks: meta.forks,
    language: meta.language,
    license: meta.license,
    pushed_at: meta.pushed_at,
    created_at: meta.created_at,
    archived: !!meta.archived,
    description: meta.description,
    topics: meta.topics || [],
    html_url: meta.html_url,
    homepage: meta.homepage || null,
    history: [{ date: today, stars: meta.stars }],
    stars_7d: null,
  });
}

if (missing.length) {
  console.error('Missing metadata for:', missing.join(', '));
  process.exitCode = 1;
}

repos.sort((a, b) => b.stars - a.stars || a.repo.localeCompare(b.repo));
const categoryCounters = {};
repos.forEach((repo, index) => {
  repo.rank_overall = index + 1;
  categoryCounters[repo.category] = (categoryCounters[repo.category] || 0) + 1;
  repo.rank_category = categoryCounters[repo.category];
});

const categories = [
  { id: 'coding', name: 'AI Coding', name_zh: 'AI 编程' },
  { id: 'agents', name: 'AI Agents', name_zh: 'AI Agent' },
  { id: 'local-llm', name: 'Local LLM', name_zh: '本地大模型' },
  { id: 'rag', name: 'RAG & Knowledge', name_zh: 'RAG 与知识库' },
];

const output = {
  generated_at: new Date().toISOString(),
  source: 'GitHub REST API',
  categories,
  stats: {
    repos: repos.length,
    stars: repos.reduce((sum, r) => sum + r.stars, 0),
  },
  repos,
};

fs.writeFileSync(path.join(repoRoot, 'data', 'github_rankings.json'), JSON.stringify(output, null, 2));
console.log(`Wrote ${repos.length} repos, ${output.stats.stars.toLocaleString()} total stars.`);
for (const category of categories) {
  const count = repos.filter((r) => r.category === category.id).length;
  console.log(`  ${category.id}: ${count}`);
}
