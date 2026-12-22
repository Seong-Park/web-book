# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""Web-Book Publisher CLI Helper (scripts/webbook_cli.py).

Multi-command stdlib-only CLI for the `web-book-publisher` workflow skill:
- search-gutenberg : Search Project Gutenberg via Gutendex API (rate-limited 1 req/s)
- fetch-gutenberg  : Download public-domain original text to a file (rate-limited 1 req/s)
- scaffold         : Generate canonical /<slug>/index.html wired to reader, motion & 9 features
- audit-prose      : Audit content.js for translationese, casual endings, density & highlights
"""

import argparse
import fcntl
import json
import os
from pathlib import Path
import re
import sys
import tempfile
import time
from urllib import error as urllib_error
from urllib import parse as urllib_parse
from urllib import request as urllib_request


class RateLimitError(Exception):
  """Raised when an upstream API rate limit (HTTP 429) is exhausted."""


class FileLockRateLimiter:
  """Cross-process safe rate limiter using flock + time.monotonic()."""

  def __init__(self, lock_name: str, requests_per_second: float = 1.0):
    self.delay = 1.0 / requests_per_second
    self.lock_path = Path(tempfile.gettempdir()) / f'{lock_name}.ratelimit.lock'
    self.state_path = Path(tempfile.gettempdir()) / f'{lock_name}.ratelimit.ts'

  def wait(self) -> None:
    self.lock_path.parent.mkdir(parents=True, exist_ok=True)
    with open(self.lock_path, 'w', encoding='utf-8') as lf:
      fcntl.flock(lf.fileno(), fcntl.LOCK_EX)
      try:
        now = time.monotonic()
        last = 0.0
        if self.state_path.exists():
          try:
            last = float(self.state_path.read_text(encoding='utf-8').strip())
          except (ValueError, OSError):
            last = 0.0
        # Guard against reboot / monotonic reset
        if last > now:
          last = 0.0
        elapsed = now - last
        if elapsed < self.delay:
          time.sleep(self.delay - elapsed)
        self.state_path.write_text(f'{time.monotonic():.6f}', encoding='utf-8')
      finally:
        fcntl.flock(lf.fileno(), fcntl.LOCK_UN)


class GutenbergClient:
  """Rate-limited client for Gutendex & Project Gutenberg plain texts."""

  GUTENDEX_URL = 'https://gutendex.com/books/'
  REQUESTS_PER_SECOND = 1.0

  def __init__(self):
    self.limiter = FileLockRateLimiter('webbook_gutenberg', self.REQUESTS_PER_SECOND)

  def _fetch_bytes(self, url: str, accept: str = '*/*', retries: int = 3) -> bytes:
    for attempt in range(retries):
      self.limiter.wait()
      try:
        req = urllib_request.Request(url)
        req.add_header('Accept', accept)
        req.add_header('User-Agent', 'WebBookPublisherCLI/1.0 (+https://github.com/Seong-Park/web-book)')
        with urllib_request.urlopen(req, timeout=30) as resp:
          return resp.read()
      except urllib_error.HTTPError as e:
        if e.code == 429:
          wait = 2 ** attempt
          print(f'Rate limited (429) on {url}, retrying in {wait}s...', file=sys.stderr)
          if attempt == retries - 1:
            raise RateLimitError(
                f'HTTP 429 from {url} (limit {self.REQUESTS_PER_SECOND} req/s) after {retries} retries.'
            ) from e
          time.sleep(wait)
          continue
        if e.code >= 500:
          wait = 2 ** attempt
          print(f'Server error {e.code} on {url}, retrying in {wait}s...', file=sys.stderr)
          if attempt == retries - 1:
            raise RuntimeError(f'Server error {e.code} from {url} after {retries} retries.') from e
          time.sleep(wait)
          continue
        try:
          body = e.read().decode('utf-8', errors='replace')[:800]
        except OSError:
          body = str(e.reason)
        raise RuntimeError(f'HTTP {e.code} from {url}: {body}') from e
      except urllib_error.URLError as e:
        if attempt == retries - 1:
          raise RuntimeError(f'Failed to connect to {url}: {e}') from e
        time.sleep(2 ** attempt)
    raise RuntimeError(f'Unexpected failure fetching {url}')

  def search(self, query: str, limit: int) -> dict:
    url = f'{self.GUTENDEX_URL}?{urllib_parse.urlencode({"search": query})}'
    raw = self._fetch_bytes(url, accept='application/json')
    payload = json.loads(raw.decode('utf-8'))
    results = []
    for item in payload.get('results', [])[:limit]:
      formats = item.get('formats', {})
      txt_url = (
          formats.get('text/plain; charset=utf-8')
          or formats.get('text/plain; charset=us-ascii')
          or formats.get('text/plain')
          or ''
      )
      results.append({
          'id': item.get('id'),
          'title': item.get('title'),
          'authors': [a.get('name') for a in item.get('authors', [])],
          'languages': item.get('languages', []),
          'download_count': item.get('download_count'),
          'text_url': txt_url,
      })
    return {'query': query, 'count': len(results), 'results': results}

  def fetch_text(self, book_id: int) -> tuple[str, str]:
    candidates = [
        f'https://www.gutenberg.org/cache/epub/{book_id}/pg{book_id}.txt',
        f'https://www.gutenberg.org/files/{book_id}/{book_id}-0.txt',
        f'https://www.gutenberg.org/files/{book_id}/{book_id}.txt',
    ]
    last_err = None
    for url in candidates:
      try:
        raw = self._fetch_bytes(url, accept='text/plain, */*')
        return raw.decode('utf-8', errors='replace'), url
      except RuntimeError as e:
        last_err = e
        continue
    raise RuntimeError(f'Could not fetch Gutenberg book #{book_id}: {last_err}')


HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="ko" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title} — 누구나 쉽게 읽는 웹북</title>
  <meta name="description" content="{description}" />
  <meta property="og:title" content="{title} — 누구나 쉽게 읽는 웹북" />
  <meta property="og:description" content="{description}" />
  <meta property="og:type" content="website" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230f766e'/%3E%3Cpath d='M18 18h20a8 8 0 0 1 8 8v20H26a8 8 0 0 0-8 8V18z' fill='%23faf8f4'/%3E%3Ccircle cx='34' cy='31' r='5' fill='%23d97706'/%3E%3C/svg%3E" />
  <link rel="manifest" href="../manifest.json" />
  <meta name="theme-color" content="#1e40af" />
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../reader/reader.css" />
</head>
<body>
  <script src="../books.js"></script>
  <script src="content.js"></script>
  <script src="../reader/motion.js"></script>
  <script src="../reader/features.js"></script>
  <script src="../reader/visuals.js"></script>
  <script src="../reader/widgets.js"></script>
  <script src="../reader/reader.js"></script>
</body>
</html>
"""


