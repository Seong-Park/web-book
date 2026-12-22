/* ==========================================================================
   Web Book Shared Reader Controller (reader/reader.js)
   Bookstore Detail Cover + Social Bookmark/Like/Quote-Copy + Zero-Image Widgets
   ========================================================================== */

(function () {
  const book = window.BOOK_DATA;
  if (!book) return;

  const slug = book.slug || 'book';
  const STORAGE_KEYS = {
    theme: 'webbook_theme',
    fontSize: 'webbook_font_size',
    readChapters: `webbook_read_chapters_${slug}`,
    bookmarks: 'webbook_bookmarks',
    likes: 'webbook_likes'
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); }
    catch { return new Set(); }
  }

  function toggleSet(key, val) {
    const s = getSet(key);
    if (s.has(val)) s.delete(val);
    else s.add(val);
    localStorage.setItem(key, JSON.stringify([...s]));
    return s.has(val);
  }

  const ICONS = {
    menu: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    close: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    bookmark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
  };

  // Build normalized chapter list
  const chapters = [];
  const coverObj = book.cover || {};
  const tierLabel = book.sourceTier === 'original' ? '원문 직접 기반' : '오픈소스 · 공개자료 교차검증';
  const coverSvg = window.WebBookVisuals ? window.WebBookVisuals.renderCoverSVG(book) : '';

  chapters.push({
    id: 'cover',
    badge: '표지',
    shortTitle: '도서 소개 · 핵심 구조',
    title: book.title,
    engTitle: book.subtitle || '',
    readTime: '2분',
    isCover: true,
    html: `
      <section class="book-detail-hero">
        <div class="book-cover-frame">${coverSvg}</div>
        <div class="book-detail-meta">
          <div class="detail-badges">
            <span class="detail-cat">${esc(book.category || '정보전달 웹북')}</span>
            <span class="detail-tier">${esc(tierLabel)}</span>
          </div>
          <h1 class="cover-title">${esc(book.title)}</h1>
          ${book.subtitle ? `<p class="cover-eng">${esc(book.subtitle)}</p>` : ''}
          <p class="cover-author-line">${esc(book.author)}${book.year ? ` · ${esc(book.year)}` : ''}</p>
          ${coverObj.thesis ? `<div class="cover-thesis">${esc(coverObj.thesis)}</div>` : ''}
          <div class="cover-actions">
            <button class="btn-primary" data-goto="${esc((book.chapters && book.chapters[0] && book.chapters[0].id) || 'prologue')}">첫 장부터 읽기</button>
            <button class="btn-secondary" id="coverBookmarkBtn" type="button">${ICONS.bookmark} <span>서재에 담기</span></button>
            <button class="btn-secondary" id="coverLikeBtn" type="button">${ICONS.heart} <span>추천</span></button>
          </div>
        </div>
      </section>

      ${
        Array.isArray(coverObj.takeaways) && coverObj.takeaways.length
          ? `
        <h2 class="cover-section-heading">이 책에서 얻어갈 핵심 인사이트</h2>
        <div class="takeaways-box">
          <ul class="takeaways-list">
            ${coverObj.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}
          </ul>
        </div>`
          : ''
      }

      ${
        Array.isArray(coverObj.highlights) && coverObj.highlights.length
          ? `
        <h2 class="cover-section-heading">전체 구성 한눈에 보기</h2>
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

      <div class="callout tip">
        <div class="callout-title">읽기 안내</div>
        <p>
          본문 곳곳의 인용문은 클릭 한 번으로 복사해 공유할 수 있으며, 키보드 방향키(← / →)로 챕터를 빠르게 넘길 수 있습니다.
          우측 상단에서 글자 크기와 밝음·세피아·다크 모드를 조정해 보세요.
        </p>
      </div>
    `
  });

  (book.chapters || []).forEach((ch) => chapters.push(ch));

  if (book.appendix) {
    const app = book.appendix;
    const glossaryHtml =
      Array.isArray(app.glossary) && app.glossary.length
        ? `
        <h2>핵심 용어 사전</h2>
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
        <h2>원문 및 참고 자료 출처</h2>
        <div class="callout easy">
          <div class="callout-title">자료 조사 및 저작권 안내</div>
          <p>${esc(app.copyrightNote || '이 웹북은 원작의 핵심 논지와 근거를 학습용 한국어 해설과 데이터 시각화로 재구성한 교육용 요약서입니다.')}</p>
        </div>
        <ul class="ref-list">
          ${app.references
            .map(
              (r, i) => `
            <li class="ref-item">
              <strong>${i + 1}. ${esc(r.title)}</strong>
              ${r.desc ? `${esc(r.desc)}` : ''}
              ${r.url ? `<br /><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.linkLabel || r.url)}</a>` : ''}
            </li>`
            )
            .join('')}
        </ul>`
        : '';

    const appWidgets = [];
    if (Array.isArray(app.quiz) && app.quiz.length) {
      appWidgets.push({
        type: 'quiz',
        title: '완독 점검 퀴즈',
        desc: '방금 읽은 핵심 내용을 확인해 보세요. 보기를 선택하면 바로 해설이 표시됩니다.',
        questions: app.quiz
      });
    }

    chapters.push({
      id: 'appendix',
      badge: '부록',
      shortTitle: '용어 사전 · 퀴즈 · 출처',
      title: '핵심 용어 사전, 완독 퀴즈 및 출처',
      engTitle: 'Glossary, Quiz & References',
      readTime: '4분',
      tldr: app.tldr || '핵심 용어 정리와 완독 점검 퀴즈, 조사에 활용한 원문 및 오픈소스 출처 목록입니다.',
      html: `${glossaryHtml}{{WIDGET_0}}${refsHtml}`,
      widgets: appWidgets
    });
  }

  document.body.innerHTML = `
    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" id="progressFill"></div>
    </div>

    <header class="topbar" id="topbar">
      <div class="topbar-left">
        <button class="icon-btn" id="menuToggle" aria-label="목차 열기" title="목차 열기">${ICONS.menu}</button>
        <a href="../" class="library-back-btn" title="전체 서재로 돌아가기">${ICONS.back} 서재</a>
        <a href="#cover" class="brand" id="brandLink">
          <span class="brand-title">${esc(book.title)}</span>
        </a>
      </div>

      <div class="topbar-center" id="topbarChapterTitle">표지</div>

      <div class="topbar-right">
        <button class="icon-btn" id="topBookmarkBtn" aria-label="내 서재에 담기" title="내 서재에 담기">${ICONS.bookmark}</button>
        <div class="desktop-controls">
          <div class="font-controls" role="group" aria-label="글자 크기 조절">
            <button class="text-btn" data-font-action="decrease" aria-label="글자 작게">가-</button>
            <button class="text-btn" data-font-action="increase" aria-label="글자 크게">가+</button>
          </div>
          <div class="theme-controls" role="group" aria-label="화면 테마 선택">
            <button class="theme-dot light" data-theme-set="light" title="밝은 모드" aria-label="밝은 모드"></button>
            <button class="theme-dot sepia" data-theme-set="sepia" title="세피아 모드" aria-label="세피아 모드"></button>
            <button class="theme-dot dark" data-theme-set="dark" title="다크 모드" aria-label="다크 모드"></button>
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
            <p class="sidebar-eyebrow">${esc(book.category || '웹북')}</p>
            <h2 class="sidebar-book-title">${esc(book.title)}</h2>
          </div>
          <button class="icon-btn mobile-only" id="closeSidebar" aria-label="목차 닫기">${ICONS.close}</button>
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
          <p>원문·오픈소스 기반 데이터 시각화 해설서</p>
        </div>
      </aside>

      <main class="reader" id="reader">
        <article class="chapter-container" id="chapterContainer"></article>
        <nav class="chapter-nav" id="chapterNav" aria-label="이전/다음 챕터 이동"></nav>
        <footer class="book-footer">
          <p>
            원작: ${esc(book.author)}, <em>${esc(book.subtitle || book.title)}</em>${book.year ? ` (${esc(book.year)})` : ''}<br />
            이 웹북은 정보전달과 학습을 위해 쉬운 한국어 해설과 데이터 시각화로 재구성한 디지털 북입니다.
          </p>
        </footer>
      </main>
    </div>
  `;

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
  const topBookmarkBtn = document.getElementById('topBookmarkBtn');

  let currentIndex = 0;
  const defaultFontSize = window.innerWidth <= 680 ? 16 : 18;
  let fontSize = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize) || String(defaultFontSize), 10);
  let readSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.readChapters) || '[]'));

  function syncSocialButtons() {
    const isSaved = getSet(STORAGE_KEYS.bookmarks).has(slug);
    const isLiked = getSet(STORAGE_KEYS.likes).has(slug);
    topBookmarkBtn.classList.toggle('bookmarked', isSaved);
    topBookmarkBtn.setAttribute('aria-pressed', String(isSaved));
    const cb = document.getElementById('coverBookmarkBtn');
    if (cb) {
      cb.classList.toggle('bookmarked', isSaved);
      const sp = cb.querySelector('span');
      if (sp) sp.textContent = isSaved ? '내 서재에 담김' : '서재에 담기';
    }
    const cl = document.getElementById('coverLikeBtn');
    if (cl) {
      cl.classList.toggle('liked', isLiked);
      const sp = cl.querySelector('span');
      if (sp) sp.textContent = isLiked ? '추천함' : '추천';
    }
  }

  topBookmarkBtn.addEventListener('click', () => {
    toggleSet(STORAGE_KEYS.bookmarks, slug);
    syncSocialButtons();
  });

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
              <span class="toc-sub">약 ${esc(ch.readTime || '5분')}</span>
            </span>
            <span class="toc-check" aria-hidden="true">${isRead ? ICONS.check : ''}</span>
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

      widgets.forEach((w, idx) => {
        if (!renderedFlags.has(idx)) {
          bodyHtml += window.WebBookWidgets.renderWidgetHTML(w, idx);
        }
      });
    }

    return bodyHtml;
  }

  function enhanceBlockquotes() {
    chapterContainer.querySelectorAll('.chapter-body blockquote').forEach((bq) => {
      const text = bq.textContent.trim();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quote-copy-btn';
      btn.innerHTML = `${ICONS.copy} <span>인용 복사</span>`;
      btn.addEventListener('click', () => {
        const shareStr = `${text} — ${book.author}, 《${book.title}》`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareStr).catch(() => {});
        }
        const sp = btn.querySelector('span');
        sp.textContent = '복사됨';
        setTimeout(() => { sp.textContent = '인용 복사'; }, 1800);
      });
      bq.appendChild(document.createElement('br'));
      bq.appendChild(btn);
    });
  }

  function renderChapter(idx) {
    const ch = chapters[idx];
    if (!ch) return;

    currentIndex = idx;
    saveReadProgress(ch.id);
    topbarChapterTitle.textContent = `${ch.badge} · ${ch.shortTitle}`;

    if (ch.isCover) {
      chapterContainer.innerHTML = ch.html;
      const cb = document.getElementById('coverBookmarkBtn');
      if (cb) cb.addEventListener('click', () => { toggleSet(STORAGE_KEYS.bookmarks, slug); syncSocialButtons(); });
      const cl = document.getElementById('coverLikeBtn');
      if (cl) cl.addEventListener('click', () => { toggleSet(STORAGE_KEYS.likes, slug); syncSocialButtons(); });
      syncSocialButtons();
    } else {
      const bodyWithWidgets = assembleBodyWithWidgets(ch);
      chapterContainer.innerHTML = `
        <header class="chapter-header">
          <div class="chapter-eyebrow">
            <span>${esc(ch.badge)}</span>
            <span>읽는 시간 약 ${esc(ch.readTime || '5분')}</span>
          </div>
          <h1 class="chapter-title">${esc(ch.title)}</h1>
          ${ch.engTitle ? `<p class="chapter-eng">${esc(ch.engTitle)}</p>` : ''}
          ${ch.tldr ? `<div class="chapter-tldr"><strong>핵심 요약:</strong> ${esc(ch.tldr)}</div>` : ''}
        </header>
        <div class="chapter-body">
          ${bodyWithWidgets}
        </div>
      `;
      enhanceBlockquotes();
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
               <span class="nav-card-dir">이전 챕터</span>
               <span class="nav-card-title">${esc(prev.badge)}. ${esc(prev.shortTitle)}</span>
             </button>`
          : '<div></div>'
      }
      ${
        next
          ? `<button class="nav-card next" data-nav-index="${idx + 1}">
               <span class="nav-card-dir">다음 챕터</span>
               <span class="nav-card-title">${esc(next.badge)}. ${esc(next.shortTitle)}</span>
             </button>`
          : `<button class="nav-card next" data-nav-index="0">
               <span class="nav-card-dir">처음으로</span>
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
  syncSocialButtons();
  updateCompletionUI();

  const initialHash = location.hash.replace('#', '') || 'cover';
  goToChapterById(initialHash, false);
})();
