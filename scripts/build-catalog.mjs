#!/usr/bin/env node
/**
 * 10,000-Book Scale Sharded Catalog Builder (scripts/build-catalog.mjs)
 * Splits books.js into lightweight, cache-friendly JSON shards under catalog/:
 *   - catalog/index.json         (summary, category counts, latest 24 books)
 *   - catalog/search.json        (ultra-compact Cmd+K search index)
 *   - catalog/cat-<id>.json      (per-category shards)
 *   - catalog/page-<N>.json      (24-book pagination shards)
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'catalog');

const booksCode = fs.readFileSync(path.join(ROOT, 'books.js'), 'utf8');
const sb = { window: {}, console };
vm.runInNewContext(booksCode, sb);

const categories = sb.window.LIBRARY_CATEGORIES || [];
const books = sb.window.LIBRARY_BOOKS || [];
const PAGE_SIZE = 24;

fs.mkdirSync(OUT_DIR, { recursive: true });

function writeJson(filename, data) {
  const full = path.join(OUT_DIR, filename);
  const raw = JSON.stringify(data);
  fs.writeFileSync(full, raw, 'utf8');
  const gzKB = (zlib.gzipSync(Buffer.from(raw), { level: 9 }).length / 1024).toFixed(2);
  return { filename, rawKB: (raw.length / 1024).toFixed(2), gzKB };
}

// 1. Category shards & counts
const byCat = new Map();
for (const c of categories) byCat.set(c.id, []);
for (const b of books) {
  if (!byCat.has(b.categoryId)) byCat.set(b.categoryId, []);
  byCat.get(b.categoryId).push(b);
}

for (const [catId, list] of byCat.entries()) {
  writeJson(`cat-${catId}.json`, { categoryId: catId, count: list.length, books: list });
}

// 2. Pagination shards (newest first)
const reversed = [...books].reverse();
const totalPages = Math.ceil(reversed.length / PAGE_SIZE);
for (let p = 0; p < totalPages; p++) {
  const slice = reversed.slice(p * PAGE_SIZE, (p + 1) * PAGE_SIZE);
  writeJson(`page-${p + 1}.json`, { page: p + 1, totalPages, count: slice.length, books: slice });
}

// 3. Lightweight index.json (first paint)
const catSummary = categories.map((c) => ({
  id: c.id,
  name: c.name,
  count: (byCat.get(c.id) || []).length,
}));
const idxStat = writeJson('index.json', {
  version: 1,
  generatedAt: new Date().toISOString(),
  totalBooks: books.length,
  pageSize: PAGE_SIZE,
  totalPages,
  categories: catSummary,
  latestBooks: reversed.slice(0, PAGE_SIZE),
});

// 4. Ultra-compact search.json (Cmd+K lazy search index)
const searchItems = books.map((b) => ({
  n: b.number,
  s: b.slug,
  t: b.title,
  st: b.subtitle || '',
  a: b.author,
  c: b.categoryId,
  g: b.tags || [],
}));
const searchStat = writeJson('search.json', searchItems);

console.log(`Built sharded catalog for ${books.length} books (${byCat.size} categories, ${totalPages} pages):`);
console.log(`  catalog/index.json  raw: ${idxStat.rawKB} KB | gzip: ${idxStat.gzKB} KB`);
console.log(`  catalog/search.json raw: ${searchStat.rawKB} KB | gzip: ${searchStat.gzKB} KB`);