def html_esc(s: str) -> str:
  return (
      s.replace('&', '&amp;')
      .replace('<', '&lt;')
      .replace('>', '&gt;')
      .replace('"', '&quot;')
  )


def cmd_scaffold(args) -> dict:
  book_dir = Path(args.book_dir)
  book_dir.mkdir(parents=True, exist_ok=True)
  html_path = book_dir / 'index.html'
  content = HTML_TEMPLATE.format(
      title=html_esc(args.title),
      description=html_esc(args.description),
  )
  html_path.write_text(content, encoding='utf-8')
  return {
      'slug': args.slug,
      'index_html': str(html_path.resolve()),
      'status': 'created',
  }


HARD_PATTERNS = [
    ('double_passive', re.compile(r'(되어지|보여지|쓰여지|만들어지|이루어지|다뤄지)')),
    ('japanese_particle_stack', re.compile(r'(에 있어서|에서의|으로의|로부터의)')),
    ('casual_ending', re.compile(r'(해요|예요|이에요|군요|거든요|네요)(?=[\s\.\?!<"\'])')),
    ('hollow_superlative', re.compile(r'\b(매우\s+충격적|엄청나게\s+중요|획기적으로\s+변화)')),
]

SOFT_PATTERNS = [
    ('translationese_about', re.compile(r'에\s+대한\s+')),
    ('translationese_through', re.compile(r'을\s+통해|를\s+통해')),
    ('inanimate_plural', re.compile(r'(요인들|방법들|이유들|결과들|개념들|원리들|이론들|현상들)')),
    ('past_perfect_calque', re.compile(r'(했었다|있었었다|되었었다)')),
    ('excessive_exclamation', re.compile(r'!')),
]


