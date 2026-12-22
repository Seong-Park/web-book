#!/usr/bin/env node
/**
 * Automated Web-Book Validator (scripts/validate.mjs)
 * Run before every commit/push: `node scripts/validate.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const VALID_WIDGET_TYPES = new Set([
  'flow',
  'chart',
  'quadrant',
  'stepper',
  'myth-fact',
  'slider-sim',
  'compare',
  'checklist',
  'dialogue',
  'quiz'
]);

const RASTER_EXTS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.avif']);
const LEGACY_SLUGS = new Set(['singularity']);

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function runScriptInSandbox(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const sandbox = { window: {}, console };
  try {
    vm.runInNewContext(code, sandbox, { filename: filePath });
  } catch (err) {
    fail(`JS syntax/runtime error in ${path.relative(ROOT, filePath)}: ${err.message}`);
    return null;
  }
  return sandbox;
}

function checkSyntaxOnly(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  try {
    new vm.Script(code, { filename: filePath });
  } catch (err) {
    fail(`JS syntax error in ${path.relative(ROOT, filePath)}: ${err.message}`);
  }
}

function findRasterImages(dir) {
  const found = [];
  if (!fs.existsSync(dir)) return found;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...findRasterImages(full));
    } else if (RASTER_EXTS.has(path.extname(entry.name).toLowerCase())) {
      found.push(path.relative(ROOT, full));
    }
  }
  return found;
}

// 1. Validate shared reader scripts syntax
for (const rel of ['reader/visuals.js', 'reader/widgets.js', 'reader/motion.js', 'reader/features.js', 'reader/reader.js', 'sw.js']) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing required shared engine file: ${rel}`);
  } else {
    checkSyntaxOnly(full);
  }
}

// 2. Load books.js
const booksPath = path.join(ROOT, 'books.js');
if (!fs.existsSync(booksPath)) {
  fail('Missing root books.js');
} else {
  const sb = runScriptInSandbox(booksPath);
  if (sb) {
    const categories = sb.window.LIBRARY_CATEGORIES || [];
    const books = sb.window.LIBRARY_BOOKS || [];
    const validCatIds = new Set(categories.map((c) => c.id));

    if (categories.length < 10) {
      fail(`Expected at least 10 categories in LIBRARY_CATEGORIES, got ${categories.length}`);
    }

    const seenSlugs = new Set();
    const seenNumbers = new Set();

    for (const book of books) {
      const prefix = `[books.js:${book.slug || 'unknown'}]`;
      for (const req of ['slug', 'path', 'number', 'title', 'subtitle', 'author', 'categoryId', 'category', 'readTime', 'addedDate', 'sourceTier', 'featuredQuote', 'summary']) {
        if (!book[req]) fail(`${prefix} Missing required field "${req}"`);
      }

      if (seenSlugs.has(book.slug)) fail(`${prefix} Duplicate slug "${book.slug}"`);
      seenSlugs.add(book.slug);

      if (seenNumbers.has(book.number)) fail(`${prefix} Duplicate number "${book.number}"`);
      seenNumbers.add(book.number);

      if (!validCatIds.has(book.categoryId)) {
        fail(`${prefix} Invalid categoryId "${book.categoryId}"`);
      }

      if (!['original', 'oss'].includes(book.sourceTier)) {
        fail(`${prefix} sourceTier must be "original" or "oss", got "${book.sourceTier}"`);
      }

      const bookDir = path.join(ROOT, book.slug);
      const htmlPath = path.join(bookDir, 'index.html');
      const contentPath = path.join(bookDir, 'content.js');

      if (!fs.existsSync(bookDir)) {
        fail(`${prefix} Book folder does not exist: ${book.slug}/`);
        continue;
      }
      if (!fs.existsSync(htmlPath)) fail(`${prefix} Missing ${book.slug}/index.html`);
      if (!fs.existsSync(contentPath)) {
        fail(`${prefix} Missing ${book.slug}/content.js`);
        continue;
      }

      if (LEGACY_SLUGS.has(book.slug)) {
        const legacySb = runScriptInSandbox(contentPath);
        if (legacySb && !Array.isArray(legacySb.window.BOOK_CHAPTERS)) {
          fail(`${prefix} Legacy book missing window.BOOK_CHAPTERS`);
        }
        continue;
      }

      // Enforce zero raster images for all new books
      const rasters = findRasterImages(bookDir);
      if (rasters.length > 0) {
        fail(`${prefix} Raster images are disallowed to minimize storage cost: ${rasters.join(', ')}`);
      }
      if (book.cover) {
        fail(`${prefix} New books should omit "cover" to use zero-image generative SVG covers`);
      }

      // Verify index.html loads shared reader engine
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');
      for (const needle of ['../manifest.json', '../books.js', '../reader/reader.css', '../reader/visuals.js', '../reader/widgets.js', '../reader/motion.js', '../reader/features.js', '../reader/reader.js', 'content.js']) {
        if (!htmlContent.includes(needle)) {
          fail(`${prefix} ${book.slug}/index.html missing reference to "${needle}"`);
        }
      }

      // Verify content.js BOOK_DATA schema
      const contentSb = runScriptInSandbox(contentPath);
      if (!contentSb) continue;
      const data = contentSb.window.BOOK_DATA;
      if (!data) {
        fail(`${prefix} content.js must define window.BOOK_DATA`);
        continue;
      }

      if (data.slug !== book.slug) {
        fail(`${prefix} BOOK_DATA.slug ("${data.slug}") !== books.js slug ("${book.slug}")`);
      }

      if (!data.cover || !data.cover.thesis) fail(`${prefix} BOOK_DATA.cover.thesis is required`);
      if (!Array.isArray(data.cover?.takeaways) || data.cover.takeaways.length < 3) {
        fail(`${prefix} BOOK_DATA.cover.takeaways needs at least 3 items`);
      }
      if (!Array.isArray(data.cover?.highlights) || data.cover.highlights.length < 4) {
        fail(`${prefix} BOOK_DATA.cover.highlights needs 4 cards`);
      }

      if (!Array.isArray(data.chapters) || data.chapters.length < 6) {
        fail(`${prefix} BOOK_DATA.chapters needs at least 6 chapters (e.g. prologue + 4~6 chapters + playbook)`);
      } else {
        let totalWidgets = 0;
        let totalHighlights = 0;
        const widgetTypes = new Set();
        const chIds = new Set();

        for (const ch of data.chapters) {
          if (!ch.id || !ch.badge || !ch.shortTitle || !ch.title || !ch.html) {
            fail(`${prefix} Chapter "${ch.id || 'unnamed'}" missing required fields`);
          }
          if (chIds.has(ch.id)) fail(`${prefix} Duplicate chapter id "${ch.id}"`);
          chIds.add(ch.id);

          const hlMatches = [...(ch.html || '').matchAll(/<mark[\s>]/g)];
          totalHighlights += hlMatches.length;

          const widgets = ch.widgets || [];
          totalWidgets += widgets.length;
          widgets.forEach((w, wi) => {
            if (!VALID_WIDGET_TYPES.has(w.type)) {
              fail(`${prefix} Chapter "${ch.id}" widget[${wi}] has invalid type "${w.type}"`);
            } else {
              widgetTypes.add(w.type);
            }
          });

          const placeholders = [...(ch.html || '').matchAll(/\{\{WIDGET_(\d+)\}\}/g)];
          for (const m of placeholders) {
            const idx = Number(m[1]);
            if (!widgets[idx]) {
              fail(`${prefix} Chapter "${ch.id}" references missing {{WIDGET_${idx}}}`);
            }
          }
        }

        if (totalWidgets < 3) {
          fail(`${prefix} Expected at least 3 data visualizations/widgets across chapters, got ${totalWidgets}`);
        }
        if (widgetTypes.size < 2) {
          fail(`${prefix} Expected at least 2 distinct visualization types, got ${widgetTypes.size}`);
        }
        if (totalHighlights < 4) {
          fail(`${prefix} Expected at least 4 <mark class="hl"> key highlights across chapters, got ${totalHighlights}`);
        }
      }

      if (!Array.isArray(data.excerpts) || data.excerpts.length < 3) {
        fail(`${prefix} BOOK_DATA.excerpts needs at least 3 must-read passages`);
      } else {
        data.excerpts.forEach((ex, ei) => {
          if (!ex.location || !ex.quote || !ex.why) {
            fail(`${prefix} BOOK_DATA.excerpts[${ei}] requires location, quote, and why`);
          }
        });
      }

      const app = data.appendix;
      if (!app) {
        fail(`${prefix} BOOK_DATA.appendix is required`);
      } else {
        if (!Array.isArray(app.glossary) || app.glossary.length < 6) {
          fail(`${prefix} appendix.glossary needs at least 6 terms`);
        }
        if (!Array.isArray(app.quiz) || app.quiz.length < 4) {
          fail(`${prefix} appendix.quiz needs at least 4 questions`);
        } else {
          app.quiz.forEach((q, qi) => {
            if (!q.q || !Array.isArray(q.options) || q.options.length < 3 || typeof q.answer !== 'number' || !q.options[q.answer] || !q.explain) {
              fail(`${prefix} appendix.quiz[${qi}] is malformed`);
            }
          });
        }
        if (!Array.isArray(app.references) || app.references.length < 2) {
          fail(`${prefix} appendix.references needs at least 2 cited sources`);
        }
      }
    }

    console.log(`Validated ${books.length} books across ${categories.length} categories.`);
  }
}

if (warnings.length) {
  console.warn('\nWarnings:');
  warnings.forEach((w) => console.warn('  ⚠ ' + w));
}

if (errors.length) {
  console.error('\nValidation FAILED with ' + errors.length + ' error(s):');
  errors.forEach((e) => console.error('  ✗ ' + e));
  process.exit(1);
}

console.log('✅ All web-book checks passed!');
