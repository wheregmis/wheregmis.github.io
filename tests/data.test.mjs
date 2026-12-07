import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { featured, library, privateThemes, experience } from '../src/data.js';
import { summarize } from '../scripts/update-stats.mjs';
import stats from '../src/github-stats.json' with { type: 'json' };

test('projects and experience have complete content and https destinations', () => {
  assert.equal(new Set(experience.map(job => job.company)).size, experience.length);
  for (const job of experience) assert.ok(job.company && job.role && job.date && job.description && job.tags.length);
  for (const item of [...featured, ...library]) {
    assert.ok(item.title && item.description && item.tags.length, item.repo);
    for (const href of [item.href, ...(item.links || []).map(link => link.href)]) assert.equal(new URL(href).protocol, 'https:');
  }
  assert.equal(new Set([...featured, ...library].map(item => item.repo)).size, featured.length + library.length);
});

test('private work is described by theme only', () => {
  for (const theme of privateThemes) {
    assert.deepEqual(Object.keys(theme).sort(), ['description', 'stack', 'title']);
    assert.ok(!/github\.com|https?:/.test(JSON.stringify(theme)));
  }
});

test('stats snapshot covers the showcased crates and excludes private and forked repositories', () => {
  assert.ok(stats.publicRepos > 0 && stats.stars > 0 && stats.languages.length > 0);
  for (const item of featured) if (item.crate) assert.ok(stats.crates.some(crate => crate.name === item.crate), item.crate);
  const repo = (name, extra) => ({ name, private: false, fork: false, language: 'Rust', stargazers_count: 3, forks_count: 1, pushed_at: '2026-11-01T00:00:00Z', created_at: '2024-01-01T00:00:00Z', description: null, ...extra });
  const summary = summarize([repo('open'), repo('secret', { private: true }), repo('forked', { fork: true })], [], new Date('2026-12-01T00:00:00Z'));
  assert.equal(summary.publicRepos, 1);
  assert.equal(summary.stars, 3);
  assert.deepEqual(summary.recent.map(item => item.name), ['open']);
  assert.ok(!JSON.stringify(summary).includes('secret'));
});

test('original portfolio backup matches its verified manifest', () => {
  const folder = new URL('../backup/portfolio-before-react-2026-09-10/', import.meta.url);
  const manifest = JSON.parse(readFileSync(new URL('BACKUP-MANIFEST.json', folder)));
  for (const [file, hash] of Object.entries(manifest)) {
    assert.equal(createHash('sha256').update(readFileSync(new URL(file, folder))).digest('hex'), hash, file);
  }
});