def cmd_audit_prose(args) -> dict:
  path = Path(args.file)
  if not path.exists():
    print(f'Error: file not found: {path}', file=sys.stderr)
    sys.exit(1)
  text = path.read_text(encoding='utf-8')
  lines = text.splitlines()

  hard_hits = []
  for name, rx in HARD_PATTERNS:
    for i, ln in enumerate(lines, 1):
      for m in rx.finditer(ln):
        hard_hits.append({'rule': name, 'line': i, 'match': m.group(0), 'snippet': ln.strip()[:120]})

  soft_counts = {}
  for name, rx in SOFT_PATTERNS:
    soft_counts[name] = len(rx.findall(text))

  mark_hl = len(re.findall(r'<mark\s+class="hl">', text))
  mark_key = len(re.findall(r'<mark\s+class="hl-key">', text))
  paragraphs = len(re.findall(r'<p>', text))
  blockquotes = len(re.findall(r'<blockquote>', text))

  return {
      'file': str(path.resolve()),
      'bytes': len(text.encode('utf-8')),
      'paragraphs': paragraphs,
      'blockquotes': blockquotes,
      'highlights': {'hl': mark_hl, 'hl_key': mark_key, 'total': mark_hl + mark_key},
      'hard_translationese_count': len(hard_hits),
      'hard_hits': hard_hits[:40],
      'soft_pattern_counts': soft_counts,
      'pass': len(hard_hits) == 0 and (mark_hl + mark_key) >= 12 and paragraphs >= 24,
  }


def write_json(data: dict, output_path: str) -> None:
  out = Path(output_path)
  out.parent.mkdir(parents=True, exist_ok=True)
  out.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
  print(f'Success! Output written to: {out.resolve()}')


def main() -> None:
  parser = argparse.ArgumentParser(description='Web-Book Publisher Workflow CLI')
  sub = parser.add_subparsers(dest='command', required=True)

  p_sg = sub.add_parser('search-gutenberg', help='Search Project Gutenberg via Gutendex')
  p_sg.add_argument('--query', required=True, help='Book title or author query')
  p_sg.add_argument('--limit', type=int, required=True, help='Max results to return')
  p_sg.add_argument('--output', required=True, help='Output JSON file path')

  p_fg = sub.add_parser('fetch-gutenberg', help='Fetch Project Gutenberg original plain text')
  p_fg.add_argument('--id', type=int, required=True, dest='book_id', help='Project Gutenberg numeric ID')
  p_fg.add_argument('--output', required=True, help='Output text file path')

  p_sc = sub.add_parser('scaffold', help='Create canonical /<slug>/index.html')
  p_sc.add_argument('--slug', required=True, help='URL slug (e.g. origin-of-species)')
  p_sc.add_argument('--title', required=True, help='Korean book title')
  p_sc.add_argument('--description', required=True, help='Short SEO meta description')
  p_sc.add_argument('--book-dir', required=True, help='Target folder path (e.g. ./origin-of-species)')
  p_sc.add_argument('--output', required=True, help='Output JSON summary path')

  p_ap = sub.add_parser('audit-prose', help='Audit content.js for translationese and Yoo Si-min style criteria')
  p_ap.add_argument('--file', required=True, help='Path to /<slug>/content.js')
  p_ap.add_argument('--output', required=True, help='Output JSON report path')

  args = parser.parse_args()

  try:
    if args.command == 'search-gutenberg':
      client = GutenbergClient()
      write_json(client.search(args.query, args.limit), args.output)
    elif args.command == 'fetch-gutenberg':
      client = GutenbergClient()
      txt, src_url = client.fetch_text(args.book_id)
      out = Path(args.output)
      out.parent.mkdir(parents=True, exist_ok=True)
      out.write_text(txt, encoding='utf-8')
      headings = re.findall(r'^(?:CHAPTER|BOOK|PART)\s+[IVX0-9]+[^\n]*', txt, flags=re.M)
      print(f'Success! Fetched {len(txt):,} chars from {src_url} -> {out.resolve()} (headings: {len(headings)})')
    elif args.command == 'scaffold':
      write_json(cmd_scaffold(args), args.output)
    elif args.command == 'audit-prose':
      report = cmd_audit_prose(args)
      write_json(report, args.output)
      if not report['pass']:
        print(
            f"Audit flagged issues: hard_hits={report['hard_translationese_count']}, "
            f"paragraphs={report['paragraphs']}, highlights={report['highlights']['total']}",
            file=sys.stderr,
        )
        sys.exit(1)
  except (RateLimitError, RuntimeError) as err:
    print(f'Error: {err}', file=sys.stderr)
    sys.exit(1)


if __name__ == '__main__':
  main()
