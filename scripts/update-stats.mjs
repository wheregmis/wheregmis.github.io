// Refreshes src/github-stats.json from public GitHub and crates.io data.
// Usage: node scripts/update-stats.mjs            (fetches from the public APIs)
//        node scripts/update-stats.mjs a.json ... (reads saved API responses instead)
// Only public, non-fork repositories are counted. On any failure the existing
// snapshot is left untouched so a build never breaks because an API is down.
import { readFileSync, writeFileSync } from 'node:fs';

const USER = 'wheregmis';
const CRATES = ['dioxus-motion', 'dioxus-motion-transitions-macro', 'dioxus-provider', 'doko-rs'];
const OUT = new URL('../src/github-stats.json', import.meta.url);
const headers = { 'User-Agent': 'portfolio-stats', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function getJson(url, init) {
  const response = await fetch(url, init);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}

async function fetchRepos() {
  const repos = [];
  for (let page = 1; page <= 10; page += 1) {
    const batch = await getJson(`https://api.github.com/users/${USER}/repos?type=owner&per_page=100&page=${page}`, { headers });
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

async function fetchCrates() {
  const crates = [];
  for (const name of CRATES) {
    const { crate } = await getJson(`https://crates.io/api/v1/crates/${name}`, { headers: { 'User-Agent': headers['User-Agent'] } });
    crates.push({ name: crate.name, downloads: crate.downloads, recentDownloads: crate.recent_downloads, version: crate.max_version });
  }
  return crates;
}

export function summarize(allRepos, crates, now = new Date()) {
  // Never let anything private or forked into the published snapshot.
  const repos = allRepos.filter(repo => !repo.private && !repo.fork);
  const languages = {};
  for (const repo of repos) if (repo.language) languages[repo.language] = (languages[repo.language] || 0) + 1;
  const yearAgo = new Date(now); yearAgo.setFullYear(now.getFullYear() - 1);
  const byPush = [...repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
  return {
    generatedAt: now.toISOString().slice(0, 10),
    user: USER,
    publicRepos: repos.length,
    stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0),
    activeLastYear: repos.filter(repo => new Date(repo.pushed_at) >= yearAgo).length,
    since: repos.reduce((min, repo) => (repo.created_at < min ? repo.created_at : min), now.toISOString()).slice(0, 4),
    languages: Object.entries(languages).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count })),
    crateDownloads: crates.reduce((sum, crate) => sum + crate.downloads, 0),
    crates,
    repoStars: Object.fromEntries(repos.filter(repo => repo.stargazers_count > 0).map(repo => [repo.name, repo.stargazers_count])),
    recent: byPush.slice(0, 8).map(repo => ({ name: repo.name, language: repo.language, pushedAt: repo.pushed_at.slice(0, 10), stars: repo.stargazers_count, description: repo.description || '' })),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    const files = process.argv.slice(2);
    const repos = files.length
      ? files.flatMap(file => { const data = JSON.parse(readFileSync(file, 'utf8')); return data.items || data; })
      : await fetchRepos();
    const stats = summarize(repos, await fetchCrates());
    if (!stats.publicRepos) throw new Error('no public repositories returned');
    writeFileSync(OUT, `${JSON.stringify(stats, null, 2)}\n`);
    console.log(`Updated stats: ${stats.publicRepos} repos, ${stats.stars} stars, ${stats.crateDownloads} crate downloads.`);
  } catch (error) {
    console.warn(`Keeping the existing stats snapshot: ${error.message}`);
  }
}
