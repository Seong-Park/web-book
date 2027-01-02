#!/usr/bin/env node
/**
 * Performance & Bundle Budget Auditor (scripts/perf-audit.mjs)
 * Implements Principle #10 (Measurable Target-Driven Optimization):
 *   - Measures raw & gzipped payload of shared reader engine + books.js
 *   - Measures average book content.js payload
 *   - Enforces strict performance budgets to guarantee fast mobile loading
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const ENGINE_FILES = [
  'reader/reader.css',
  'reader/motion.js',
  'reader/features.js',
  'reader/visuals.js',
  'reader/widgets.js',
  'reader/reader.js',
];

const BUDGETS = {
  sharedEngineGzipKB: 60,
  booksCatalogGzipKB: 60,
  avgContentGzipKB: 30,
};

function measureFile(relPath) {
  const full = path.join(ROOT, relPath);
  const buf = fs.readFileSync(full);
  const gz = zlib.gzipSync(buf, { level: 9 });
  return {
    file: relPath,
    rawKB: Number((buf.length / 1024).toFixed(2)),
    gzipKB: Number((gz.length / 1024).toFixed(2)),
  };
}

console.log('=== [PERF AUDIT] Shared Reader Engine ===');
let engineRaw = 0;
let engineGzip = 0;
for (const rel of ENGINE_FILES) {
  const m = measureFile(rel);
  engineRaw += m.rawKB;
  engineGzip += m.gzipKB;
  console.log(`  ${m.file.padEnd(22)} raw: ${String(m.rawKB).padStart(6)} KB | gzip: ${String(m.gzipKB).padStart(6)} KB`);
}
engineRaw = Number(engineRaw.toFixed(2));
engineGzip = Number(engineGzip.toFixed(2));
console.log(`  TOTAL SHARED ENGINE    raw: ${String(engineRaw).padStart(6)} KB | gzip: ${String(engineGzip).padStart(6)} KB (budget: <= ${BUDGETS.sharedEngineGzipKB} KB)`);

console.log('\n=== [PERF AUDIT] Library Catalog (books.js) ===');
const catalog = measureFile('books.js');
console.log(`  books.js               raw: ${String(catalog.rawKB).padStart(6)} KB | gzip: ${String(catalog.gzipKB).padStart(6)} KB (budget: <= ${BUDGETS.booksCatalogGzipKB} KB)`);

console.log('\n=== [PERF AUDIT] Book Content Payloads ===');
const booksCode = fs.readFileSync(path.join(ROOT, 'books.js'), 'utf8');
const sb = { window: {}, console };
vm.runInNewContext(booksCode, sb);
const books = sb.window.LIBRARY_BOOKS || [];

let contentGzipSum = 0;
let contentCount = 0;
let maxBook = { slug: '', gzipKB: 0 };

for (const b of books) {
  const rel = `${b.slug}/content.js`;
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const m = measureFile(rel);
  contentGzipSum += m.gzipKB;
  contentCount++;
  if (m.gzipKB > maxBook.gzipKB) maxBook = { slug: b.slug, gzipKB: m.gzipKB };
}

const avgContentGzip = Number((contentGzipSum / Math.max(1, contentCount)).toFixed(2));
console.log(`  Books measured: ${contentCount}`);
console.log(`  Average content.js gzip: ${avgContentGzip} KB (budget: <= ${BUDGETS.avgContentGzipKB} KB)`);
console.log(`  Largest content.js gzip: ${maxBook.slug} (${maxBook.gzipKB} KB)`);

const violations = [];
if (engineGzip > BUDGETS.sharedEngineGzipKB) {
  violations.push(`Shared engine gzip (${engineGzip} KB) exceeds budget (${BUDGETS.sharedEngineGzipKB} KB)`);
}
if (catalog.gzipKB > BUDGETS.booksCatalogGzipKB) {
  violations.push(`books.js gzip (${catalog.gzipKB} KB) exceeds budget (${BUDGETS.booksCatalogGzipKB} KB)`);
}
if (avgContentGzip > BUDGETS.avgContentGzipKB) {
  violations.push(`Average content.js gzip (${avgContentGzip} KB) exceeds budget (${BUDGETS.avgContentGzipKB} KB)`);
}

console.log('\n========================================');
if (violations.length === 0) {
  console.log('✅ ALL PERFORMANCE BUDGETS PASSED!');
  process.exit(0);
} else {
  console.error('❌ PERFORMANCE BUDGET EXCEEDED:');
  violations.forEach((v) => console.error(` - ${v}`));
  process.exit(1);
}
