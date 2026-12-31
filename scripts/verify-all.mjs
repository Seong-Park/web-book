#!/usr/bin/env node
/**
 * Integrated End-to-End Web-Book Verifier (scripts/verify-all.mjs)
 * Implements Principle #4 (Self-Verification Gate):
 *   1. Full library schema & zero-raster validation (scripts/validate.mjs)
 *   2. Security static scan (XSS vectors & credential leaks per docs/SECURITY.md)
 *   3. Prose & anti-translationese audit via webbook_cli.py (--slug <slug> or --recent <N>)
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
let targetSlug = null;
let recentCount = 11;
let skipProse = false;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--slug' && args[i + 1]) targetSlug = args[++i];
  else if (args[i] === '--recent' && args[i + 1]) recentCount = Number(args[++i]);
  else if (args[i] === '--skip-prose') skipProse = true;
}

const failures = [];

function runStep(title, fn) {
  console.log(`\n=== [VERIFY] ${title} ===`);
  fn();
}

// 1. Schema & Zero-Raster Validation
runStep('1. Library Schema & Zero-Raster Validation (validate.mjs)', () => {
  const res = spawnSync(process.execPath, [path.join(ROOT, 'scripts/validate.mjs')], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  if (res.stdout) process.stdout.write(res.stdout);
  if (res.stderr) process.stderr.write(res.stderr);
  if (res.status !== 0) {
    failures.push('scripts/validate.mjs failed');
  }
});

// Load books.js
const booksCode = fs.readFileSync(path.join(ROOT, 'books.js'), 'utf8');
const sb = { window: {}, console };
vm.runInNewContext(booksCode, sb);
const books = sb.window.LIBRARY_BOOKS || [];

// 2. Security Static Scan (XSS & Secrets)
runStep('2. Security Static Scan (docs/SECURITY.md)', () => {
  const xssPatterns = [
    { name: 'inline_script_tag', rx: /<script[\s>]/i },
    { name: 'javascript_uri', rx: /javascript:/i },
    { name: 'inline_event_handler', rx: /\son(?:error|load|click|mouseover)\s*=/i },
  ];
  const secretPatterns = [
    { name: 'github_pat', rx: /\bgh[po]_[A-Za-z0-9]{20,}\b/ },
    { name: 'openai_key', rx: /\bsk-[A-Za-z0-9]{20,}\b/ },
    { name: 'google_api_key', rx: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  ];

  let scanned = 0;
  let securityIssues = 0;

  for (const book of books) {
    if (book.slug === 'singularity') continue;
    const contentPath = path.join(ROOT, book.slug, 'content.js');
    if (!fs.existsSync(contentPath)) continue;
    const text = fs.readFileSync(contentPath, 'utf8');
    scanned++;

    for (const p of xssPatterns) {
      if (p.rx.test(text)) {
        console.error(`  [SECURITY] ${book.slug}/content.js matched XSS pattern: ${p.name}`);
        securityIssues++;
      }
    }
    for (const p of secretPatterns) {
      if (p.rx.test(text)) {
        console.error(`  [SECURITY] ${book.slug}/content.js matched Secret pattern: ${p.name}`);
        securityIssues++;
      }
    }
  }

  console.log(`Scanned ${scanned} content.js files — ${securityIssues} security issues found.`);
  if (securityIssues > 0) {
    failures.push(`Security scan found ${securityIssues} issue(s)`);
  }
});

// 3. Anti-Translationese Prose Audit (recent N or specific slug)
if (!skipProse) {
  runStep(`3. Prose & Anti-Translationese Audit (${targetSlug ? `slug=${targetSlug}` : `recent ${recentCount} books`})`, () => {
    const cliPath = path.join(ROOT, '.agents/skills/web-book-publisher/scripts/webbook_cli.py');
    if (!fs.existsSync(cliPath)) {
      console.log('Skipping prose audit: webbook_cli.py not found.');
      return;
    }

    const targets = targetSlug
      ? books.filter((b) => b.slug === targetSlug)
      : books.slice(-recentCount);

    let passed = 0;
    let failed = 0;

    for (const book of targets) {
      if (book.slug === 'singularity') continue;
      const outPath = `/tmp/verify_prose_${book.slug}.json`;
      const res = spawnSync(
        'python3',
        [cliPath, 'audit-prose', '--file', path.join(ROOT, book.slug, 'content.js'), '--output', outPath],
        { cwd: ROOT, encoding: 'utf8' }
      );
      if (res.status !== 0 || !fs.existsSync(outPath)) {
        console.error(`  [PROSE] ${book.slug}: CLI error`);
        failed++;
        continue;
      }
      const report = JSON.parse(fs.readFileSync(outPath, 'utf8'));
      if (report.pass && report.hard_translationese_count === 0) {
        passed++;
      } else {
        console.error(`  [PROSE] ${book.slug}: FAILED (hard=${report.hard_translationese_count}, hl=${report.highlights?.total}, p=${report.paragraphs})`);
        failed++;
      }
    }

    console.log(`Prose audit summary: ${passed} passed, ${failed} failed.`);
    if (failed > 0) {
      failures.push(`Prose audit failed for ${failed} book(s)`);
    }
  });
}

console.log('\n========================================');
if (failures.length === 0) {
  console.log('✅ ALL VERIFY GATES PASSED!');
  process.exit(0);
} else {
  console.error('❌ VERIFY FAILED:');
  failures.forEach((f) => console.error(` - ${f}`));
  process.exit(1);
}
