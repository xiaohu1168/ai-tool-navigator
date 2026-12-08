/**
 * One-off helper: verify candidate repositories and cache their metadata.
 * Uses curl because the local Windows Node TLS stack rejects GitHub's cert
 * chain (schannel revocation check).
 *
 * Run: node scripts/github/verify-candidates.js
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = __dirname;
const candidates = JSON.parse(fs.readFileSync(path.join(root, 'candidates.json'), 'utf-8'));

function curlJson(url) {
  const args = ['-sS', '--fail-with-body', '-H', 'Accept: application/vnd.github+json', '-H', 'User-Agent: heyaihub-research'];
  if (process.platform === 'win32') args.push('--ssl-no-revoke');
  args.push(url);
  try {
    const raw = execFileSync('curl', args, { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 });
    return JSON.parse(raw);
  } catch (err) {
    return { error: String(err.message).slice(0, 200) };
  }
}

const out = [];
for (const item of candidates) {
  const data = curlJson(`https://api.github.com/repos/${item.repo}`);
  if (data.error || data.message) {
    console.log(`FAIL ${item.repo}: ${data.error || data.message}`);
    out.push({ ...item, ok: false, error: data.message || data.error });
    continue;
  }
  out.push({
    repo: data.full_name,
    category: item.category,
    ok: true,
    stars: data.stargazers_count,
    forks: data.forks_count,
    language: data.language,
    license: data.license?.spdx_id || null,
    pushed_at: data.pushed_at,
    created_at: data.created_at,
    archived: data.archived,
    description: data.description,
    topics: data.topics || [],
    html_url: data.html_url,
    homepage: data.homepage || null,
  });
  console.log(`OK ${data.full_name} | ${data.stargazers_count} | ${data.language} | ${data.license?.spdx_id} | ${data.pushed_at}`);
}

fs.writeFileSync(path.join(root, 'verified.json'), JSON.stringify(out, null, 2));
console.log(`\nSaved ${out.filter((x) => x.ok).length}/${out.length} verified repos.`);
