/**
 * Weekly GitHub ranking refresh.
 *
 * Reads data/github_repos_seed.json (curated repos + editorial copy),
 * fetches public metadata from the GitHub REST API, appends a weekly star
 * snapshot, and writes data/github_rankings.json.
 *
 * Run: node scripts/github/refresh.js
 * Env: GITHUB_TOKEN (optional locally, provided by GitHub Actions)
 *
 * Uses curl rather than Node's fetch because the local Windows TLS stack
 * rejects GitHub's certificate chain in this environment.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = __dirname;
const repoRoot = path.join(root, '..', '..');
const seedPath = path.join(repoRoot, 'data', 'github_repos_seed.json');
const outPath = path.join(repoRoot, 'data', 'github_rankings.json');

const seed = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));
const previous = fs.existsSync(outPath)
  ? JSON.parse(fs.readFileSync(outPath, 'utf-8'))
  : { repos: [] };
const previousByRepo = new Map(previous.repos.map((r) => [r.repo.toLowerCase(), r]));

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

function curlJson(url) {
  const args = ['-sS', '--fail-with-body'];
  if (process.platform === 'win32') args.push('--ssl-no-revoke');
  args.push(
    '-H', 'Accept: application/vnd.github+json',
    '-H', 'X-GitHub-Api-Version: 2026-03-10',
    '-H', 'User-Agent: heyaihub-rankings'
  );
  if (token) args.push('-H', `Authorization: Bearer ${token}`);
  args.push(url);
  try {
    const raw = execFileSync('curl', args, { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 });
    return JSON.parse(raw);
  } catch (err) {
    const message = String(err.stderr || err.message).slice(0, 300);
    throw new Error(message);
  }
}

/** Difference in whole days between today and an ISO date (YYYY-MM-DD). */
function daysBetween(dateA, dateB) {
  return Math.floor((new Date(dateA + 'T00:00:00Z') - new Date(dateB + 'T00:00:00Z')) / 86400000);
}

function starDelta(history, stars, today) {
  if (!history || history.length < 2) return null;
  const target = new Date(today + 'T00:00:00Z');
  target.setUTCDate(target.getUTCDate() - 7);
  const targetStr = target.toISOString().slice(0, 10);
  let baseline = null;
  for (const point of history) {
    if (point.date <= targetStr && (!baseline || point.date > baseline.date)) baseline = point;
  }
  return baseline ? stars - baseline.stars : null;
}

const today = new Date().toISOString().slice(0, 10);
const categories = [
  { id: 'coding', name: 'AI Coding', name_zh: 'AI 编程' },
  { id: 'agents', name: 'AI Agents', name_zh: 'AI Agent' },
  { id: 'local-llm', name: 'Local LLM', name_zh: '本地大模型' },
  { id: 'rag', name: 'RAG & Knowledge', name_zh: 'RAG 与知识库' },
];

const repos = [];
let failures = 0;

for (const entry of seed) {
  const prev = previousByRepo.get(entry.repo.toLowerCase());
  let data;
  try {
    data = curlJson(`https://api.github.com/repos/${entry.repo}`);
  } catch (err) {
    failures++;
    console.warn(`WARN ${entry.repo}: ${err.message}`);
    if (prev) {
      // Keep the last good snapshot rather than dropping a row.
      repos.push({ ...prev, stale: true });
    }
    continue;
  }

  const history = Array.isArray(prev?.history) ? [...prev.history] : [];
  const last = history[history.length - 1];
  if (!last || daysBetween(today, last.date) >= 5) {
    history.push({ date: today, stars: data.stargazers_count });
  } else if (last && last.date === today) {
    last.stars = data.stargazers_count;
  }
  while (history.length > 16) history.shift();

  repos.push({
    repo: data.full_name,
    category: entry.category,
    name: entry.name,
    why_zh: entry.why_zh,
    why_en: entry.why_en,
    tags: entry.tags || [],
    stars: data.stargazers_count,
    forks: data.forks_count,
    language: data.language,
    license: data.license?.spdx_id || null,
    pushed_at: data.pushed_at,
    created_at: data.created_at,
    archived: !!data.archived,
    description: data.description,
    topics: data.topics || [],
    html_url: data.html_url,
    homepage: data.homepage || null,
    history,
    stars_7d: starDelta(history, data.stargazers_count, today),
    fetched_at: new Date().toISOString(),
  });
  console.log(`OK ${data.full_name} | ${data.stargazers_count} stars`);
}

if (repos.length === 0) {
  console.error('No repositories refreshed; leaving the previous snapshot untouched.');
  process.exit(1);
}

repos.sort((a, b) => b.stars - a.stars || a.repo.localeCompare(b.repo));
const categoryCounters = {};
repos.forEach((repo, index) => {
  repo.rank_overall = index + 1;
  categoryCounters[repo.category] = (categoryCounters[repo.category] || 0) + 1;
  repo.rank_category = categoryCounters[repo.category];
});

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

fs.writeFileSync(outPath, JSON.stringify(output, null, 2));
console.log(
  `Wrote ${repos.length} repos (${failures} failures), ` +
    `${output.stats.stars.toLocaleString()} total stars.`
);
if (failures > 0 && failures >= Math.ceil(seed.length / 2)) {
  console.error('Too many failures; treating the refresh as failed.');
  process.exit(1);
}
