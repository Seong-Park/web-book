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
for (const rel of ['reader/visuals.js', 'reader/widgets.js', 'reader/motion.js', 'reader/features.js', 'reader/reader.js', 'reader/print.js', 'sw.js']) {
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

      // Enforce zero raster images in body; allow optional single lightweight cover.webp (<= 65KB)
      const rasters = findRasterImages(bookDir);
      for (const r of rasters) {
        if (path.basename(r) === 'cover.webp') {
          const sizeKB = fs.statSync(path.join(ROOT, r)).size / 1024;
          if (sizeKB > 65) {
            fail(`${prefix} cover.webp (${sizeKB.toFixed(1)} KB) exceeds 65 KB budget`);
          }
        } else {
          fail(`${prefix} Raster images other than cover.webp are disallowed: ${r}`);
        }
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

// 3. Validate Bible 66 Multi-Tradition Archive (/bible/) if present
const bibleCatalogPath = path.join(ROOT, 'bible', 'bible-catalog.js');
if (fs.existsSync(bibleCatalogPath)) {
  const bibleReaderPath = path.join(ROOT, 'bible', 'bible-reader.js');
  if (!fs.existsSync(bibleReaderPath)) {
    fail('Missing bible/bible-reader.js');
  } else {
    checkSyntaxOnly(bibleReaderPath);
  }
  const bsb = runScriptInSandbox(bibleCatalogPath);
  if (bsb) {
    const catalog = bsb.window.BIBLE_CATALOG;
    const lenses = bsb.window.BIBLE_LENSES || [];
    const bibleBooks = (catalog && catalog.books) || [];
    if (bibleBooks.length !== 66) {
      fail(`[bible] Expected 66 books in BIBLE_CATALOG.books, got ${bibleBooks.length}`);
    }
    const otCount = bibleBooks.filter((b) => b.testament === 'old').length;
    const ntCount = bibleBooks.filter((b) => b.testament === 'new').length;
    if (otCount !== 39 || ntCount !== 27) {
      fail(`[bible] Expected 39 OT + 27 NT books, got ${otCount} OT + ${ntCount} NT`);
    }
    if (lenses.length < 5) {
      fail(`[bible] Expected at least 5 interpretation lenses in BIBLE_LENSES, got ${lenses.length}`);
    }

    const REQUIRED_PERSPECTIVES = ['reformed', 'catholic', 'critical', 'protestant-sub'];
    let publishedCount = 0;
    const seenBibleSlugs = new Set();

    for (const bb of bibleBooks) {
      const bPrefix = `[bible:${bb.slug || 'unknown'}]`;
      if (seenBibleSlugs.has(bb.slug)) fail(`${bPrefix} Duplicate Bible slug`);
      seenBibleSlugs.add(bb.slug);
      if (bb.status !== 'published') continue;
      publishedCount += 1;

      const bDir = path.join(ROOT, 'bible', bb.slug);
      const bHtml = path.join(bDir, 'index.html');
      const bContent = path.join(bDir, 'content.js');

      if (!fs.existsSync(bDir)) { fail(`${bPrefix} Missing directory bible/${bb.slug}/`); continue; }
      if (!fs.existsSync(bHtml)) fail(`${bPrefix} Missing bible/${bb.slug}/index.html`);
      if (!fs.existsSync(bContent)) { fail(`${bPrefix} Missing bible/${bb.slug}/content.js`); continue; }

      const rasters = findRasterImages(bDir);
      if (rasters.length > 0) {
        fail(`${bPrefix} Raster images are disallowed: ${rasters.join(', ')}`);
      }

      if (fs.existsSync(bHtml)) {
        const htmlStr = fs.readFileSync(bHtml, 'utf8');
        for (const needle of ['../bible-catalog.js', '../bible-reader.js', '../bible.css', '../../reader/reader.js', 'content.js']) {
          if (!htmlStr.includes(needle)) fail(`${bPrefix} index.html missing reference to "${needle}"`);
        }
      }

      const csb = runScriptInSandbox(bContent);
      if (!csb) continue;
      const bd = csb.window.BOOK_DATA;
      if (!bd) { fail(`${bPrefix} content.js must define window.BOOK_DATA`); continue; }
      if (!bd.isBibleBook) fail(`${bPrefix} BOOK_DATA.isBibleBook must be true`);
      if (bd.bibleSlug !== bb.slug) fail(`${bPrefix} BOOK_DATA.bibleSlug ("${bd.bibleSlug}") !== "${bb.slug}"`);
      if (!bd.number) fail(`${bPrefix} BOOK_DATA.number is required`);

      if (!bd.cover || !bd.cover.thesis) fail(`${bPrefix} cover.thesis is required`);
      if (!Array.isArray(bd.chapters) || bd.chapters.length < 6) {
        fail(`${bPrefix} chapters needs at least 6 chapters`);
      } else {
        let totalW = 0;
        let totalHl = 0;
        const wTypes = new Set();
        for (const ch of bd.chapters) {
          if (!ch.id || !ch.badge || !ch.shortTitle || !ch.title || !ch.html) {
            fail(`${bPrefix} Chapter "${ch.id || 'unnamed'}" missing required fields`);
          }
          totalHl += [...(ch.html || '').matchAll(/<mark[\s>]/g)].length;
          const ws = ch.widgets || [];
          totalW += ws.length;
          ws.forEach((w, wi) => {
            if (!VALID_WIDGET_TYPES.has(w.type)) fail(`${bPrefix} Chapter "${ch.id}" widget[${wi}] invalid type "${w.type}"`);
            else wTypes.add(w.type);
          });
          for (const m of [...(ch.html || '').matchAll(/\{\{WIDGET_(\d+)\}\}/g)]) {
            if (!ws[Number(m[1])]) fail(`${bPrefix} Chapter "${ch.id}" references missing {{WIDGET_${m[1]}}}`);
          }
          if (ch.id !== 'playbook') {
            if (!ch.perspectives || typeof ch.perspectives !== 'object') {
              fail(`${bPrefix} Chapter "${ch.id}" missing perspectives object`);
            } else {
              for (const pid of REQUIRED_PERSPECTIVES) {
                const pv = ch.perspectives[pid];
                const hasPoints = pv && Array.isArray(pv.points) && pv.points.length >= 2 && pv.points.every((pt) => pt.label && pt.text);
                if (!pv || !pv.title || (!hasPoints && !pv.body)) {
                  fail(`${bPrefix} Chapter "${ch.id}" missing structured perspective "${pid}" (title & points/body)`);
                }
              }
            }
            if (!Array.isArray(ch.keyTerms) || ch.keyTerms.length < 1) {
              fail(`${bPrefix} Chapter "${ch.id}" needs at least 1 Hebrew/Greek keyTerm`);
            }
          }
        }
        if (totalW < 4) fail(`${bPrefix} Expected at least 4 widgets, got ${totalW}`);
        if (wTypes.size < 3) fail(`${bPrefix} Expected at least 3 widget types, got ${wTypes.size}`);
        if (totalHl < 10) fail(`${bPrefix} Expected at least 10 highlights, got ${totalHl}`);
      }

      if (!Array.isArray(bd.excerpts) || bd.excerpts.length < 3) {
        fail(`${bPrefix} excerpts needs at least 3 passages`);
      }
      const app = bd.appendix;
      if (!app) {
        fail(`${bPrefix} appendix is required`);
      } else {
        if (!Array.isArray(app.glossary) || app.glossary.length < 6) {
          fail(`${bPrefix} appendix.glossary needs at least 6 terms`);
        } else {
          app.glossary.forEach((g, gi) => {
            if (!g.term || !g.def) fail(`${bPrefix} appendix.glossary[${gi}] must have both "term" and "def"`);
          });
        }
        if (!Array.isArray(app.quiz) || app.quiz.length < 4) {
          fail(`${bPrefix} appendix.quiz needs at least 4 questions`);
        }
        if (!Array.isArray(app.references) || app.references.length < 2) {
          fail(`${bPrefix} appendix.references needs at least 2 references`);
        }
      }
    }

    console.log(`Validated Bible 66 Archive (${publishedCount}/66 published, ${lenses.length} lenses).`);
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
