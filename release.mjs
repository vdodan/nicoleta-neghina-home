// Build, commit dist, push, and print the pinned jsDelivr URL for Squarespace block A.
// jsDelivr @main is unreliable (stale for hours, 7-day browser cache), so block A always loads a commit-pinned URL.
// Usage: node release.mjs "commit message"
import { execSync as x } from 'node:child_process';
const msg = process.argv[2]; if (!msg) { console.error('usage: node release.mjs "message"'); process.exit(1); }
x('node build.mjs', { stdio: 'inherit' });
x('git add src dist build.mjs release.mjs README.md preview');
try { x(`git commit -q -m ${JSON.stringify(msg + '\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>')}`); } catch { console.log('(nothing new to commit)'); }
x('git push -q');
const sha = x('git rev-parse HEAD').toString().trim();
const url = `https://cdn.jsdelivr.net/gh/vdodan/nicoleta-neghina-home@${sha}/dist/nn-home.js`;
const r = await fetch(url); console.log(r.status, url);
console.log(`\nBlock A:\n<div data-nn-mount="a"></div>\n<script src="${url}"></script>`);
