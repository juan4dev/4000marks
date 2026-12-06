import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('the published page identifies 4000 Marks and shares its canonical URL', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? 'juan4dev/4000marks').toLowerCase().split('/');
  const expected = (process.env.SITE_URL ?? `https://${owner}.github.io/${repo}/`).replace(/\/?$/, '/');
  assert.match(html, /<title>4000 Marks \| Your Life in Weeks<\/title>/);
  assert.equal(html.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, ''), '4000 Marks');
  assert.match(html, /<meta name="description" content="[^"]+">/);
  assert.ok(html.includes(`<meta property="og:url" content="${canonical}">`));
  assert.equal(canonical, expected);
  assert.equal(image, new URL('4000-marks-social-preview.png', canonical).href);
  const preview = readFileSync('dist/4000-marks-social-preview.png');
  assert.equal(preview.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(preview.readUInt32BE(16), 1280);
  assert.equal(preview.readUInt32BE(20), 640);
  assert.doesNotMatch(readFileSync('dist/sw.js', 'utf8'), /4000-marks-social-preview\.png/);
  assert.doesNotMatch(html, /__SITE_URL__/);
});
