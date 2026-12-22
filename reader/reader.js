/* ==========================================================================
   Web Book Shared Reader Controller (reader/reader.js)
   Renders any book defined via window.BOOK_DATA with per-slug progress,
   zero-image SVG editorial cover, and declarative visualization widgets.
   ========================================================================== */

(function () {
  const book = window.BOOK_DATA;
  if (!book) return;

  const slug = book.slug || 'book';
  const STORAGE_KEYS = {
    theme: 'webbook_theme',
    fontSize: 'webbook_font_size',
    readChapters: `webbook_read_chapters_${slug}`
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Build normalized chapter list: cover + chapters + appendix (auto-assembled if provided as data)
  const chapters = [];

  // 1. Cover chapter
  const coverObj = book.cover || {};
  const tierLabel =
    book.sourceTier === 'original'
      ? '원문 직접 기반 (Public Domain / Open Access)'
      : '오픈소스 · 공개자료 교차검증';
  const tierClass = book.sourceTier === 'original' ? '' : 'tier-oss';
  const coverSvg = window.WebBookVisuals
    ? window.WebBookVisuals.renderCoverSVG(book, { showText: false })
    : '';

  chapters.push({
    id: 'cover',
    badge: '표지',
    shortTitle: '1분 브리핑 & 구조',
    title: book.title,
    engTitle: book.subtitle || '',
    readTime: '2분',
    isCover: true,
    html: `
      <section class="cover-hero">
        <div class="cover-art-banner">
          ${coverSvg}
          <span class="cover-tag">${esc(book.category || '정보전달 웹북')} · 데이터 시각화 해설판</span>
          <span class="source-tier-pill ${tierClass}">${esc(tierLabel)}</span>
        </div>
        <div class="cover-body">
          <p class="cover-kicker">${esc(book.author)}${book.year ? ` (${esc(book.year)})` : ''} · 핵심 요약 웹북</p>
          <h1 class="cover-title">${esc(book.title)}</h1>
          ${book.subtitle ? `<p class="cover-eng">${esc(book.subtitle)}</p>` : ''}
          ${
            coverObj.thesis
              ? `<div class="cover-thesis"><strong>🎯 한 문장 핵심 테제:</strong> ${esc(coverObj.thesis)}</div>`
              : ''
          }
          ${
            Array.isArray(coverObj.takeaways) && coverObj.takeaways.length
              ? `
            <div class="takeaways-box">
              <p class="takeaways-title">이 웹북에서 얻어갈 3가지 핵심 인사이트</p>
              <ul class="takeaways-list">
                ${coverObj.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}
              </ul>
            </div>`
              : ''
          }
          <div class="cover-actions">
            <button class="btn-primary" data-goto="${esc((book.chapters && book.chapters[0] && book.chapters[0].id) || 'prologue')}">프롤로그부터 읽기 →</button>
            <button class="btn-secondary" data-goto="appendix">용어 사전 · 퀴즈 · 출처 보기</button>
          </div>
          ${
            Array.isArray(coverObj.highlights) && coverObj.highlights.length
              ? `
            <div class="timeline-grid">
              ${coverObj.highlights
                .map(
                  (h) => `
                <div class="timeline-card">
                  <div class="timeline-year">${esc(h.kicker)}</div>
                  <div class="timeline-label">${esc(h.label)}</div>
                  <p class="timeline-desc">${esc(h.desc)}</p>
                </div>`
                )
                .join('')}
            </div>`
              : ''
          }
        </div>
      </section>
      <div class="callout easy">
        <div class="callout-title">💡 이 웹북 읽는 법</div>
        <p>
          무거운 이미지 대신 <strong>개념 도식·데이터 차트·2×2 매트릭스·오해 vs 근거 카드·실전 체크리스트</strong>로 핵심을 시각화했어요.
          키보드 <strong>← / →</strong>로 챕터를 넘기고, 우측 상단에서 글자 크기와 밝음·세피아·다크 모드를 자유롭게 바꿀 수 있어요.
        </p>
      </div>
    `
  });

  // 2. Body chapters (prologue + ch-1..N + playbook)
  (book.chapters || []).forEach((ch) => {
    chapters.push(ch);
  });

  // 3. Appendix chapter (glossary + quiz + copyright/source refs)
  if (book.appendix) {
    const app = book.appendix;
    const glossaryHtml =
      Array.isArray(app.glossary) && app.glossary.length
        ? `
        <h2>📖 10초 복습: 핵심 용어 사전</h2>
        <div class="glossary-grid">
          ${app.glossary
            .map(
              (g) => `
            <div class="glossary-card">
              <h3 class="glossary-term">${esc(g.term)}</h3>
              ${g.en ? `<p class="glossary-en">${esc(g.en)}</p>` : ''}
              <p class="glossary-def">${esc(g.def)}</p>
            </div>`
            )
            .join('')}
        </div>`
        : '';

    const refsHtml =
      Array.isArray(app.references) && app.references.length
        ? `
        <h2>📚 원문 · 오픈소스 현황 및 출처</h2>
        <div class="callout easy">
          <div class="callout-title">ℹ️ 자료 확보 방식 및 저작권 안내</div>
          <p>${esc(app.copyrightNote || '이 웹북은 원작의 핵심 논지와 근거를 학습용 한국어 구어체와 인터랙티브 시각화로 재구성한 교육용 요약 해설서입니다.')}</p>
        </div>
        <ul class="ref-list">
          ${app.references
            .map(
              (r, i) => `
            <li class="ref-item">
              <strong>${i + 1}. ${esc(r.title)}</strong>
              ${r.desc ? `${esc(r.desc)}` : ''}
              ${
                r.url
                  ? `<br /><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.linkLabel || r.url)} ↗</a>`
                  : ''
              }
            </li>`
            )
            .join('')}
        </ul>`
        : '';

    const appWidgets = [];
    if (Array.isArray(app.quiz) && app.quiz.length) {
      appWidgets.push({
        type: 'quiz',
        title: '🧠 완독 기념: 1분 핵심 이해도 퀴즈',
        desc: '방금 읽은 핵심 개념을 가볍게 점검해 보세요! 보기를 누르면 바로 정답과 해설이 나와요.',
        questions: app.quiz
      });
    }

    chapters.push({
      id: 'appendix',
      badge: '부록',
      shortTitle: '용어 사전 · 퀴즈 · 출처',
      title: '한눈에 보는 핵심 용어 사전 & 출처',
      engTitle: 'Glossary, Self-Check Quiz & References',
      readTime: '3분',
      tldr: app.tldr || '책의 핵심 개념을 10초 만에 복습하는 용어 사전, 1분 이해도 퀴즈, 그리고 조사에 활용한 원문·오픈소스 참고 목록입니다.',
      html: `${glossaryHtml}{{WIDGET_0}}${refsHtml}`,
      widgets: appWidgets
    });
  }

  // Inject Reader Shell into document.body
  document.body.innerHTML = `
    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" id="progressFill"></div>
    </div>

    <header class="topbar" id="topbar">
      <div class="topbar-left">
        <button class="icon-btn" id="menuToggle" aria-label="목차 열기" title="목차 열기">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <a href="../" class="library-back-btn" title="전체 웹북 서재로 돌아가기">← 서재</a>
        <a href="#cover" class="brand" id="brandLink">
          <span class="brand-badge">WEB BOOK</span>
          <span class="brand-title">${esc(book.title)}</span>
        </a>
      </div>

      <div class="topbar-center" id="topbarChapterTitle">표지</div>

      <div class="topbar-right">
        <div class="desktop-controls">
          <div class="font-controls" role="group" aria-label="글자 크기 조절">
            <button class="text-btn" data-font-action="decrease" title="글자 작게" aria-label="글자 작게">가-</button>
            <button class="text-btn" data-font-action="increase" title="글자 크게" aria-label="글자 크게">가+</button>
          </div>
          <div class="theme-controls" role="group" aria-label="화면 테마 선택">
            <button class="theme-dot light" data-theme-set="light" title="밝은 종이 모드" aria-label="밝은 종이 모드"></button>
            <button class="theme-dot sepia" data-theme-set="sepia" title="따뜻한 세피아 모드" aria-label="따뜻한 세피아 모드"></button>
            <button class="theme-dot dark" data-theme-set="dark" title="어두운 밤 모드" aria-label="어두운 밤 모드"></button>
          </div>
        </div>
        <button class="aa-btn" id="settingsToggle" aria-label="글자 크기 및 화면 테마 설정" aria-expanded="false">Aa</button>
      </div>
    </header>

    <div class="settings-popover" id="settingsPopover" role="dialog" aria-label="읽기 화면 설정">
      <div class="settings-row">
        <span class="settings-label">글자 크기</span>
        <div class="font-controls">
          <button class="text-btn" data-font-action="decrease">가-</button>
          <span class="font-size-indicator" id="fontSizeIndicator">17px</span>
          <button class="text-btn" data-font-action="increase">가+</button>
        </div>
      </div>
      <div class="settings-row">
        <span class="settings-label">화면 테마</span>
        <div class="theme-pills">
          <button class="theme-pill" data-theme-set="light">밝음</button>
          <button class="theme-pill" data-theme-set="sepia">세피아</button>
          <button class="theme-pill" data-theme-set="dark">다크</button>
        </div>
      </div>
    </div>

    <div class="drawer-overlay" id="drawerOverlay"></div>

    <div class="book-shell">
      <aside class="sidebar" id="sidebar" aria-label="책 목차">
        <div class="sidebar-header">
          <div>
            <p class="sidebar-eyebrow">${esc(book.category || 'WEB BOOK')}${book.year ? ` · ${esc(book.year)}` : ''}</p>
            <h2 class="sidebar-book-title">${esc(book.title)}</h2>
          </div>
          <button class="icon-btn mobile-only" id="closeSidebar" aria-label="목차 닫기">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div class="reading-stats">
          <div class="reading-stats-row">
            <span>완독률</span>
            <strong id="completionText">0%</strong>
          </div>
          <div class="mini-bar"><div class="mini-bar-fill" id="completionBar"></div></div>
        </div>

        <nav class="toc-list" id="tocList"></nav>

        <div class="sidebar-footer">
          <p><strong>경량 데이터 시각화 웹북</strong></p>
          <p class="sidebar-note">핵심 논지·근거·시각화 도식으로 정리한 교육용 해설서입니다.</p>
        </div>
      </aside>

      <main class="reader" id="reader">
        <article class="chapter-container" id="chapterContainer"></article>
        <nav class="chapter-nav" id="chapterNav" aria-label="이전/다음 챕터 이동"></nav>
        <footer class="book-footer">
          <p>
            원작: ${esc(book.author)}, <em>${esc(book.subtitle || book.title)}</em>${book.year ? ` (${esc(book.year)})` : ''}<br />
            이 웹북은 정보전달과 학습을 위해 쉬운 한국어 구어체와 인터랙티브 시각화로 재구성한 요약·해설서입니다.
          </p>
        </footer>
      </main>
    </div>
  `;

  // DOM References
  const tocList = document.getElementById('tocList');
  const chapterContainer = document.getElementById('chapterContainer');
  const chapterNav = document.getElementById('chapterNav');
  const topbarChapterTitle = document.getElementById('topbarChapterTitle');
  const progressFill = document.getElementById('progressFill');
  const completionText = document.getElementById('completionText');
  const completionBar = document.getElementById('completionBar');
  const sidebar = document.getElementById('sidebar');
  const reader = document.getElementById('reader');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const menuToggle = document.getElementById('menuToggle');
  const closeSidebar = document.getElementById('closeSidebar');
  const settingsToggle = document.getElementById('settingsToggle');
  const settingsPopover = document.getElementById('settingsPopover');
  const fontSizeIndicator = document.getElementById('fontSizeIndicator');

  let currentIndex = 0;
  const defaultFontSize = window.innerWidth <= 680 ? 16 : 18;
  let fontSize = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize) || String(defaultFontSize), 10);
  let readSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.readChapters) || '[]'));

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeSet === theme);
    });
  }

  function applyFontSize(size) {
    fontSize = Math.min(24, Math.max(14, size));
    document.documentElement.style.setProperty('--reader-font-size', fontSize + 'px');
    localStorage.setItem(STORAGE_KEYS.fontSize, String(fontSize));
    if (fontSizeIndicator) fontSizeIndicator.textContent = fontSize + 'px';
  }

  function saveReadProgress(chapterId) {
    readSet.add(chapterId);
    localStorage.setItem(STORAGE_KEYS.readChapters, JSON.stringify([...readSet]));
    localStorage.setItem(`webbook_total_chapters_${slug}`, String(chapters.length));
    updateCompletionUI();
  }

  function updateCompletionUI() {
    const pct = Math.round((readSet.size / chapters.length) * 100);
    completionText.textContent = pct + '%';
    completionBar.style.width = pct + '%';
  }

  function renderTOC() {
    tocList.innerHTML = chapters
      .map((ch, idx) => {
        const isActive = idx === currentIndex;
        const isRead = readSet.has(ch.id);
        return `
          <button class="toc-item ${isActive ? 'active' : ''}" data-index="${idx}">
            <span class="toc-badge">${esc(ch.badge)}</span>
            <span class="toc-meta">
              <span class="toc-title">${esc(ch.shortTitle)}</span>
              <span class="toc-sub">약 ${esc(ch.readTime || '4분')}</span>
            </span>
            <span class="toc-check">${isRead ? '✓' : ''}</span>
          </button>
        `;
      })
      .join('');

    tocList.querySelectorAll('.toc-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToChapter(parseInt(btn.dataset.index, 10), true);
        closeMobileDrawer();
      });
    });
  }

  function assembleBodyWithWidgets(ch) {
    let bodyHtml = ch.html || '';
    const widgets = ch.widgets || [];
    const renderedFlags = new Set();

    if (window.WebBookWidgets && widgets.length) {
      bodyHtml = bodyHtml.replace(/\{\{WIDGET_(\d+)\}\}/g, (_, numStr) => {
        const idx = Number(numStr);
        if (widgets[idx]) {
          renderedFlags.add(idx);
          return window.WebBookWidgets.renderWidgetHTML(widgets[idx], idx);
        }
        return '';
      });

      // Append any widgets not explicitly placed via {{WIDGET_i}}
      widgets.forEach((w, idx) => {
        if (!renderedFlags.has(idx)) {
          bodyHtml += window.WebBookWidgets.renderWidgetHTML(w, idx);
        }
      });
    }

    return bodyHtml;
  }

  function renderChapter(idx) {
    const ch = chapters[idx];
    if (!ch) return;

    currentIndex = idx;
    saveReadProgress(ch.id);
    topbarChapterTitle.textContent = `${ch.badge} · ${ch.shortTitle}`;

    if (ch.isCover) {
      chapterContainer.innerHTML = ch.html;
    } else {
      const bodyWithWidgets = assembleBodyWithWidgets(ch);
      chapterContainer.innerHTML = `
        <header class="chapter-header">
          <div class="chapter-eyebrow">
            <span>${esc(ch.badge)}</span>
            <span>·</span>
            <span>읽는 시간 약 ${esc(ch.readTime || '5분')}</span>
          </div>
          <h1 class="chapter-title">${esc(ch.title)}</h1>
          ${ch.engTitle ? `<p class="chapter-eng">${esc(ch.engTitle)}</p>` : ''}
          ${ch.tldr ? `<div class="chapter-tldr"><strong>📌 핵심 요약:</strong> ${esc(ch.tldr)}</div>` : ''}
        </header>
        <div class="chapter-body">
          ${bodyWithWidgets}
        </div>
      `;
    }

    renderBottomNav(idx);
    renderTOC();

    chapterContainer.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => goToChapterById(el.dataset.goto, true));
    });

    if (window.WebBookWidgets && ch.widgets && ch.widgets.length) {
      window.WebBookWidgets.bindWidgets(chapterContainer, ch.widgets, slug);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    updateScrollProgress();
  }

  function renderBottomNav(idx) {
    const prev = chapters[idx - 1];
    const next = chapters[idx + 1];

    chapterNav.innerHTML = `
      ${
        prev
          ? `<button class="nav-card prev" data-nav-index="${idx - 1}">
               <span class="nav-card-dir">← 이전 챕터</span>
               <span class="nav-card-title">${esc(prev.badge)}. ${esc(prev.shortTitle)}</span>
             </button>`
          : '<div></div>'
      }
      ${
        next
          ? `<button class="nav-card next" data-nav-index="${idx + 1}">
               <span class="nav-card-dir">다음 챕터 →</span>
               <span class="nav-card-title">${esc(next.badge)}. ${esc(next.shortTitle)}</span>
             </button>`
          : `<button class="nav-card next" data-nav-index="0">
               <span class="nav-card-dir">처음으로 ↺</span>
               <span class="nav-card-title">표지로 돌아가기</span>
             </button>`
      }
    `;

    chapterNav.querySelectorAll('[data-nav-index]').forEach((btn) => {
      btn.addEventListener('click', () => goToChapter(parseInt(btn.dataset.navIndex, 10), true));
    });
  }

  function goToChapter(idx, updateHash) {
    if (idx < 0 || idx >= chapters.length) return;
    if (updateHash) history.pushState(null, '', '#' + chapters[idx].id);
    renderChapter(idx);
  }

  function goToChapterById(id, updateHash) {
    const idx = chapters.findIndex((c) => c.id === id);
    goToChapter(idx >= 0 ? idx : 0, updateHash);
  }

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 100;
    progressFill.style.width = pct + '%';
  }

  function isMobile() { return window.innerWidth <= 960; }

  function closeMobileDrawer() {
    sidebar.classList.remove('mobile-open');
    drawerOverlay.classList.remove('open');
  }

  menuToggle.addEventListener('click', () => {
    if (isMobile()) {
      sidebar.classList.toggle('mobile-open');
      drawerOverlay.classList.toggle('open');
    } else {
      sidebar.classList.toggle('collapsed');
      reader.classList.toggle('expanded');
    }
  });

  closeSidebar.addEventListener('click', closeMobileDrawer);
  drawerOverlay.addEventListener('click', closeMobileDrawer);

  document.getElementById('brandLink').addEventListener('click', (e) => {
    e.preventDefault();
    goToChapter(0, true);
  });

  document.querySelectorAll('[data-theme-set]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });

  document.querySelectorAll('[data-font-action="decrease"]').forEach((btn) => {
    btn.addEventListener('click', () => applyFontSize(fontSize - 1));
  });
  document.querySelectorAll('[data-font-action="increase"]').forEach((btn) => {
    btn.addEventListener('click', () => applyFontSize(fontSize + 1));
  });

  if (settingsToggle && settingsPopover) {
    settingsToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = settingsPopover.classList.toggle('open');
      settingsToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!settingsPopover.contains(e.target) && e.target !== settingsToggle) {
        settingsPopover.classList.remove('open');
        settingsToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight' && currentIndex < chapters.length - 1) {
      goToChapter(currentIndex + 1, true);
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
      goToChapter(currentIndex - 1, true);
    }
  });

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('hashchange', () => {
    const hashId = location.hash.replace('#', '') || 'cover';
    goToChapterById(hashId, false);
  });

  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || 'light');
  applyFontSize(fontSize);
  updateCompletionUI();

  const initialHash = location.hash.replace('#', '') || 'cover';
  goToChapterById(initialHash, false);
})();
