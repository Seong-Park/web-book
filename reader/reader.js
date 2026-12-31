/* ==========================================================================
   Web Book Shared Reader Controller — Continuous Infinite-Scroll Experience
   Renders the entire book as one seamless vertical reading flow with
   IntersectionObserver chapter tracking + Floating Reader Remote Control.
   ========================================================================== */

(function () {
  const book = window.BOOK_DATA;
  if (!book) return;

  const slug = book.slug || 'book';
  const BASE_PREFIX = typeof window.BOOK_BASE_PREFIX === 'string' ? window.BOOK_BASE_PREFIX : '../';
  const BACK_HREF = typeof window.BOOK_BACK_HREF === 'string' ? window.BOOK_BACK_HREF : BASE_PREFIX;
  const BACK_LABEL = typeof window.BOOK_BACK_LABEL === 'string' ? window.BOOK_BACK_LABEL : '서재';
  const BACK_END_LABEL = typeof window.BOOK_BACK_END_LABEL === 'string' ? window.BOOK_BACK_END_LABEL : '서재로 돌아가기';
  const ENGINE_BASE = ((document.currentScript && document.currentScript.src) || '').replace(/reader\.js(?:[?#].*)?$/, '') || `${BASE_PREFIX}reader/`;
  const STORAGE_KEYS = {
    theme: 'webbook_theme',
    fontSize: 'webbook_font_size',
    readChapters: `webbook_read_chapters_${slug}`,
    scrollPos: `webbook_scroll_${slug}`,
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
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    bookmark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    up: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    down: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    top: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
    theme: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" fill-opacity="0.25"/></svg>',
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    pdf: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="12" x2="12" y2="18"/><polyline points="9 15 12 18 15 15"/></svg>'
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
            <button class="btn-primary" data-goto="${esc((book.chapters && book.chapters[0] && book.chapters[0].id) || 'prologue')}">이어서 쭉 읽기</button>
            <button class="btn-secondary" id="coverOriginalBtn" type="button">원문 보기</button>
            <button class="btn-secondary" id="coverBookmarkBtn" type="button">${ICONS.bookmark} <span>서재에 담기</span></button>
            <button class="btn-secondary" id="coverLikeBtn" type="button">${ICONS.heart} <span>추천</span></button>
            <button class="btn-secondary" id="coverPdfBtn" type="button" data-pdf-action>${ICONS.pdf} <span>PDF로 저장</span></button>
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
    `
  });

  // Insert body chapters, placing dedicated Must-Read Excerpts section right before playbook (or after body)
  const rawChapters = book.chapters || [];
  const excerptsData = Array.isArray(book.excerpts) && book.excerpts.length ? book.excerpts : null;

  function buildExcerptsChapter(items) {
    const cardsHtml = items
      .map(
        (ex, i) => `
        <article class="excerpt-card" data-excerpt-idx="${i}">
          <span class="excerpt-loc">${esc(ex.location || `핵심 발췌 ${i + 1}`)}</span>
          <p class="excerpt-text">“${esc(ex.quote)}”</p>
          ${ex.original ? `<p class="excerpt-orig">${esc(ex.original)}</p>` : ''}
          <div class="excerpt-why"><strong>왜 반드시 읽어야 하는가:</strong> ${esc(ex.why)}</div>
          <div class="excerpt-foot">
            <span class="excerpt-ref-note">${esc(ex.sourceNote || (book.sourceTier === 'original' ? '퍼블릭 도메인 원문 발췌' : '공정 이용 핵심 구절 및 원서 필독 지점'))}</span>
            <div style="display:inline-flex;gap:6px;">
              <button type="button" class="quote-copy-btn excerpt-card-btn" data-card-quote="${esc(ex.quote)}" data-card-loc="${esc(ex.location || '')}"><span>이미지 카드</span></button>
              <button type="button" class="quote-copy-btn excerpt-copy-btn" data-copy-text="${esc(`“${ex.quote}” — ${book.author}, 《${book.title}》 (${ex.location || ''})`)}">${ICONS.copy} <span>발췌 복사</span></button>
            </div>
          </div>
        </article>`
      )
      .join('');

    return {
      id: 'excerpts',
      badge: '핵심 발췌',
      shortTitle: '반드시 읽어야 할 핵심 대목',
      title: '이 책에서 반드시 읽어야 할 핵심 발췌',
      engTitle: 'Must-Read Passages & Key Reading Map',
      readTime: '4분',
      tldr:
        book.sourceTier === 'original'
          ? '원문 전체에서 사상의 정수가 응축된 결정적 구절들을 장·절 출처와 함께 엄선해 원문·번역·해설로 묶었다.'
          : '저작권을 준수하는 범위에서 저자의 핵심 논지가 응축된 대표 문장과 공개 강연 원문, 그리고 원서에서 반드시 직접 펼쳐 읽어야 할 핵심 장을 정리했다.',
      html: `<div class="excerpt-stack">${cardsHtml}</div>`
    };
  }

  let excerptsInserted = false;
  rawChapters.forEach((ch) => {
    if (excerptsData && !excerptsInserted && ch.id === 'playbook') {
      chapters.push(buildExcerptsChapter(excerptsData));
      excerptsInserted = true;
    }
    chapters.push(ch);
  });
  if (excerptsData && !excerptsInserted) {
    chapters.push(buildExcerptsChapter(excerptsData));
  }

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

  // Assemble ALL chapters into a continuous single-page stream with unique widget keys
  const widgetMap = {};
  const fullStreamHtml = chapters
    .map((ch, chIdx) => {
      if (ch.isCover) {
        return `<section class="book-section is-cover" id="${esc(ch.id)}" data-chapter-idx="${chIdx}">${ch.html}</section>`;
      }

      let bodyHtml = ch.html || '';
      const widgets = ch.widgets || [];
      const renderedFlags = new Set();

      if (window.WebBookWidgets && widgets.length) {
        bodyHtml = bodyHtml.replace(/\{\{WIDGET_(\d+)\}\}/g, (_, numStr) => {
          const wIdx = Number(numStr);
          if (widgets[wIdx]) {
            const wKey = `${chIdx}-${wIdx}`;
            widgetMap[wKey] = widgets[wIdx];
            renderedFlags.add(wIdx);
            return window.WebBookWidgets.renderWidgetHTML(widgets[wIdx], wKey);
          }
          return '';
        });

        widgets.forEach((w, wIdx) => {
          if (!renderedFlags.has(wIdx)) {
            const wKey = `${chIdx}-${wIdx}`;
            widgetMap[wKey] = w;
            bodyHtml += window.WebBookWidgets.renderWidgetHTML(w, wKey);
          }
        });
      }

      return `
        <section class="book-section" id="${esc(ch.id)}" data-chapter-idx="${chIdx}">
          <div class="chapter-divider" aria-hidden="true"><span>${esc(ch.badge)}</span></div>
          <header class="chapter-header">
            <div class="chapter-eyebrow">
              <span>${esc(ch.badge)}</span>
              <span>읽는 시간 약 ${esc(ch.readTime || '5분')}</span>
            </div>
            <h2 class="chapter-title">${esc(ch.title)}</h2>
            ${ch.engTitle ? `<p class="chapter-eng">${esc(ch.engTitle)}</p>` : ''}
            ${ch.tldr ? `<div class="chapter-tldr"><strong>핵심 요약:</strong> ${esc(ch.tldr)}</div>` : ''}
          </header>
          <div class="chapter-body">
            ${bodyHtml}
          </div>
        </section>
      `;
    })
    .join('');

  document.body.innerHTML = `
    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" id="progressFill"></div>
    </div>

    <header class="topbar" id="topbar">
      <div class="topbar-left">
        <button class="icon-btn" id="menuToggle" aria-label="목차 열기" title="목차 열기">${ICONS.menu}</button>
        <a href="${esc(BACK_HREF)}" class="library-back-btn" title="${esc(BACK_END_LABEL)}">${ICONS.back} ${esc(BACK_LABEL)}</a>
        <a href="#cover" class="brand" id="brandLink">
          <span class="brand-title">${esc(book.title)}</span>
        </a>
      </div>

      <div class="topbar-center" id="topbarChapterTitle">표지 · 도서 소개</div>

      <div class="topbar-right">
        <span class="topbar-pct" id="topbarPct">0%</span>
        <button class="icon-btn" id="topSearchBtn" aria-label="책 내 및 전체 빠른 검색" title="빠른 검색 (Cmd/Ctrl + K 또는 /)">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </button>
        <button class="icon-btn" id="topPdfBtn" type="button" data-pdf-action aria-label="책 전체를 PDF로 저장" title="책 전체를 PDF로 저장">${ICONS.pdf}</button>
        <button class="icon-btn" id="topBookmarkBtn" aria-label="내 서재에 담기" title="내 서재에 담기">${ICONS.bookmark}</button>
        <button class="aa-btn" id="settingsToggle" aria-label="글자 크기 및 화면 테마 설정" aria-expanded="false">Aa</button>
      </div>
    </header>

    <div class="settings-popover" id="settingsPopover" role="dialog" aria-label="읽기 화면 설정">
      <div class="settings-row">
        <span class="settings-label">글자 크기</span>
        <div class="font-controls">
          <button class="text-btn" data-font-action="decrease" type="button">가-</button>
          <span class="font-size-indicator" id="fontSizeIndicator">18px</span>
          <button class="text-btn" data-font-action="increase" type="button">가+</button>
        </div>
      </div>
      <div class="settings-row">
        <span class="settings-label">화면 테마</span>
        <div class="theme-pills">
          <button class="theme-pill" data-theme-set="light" type="button">밝음</button>
          <button class="theme-pill" data-theme-set="sepia" type="button">세피아</button>
          <button class="theme-pill" data-theme-set="dark" type="button">다크</button>
        </div>
      </div>
    </div>

    <div class="drawer-overlay" id="drawerOverlay"></div>

    <div class="book-shell">
      <aside class="sidebar collapsed" id="sidebar" aria-label="책 목차">
        <div class="sidebar-header">
          <div>
            <p class="sidebar-eyebrow">${esc(book.category || '웹북')}</p>
            <h2 class="sidebar-book-title">${esc(book.title)}</h2>
          </div>
          <button class="icon-btn" id="closeSidebar" aria-label="목차 닫기">${ICONS.close}</button>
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
          <p>문장을 드래그해 직접 형광펜·메모를 남길 수 있습니다.</p>
        </div>
      </aside>

      <main class="reader expanded" id="reader">
        <article class="chapter-container continuous-stream" id="chapterContainer">
          ${fullStreamHtml}
          <section id="bookNotesSlot" aria-label="이 책의 내 밑줄 노트"></section>
          <div class="book-end-card" id="bookEndCard">
            <p class="book-end-kicker">완독을 축하합니다</p>
            <h3>《${esc(book.title)}》을 모두 읽었습니다</h3>
            <p>${book.isBibleBook ? '성경 66권 아카이브로 돌아가 다른 성경 권과 학파별 해석을 이어서 탐험해 보세요.' : '서재로 돌아가 다른 11대 분야의 지식 웹북도 이어서 읽어보세요.'}</p>
            <div class="book-end-actions">
              <a href="${esc(BACK_HREF)}" class="btn-primary">${esc(BACK_END_LABEL)}</a>
              <button type="button" class="btn-secondary" id="backToTopEndBtn">맨 위로 올라가기</button>
            </div>
          </div>
        </article>
        <footer class="book-footer">
          <p>
            원작: ${esc(book.author)}, <em>${esc(book.subtitle || book.title)}</em>${book.year ? ` (${esc(book.year)})` : ''}<br />
            이 웹북은 정보전달과 학습을 위해 쉬운 한국어 해설과 데이터 시각화로 재구성한 디지털 북입니다.
          </p>
        </footer>
      </main>
    </div>

    <!-- Floating Reader Remote Control (Side Dock on Desktop, Bottom Dock on Mobile) -->
    <aside class="reader-remote" id="readerRemote" aria-label="웹북 읽기 리모컨">
      <button class="remote-btn" id="remoteTocBtn" type="button" data-tip="목차 열기" aria-label="목차 열기">
        ${ICONS.menu}
        <span class="remote-label">목차</span>
      </button>
      <button class="remote-btn" id="remotePrevBtn" type="button" data-tip="이전 챕터 (←)" aria-label="이전 챕터">
        ${ICONS.up}
        <span class="remote-label">이전장</span>
      </button>
      <div class="remote-ring-wrap" title="현재 읽기 진행률">
        <svg class="remote-ring-svg" viewBox="0 0 40 40" aria-hidden="true">
          <circle class="remote-ring-track" cx="20" cy="20" r="16"/>
          <circle class="remote-ring-fill" id="remoteRingFill" cx="20" cy="20" r="16" stroke-dasharray="100.53" stroke-dashoffset="100.53"/>
        </svg>
        <span class="remote-ring-text" id="remotePct">0%</span>
      </div>
      <button class="remote-btn" id="remoteNextBtn" type="button" data-tip="다음 챕터 (→)" aria-label="다음 챕터">
        ${ICONS.down}
        <span class="remote-label">다음장</span>
      </button>
      <div class="remote-sep" aria-hidden="true"></div>
      <button class="remote-btn desktop-remote-only" data-font-action="decrease" type="button" data-tip="글자 작게" aria-label="글자 작게">
        <span class="remote-txt">가-</span>
      </button>
      <button class="remote-btn desktop-remote-only" data-font-action="increase" type="button" data-tip="글자 크게" aria-label="글자 크게">
        <span class="remote-txt">가+</span>
      </button>
      <button class="remote-btn desktop-remote-only" id="remoteThemeBtn" type="button" data-tip="테마 전환 (밝음·세피아·다크)" aria-label="테마 전환">
        ${ICONS.theme}
        <span class="remote-label" id="remoteThemeLabel">밝음</span>
      </button>
      <button class="remote-btn" id="remoteTtsBtn" type="button" data-tip="오디오북 낭독 (TTS)" aria-label="오디오북 낭독">
        <span id="remoteTtsIcon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></span>
        <span class="remote-label" id="remoteTtsLabel">듣기</span>
      </button>
      <button class="remote-btn" id="remoteAutoScrollBtn" type="button" data-tip="자동 스크롤 켜기/끄기" aria-label="자동 스크롤">
        <span id="remoteAutoIcon">${ICONS.play}</span>
        <span class="remote-label" id="remoteAutoLabel">자동</span>
      </button>
      <button class="remote-btn mobile-remote-only" id="remoteAaBtn" type="button" data-tip="화면 설정" aria-label="화면 설정">
        <span class="remote-txt">Aa</span>
      </button>
      <button class="remote-btn" id="remoteTopBtn" type="button" data-tip="맨 위로 이동" aria-label="맨 위로">
        ${ICONS.top}
        <span class="remote-label">위로</span>
      </button>
    </aside>
  `;

  // DOM References
  const tocList = document.getElementById('tocList');
  const chapterContainer = document.getElementById('chapterContainer');
  const topbarChapterTitle = document.getElementById('topbarChapterTitle');
  const topbarPct = document.getElementById('topbarPct');
  const progressFill = document.getElementById('progressFill');
  const completionText = document.getElementById('completionText');
  const completionBar = document.getElementById('completionBar');
  const sidebar = document.getElementById('sidebar');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const menuToggle = document.getElementById('menuToggle');
  const closeSidebar = document.getElementById('closeSidebar');
  const settingsToggle = document.getElementById('settingsToggle');
  const settingsPopover = document.getElementById('settingsPopover');
  const fontSizeIndicator = document.getElementById('fontSizeIndicator');
  const topBookmarkBtn = document.getElementById('topBookmarkBtn');
  const remotePct = document.getElementById('remotePct');
  const remoteThemeBtn = document.getElementById('remoteThemeBtn');
  const remoteThemeLabel = document.getElementById('remoteThemeLabel');
  const remoteAutoScrollBtn = document.getElementById('remoteAutoScrollBtn');
  const remoteAutoIcon = document.getElementById('remoteAutoIcon');
  const remoteAutoLabel = document.getElementById('remoteAutoLabel');

  const THEMES = ['light', 'sepia', 'dark'];
  const THEME_LABELS = { light: '밝음', sepia: '세피아', dark: '다크' };

  let currentIndex = 0;
  let currentTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  const defaultFontSize = window.innerWidth <= 680 ? 16 : 18;
  let fontSize = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize) || String(defaultFontSize), 10);
  let readSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.readChapters) || '[]'));

  // Auto-scroll state
  let autoScrollRaf = null;
  let autoScrolling = false;
  let lastFrameTime = 0;

  function stopAutoScroll() {
    autoScrolling = false;
    if (autoScrollRaf) cancelAnimationFrame(autoScrollRaf);
    autoScrollRaf = null;
    remoteAutoScrollBtn.classList.remove('active');
    remoteAutoIcon.innerHTML = ICONS.play;
    remoteAutoLabel.textContent = '자동';
  }

  function startAutoScroll() {
    autoScrolling = true;
    lastFrameTime = performance.now();
    remoteAutoScrollBtn.classList.add('active');
    remoteAutoIcon.innerHTML = ICONS.pause;
    remoteAutoLabel.textContent = '정지';

    const tick = (now) => {
      if (!autoScrolling) return;
      const dt = Math.min(50, now - lastFrameTime);
      lastFrameTime = now;
      window.scrollBy(0, (dt / 1000) * 52);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        stopAutoScroll();
        return;
      }
      autoScrollRaf = requestAnimationFrame(tick);
    };
    autoScrollRaf = requestAnimationFrame(tick);
  }

  remoteAutoScrollBtn.addEventListener('click', () => {
    if (autoScrolling) stopAutoScroll();
    else startAutoScroll();
  });

  // Stop auto-scroll cleanly if user manually interacts via wheel/touch
  ['wheel', 'touchstart'].forEach((evt) => {
    window.addEventListener(evt, () => { if (autoScrolling) stopAutoScroll(); }, { passive: true });
  });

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

  function applyTheme(theme) {
    currentTheme = THEMES.includes(theme) ? theme : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeSet === currentTheme);
    });
    if (remoteThemeLabel) remoteThemeLabel.textContent = THEME_LABELS[currentTheme];
  }

  function applyFontSize(size) {
    fontSize = Math.min(24, Math.max(14, size));
    document.documentElement.style.setProperty('--reader-font-size', fontSize + 'px');
    localStorage.setItem(STORAGE_KEYS.fontSize, String(fontSize));
    if (fontSizeIndicator) fontSizeIndicator.textContent = fontSize + 'px';
  }

  function markChapterRead(chapterId) {
    if (!readSet.has(chapterId)) {
      readSet.add(chapterId);
      localStorage.setItem(STORAGE_KEYS.readChapters, JSON.stringify([...readSet]));
      localStorage.setItem(`webbook_total_chapters_${slug}`, String(chapters.length));
      updateCompletionUI();
      renderTOC();
    }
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
          <button class="toc-item ${isActive ? 'active' : ''}" data-index="${idx}" type="button">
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
        scrollToChapter(parseInt(btn.dataset.index, 10));
        closeDrawer();
      });
    });
  }

  function scrollToChapter(idx) {
    const clamped = Math.max(0, Math.min(chapters.length - 1, idx));
    const el = document.getElementById(chapters[clamped].id);
    if (!el) return;
    stopAutoScroll();
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    history.replaceState(null, '', '#' + chapters[clamped].id);
  }

  function openDrawer() {
    sidebar.classList.remove('collapsed');
    sidebar.classList.add('mobile-open');
    drawerOverlay.classList.add('open');
  }

  function closeDrawer() {
    sidebar.classList.add('collapsed');
    sidebar.classList.remove('mobile-open');
    drawerOverlay.classList.remove('open');
  }

  function toggleDrawer() {
    if (sidebar.classList.contains('mobile-open')) closeDrawer();
    else openDrawer();
  }

  // Bind all chapter interactions & widgets once across the full stream
  chapterContainer.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = chapters.findIndex((c) => c.id === el.dataset.goto);
      if (idx >= 0) scrollToChapter(idx);
    });
  });

  const remoteRingFill = document.getElementById('remoteRingFill');
  const RING_CIRC = 100.53;
  const motion = window.WebBookMotion;
  let celebratedEnd = false;

  function handleBookmarkToggle(btn) {
    const nowSaved = toggleSet(STORAGE_KEYS.bookmarks, slug);
    syncSocialButtons();
    if (!motion) return;
    if (nowSaved) {
      motion.burstAt(btn, ['#1e40af', '#60a5fa', '#f59e0b']);
      motion.showToast(`《${book.title}》을 내 서재에 담았습니다.`);
    } else {
      motion.showToast(`《${book.title}》을 내 서재에서 뺐습니다.`, {
        actionLabel: '실행취소',
        onAction: () => {
          toggleSet(STORAGE_KEYS.bookmarks, slug);
          syncSocialButtons();
        }
      });
    }
  }

  const cb = document.getElementById('coverBookmarkBtn');
  if (cb) cb.addEventListener('click', () => handleBookmarkToggle(cb));
  const cl = document.getElementById('coverLikeBtn');
  if (cl) {
    cl.addEventListener('click', () => {
      const nowLiked = toggleSet(STORAGE_KEYS.likes, slug);
      syncSocialButtons();
      if (nowLiked && motion) {
        motion.burstAt(cl);
        motion.showToast('이 책을 추천했습니다.');
      }
    });
  }
  topBookmarkBtn.addEventListener('click', () => handleBookmarkToggle(topBookmarkBtn));

  const backToTopEndBtn = document.getElementById('backToTopEndBtn');
  if (backToTopEndBtn) backToTopEndBtn.addEventListener('click', () => scrollToChapter(0));

  // Enhance all blockquotes across the entire book with 1-click copy + Quote Card PNG
  chapterContainer.querySelectorAll('.chapter-body blockquote').forEach((bq) => {
    const text = bq.textContent.trim();
    const row = document.createElement('div');
    row.style.cssText = 'display:inline-flex;gap:6px;margin-top:8px;flex-wrap:wrap;';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quote-copy-btn';
    btn.style.marginTop = '0';
    btn.innerHTML = `${ICONS.copy} <span>인용 복사</span>`;
    btn.addEventListener('click', () => {
      const shareStr = `${text} — ${book.author}, 《${book.title}》`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareStr).catch(() => {});
      }
      const sp = btn.querySelector('span');
      sp.textContent = '복사됨';
      if (motion) motion.showToast('인용 문장이 클립보드에 복사되었습니다.');
      setTimeout(() => { sp.textContent = '인용 복사'; }, 1800);
    });
    row.appendChild(btn);

    if (window.WebBookFeatures) {
      const cardBtn = document.createElement('button');
      cardBtn.type = 'button';
      cardBtn.className = 'quote-copy-btn';
      cardBtn.style.marginTop = '0';
      cardBtn.innerHTML = '<span>이미지 카드</span>';
      cardBtn.addEventListener('click', () => {
        window.WebBookFeatures.openQuoteCardModal({
          quote: text,
          bookTitle: book.title,
          author: book.author,
          category: book.category
        });
      });
      row.appendChild(cardBtn);
    }

    bq.appendChild(document.createElement('br'));
    bq.appendChild(row);
  });

  chapterContainer.querySelectorAll('.excerpt-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shareStr = btn.dataset.copyText || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareStr).catch(() => {});
      }
      const sp = btn.querySelector('span');
      if (sp) {
        sp.textContent = '복사됨';
        if (motion) motion.showToast('핵심 발췌문이 클립보드에 복사되었습니다.');
        setTimeout(() => { sp.textContent = '발췌 복사'; }, 1800);
      }
    });
  });

  chapterContainer.querySelectorAll('.excerpt-card-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!window.WebBookFeatures) return;
      window.WebBookFeatures.openQuoteCardModal({
        quote: btn.dataset.cardQuote || '',
        bookTitle: book.title,
        author: book.author,
        category: btn.dataset.cardLoc || book.category
      });
    });
  });

  if (window.WebBookWidgets) {
    window.WebBookWidgets.bindWidgets(chapterContainer, widgetMap, slug);
  }

  // Continuous Scroll Progress + Active Chapter Detection + Circular Ring
  const sections = [...chapterContainer.querySelectorAll('.book-section')];
  let scrollSaveTimer = null;

  function onScrollUpdate() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 100;

    progressFill.style.width = pct + '%';
    if (topbarPct) topbarPct.textContent = pct + '%';
    if (remotePct) remotePct.textContent = pct + '%';
    if (remoteRingFill) {
      remoteRingFill.style.strokeDashoffset = (RING_CIRC * (1 - pct / 100)).toFixed(2);
    }

    // Determine currently active chapter near top third of viewport
    const anchorY = scrollTop + 140;
    let activeIdx = 0;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= anchorY) activeIdx = i;
      else break;
    }

    // Mark reached chapters as read (and if at bottom, mark all + celebrate once)
    if (pct >= 98) {
      const wasIncomplete = readSet.size < chapters.length;
      chapters.forEach((c) => markChapterRead(c.id));
      if (wasIncomplete && !celebratedEnd && motion) {
        celebratedEnd = true;
        motion.confettiBurst(34);
        motion.showToast(`《${book.title}》 완독을 축하합니다!`);
      }
    } else {
      markChapterRead(chapters[activeIdx].id);
    }

    if (activeIdx !== currentIndex) {
      currentIndex = activeIdx;
      const ch = chapters[currentIndex];
      topbarChapterTitle.textContent = `${ch.badge} · ${ch.shortTitle}`;
      renderTOC();
      if (motion && scrollTop > 220) {
        motion.showDynamicIsland(ch.badge, ch.shortTitle, pct);
      }
    }

    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEYS.scrollPos, String(Math.round(scrollTop)));
      if (window.WebBookFeatures) {
        const ch = chapters[currentIndex] || {};
        window.WebBookFeatures.saveReadingProgress(slug, {
          scrollPos: Math.round(scrollTop),
          pct,
          chapterId: ch.id || '',
          chapterTitle: ch.badge ? `${ch.badge} · ${ch.shortTitle}` : book.title
        });
      }
    }, 300);
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });

  // Controls & Remote Events
  menuToggle.addEventListener('click', toggleDrawer);
  closeSidebar.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);
  document.getElementById('remoteTocBtn').addEventListener('click', toggleDrawer);
  document.getElementById('remotePrevBtn').addEventListener('click', () => scrollToChapter(currentIndex - 1));
  document.getElementById('remoteNextBtn').addEventListener('click', () => scrollToChapter(currentIndex + 1));
  document.getElementById('remoteTopBtn').addEventListener('click', () => {
    stopAutoScroll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (remoteThemeBtn) {
    remoteThemeBtn.addEventListener('click', () => {
      const next = THEMES[(THEMES.indexOf(currentTheme) + 1) % THEMES.length];
      if (motion) {
        motion.transitionTheme(() => applyTheme(next), remoteThemeBtn);
        motion.showToast(`화면 테마: ${THEME_LABELS[next]} 모드`);
      } else {
        applyTheme(next);
      }
    });
  }

  document.getElementById('brandLink').addEventListener('click', (e) => {
    e.preventDefault();
    scrollToChapter(0);
  });

  document.querySelectorAll('[data-theme-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (motion) motion.transitionTheme(() => applyTheme(btn.dataset.themeSet), btn);
      else applyTheme(btn.dataset.themeSet);
    });
  });
  document.querySelectorAll('[data-font-action="decrease"]').forEach((btn) => {
    btn.addEventListener('click', () => applyFontSize(fontSize - 1));
  });
  document.querySelectorAll('[data-font-action="increase"]').forEach((btn) => {
    btn.addEventListener('click', () => applyFontSize(fontSize + 1));
  });

  function toggleSettingsPopover(e) {
    e.stopPropagation();
    const isOpen = settingsPopover.classList.toggle('open');
    settingsToggle.setAttribute('aria-expanded', String(isOpen));
  }

  settingsToggle.addEventListener('click', toggleSettingsPopover);
  const remoteAaBtn = document.getElementById('remoteAaBtn');
  if (remoteAaBtn) remoteAaBtn.addEventListener('click', toggleSettingsPopover);

  document.addEventListener('click', (e) => {
    if (!settingsPopover.contains(e.target) && e.target !== settingsToggle && e.target !== remoteAaBtn) {
      settingsPopover.classList.remove('open');
      settingsToggle.setAttribute('aria-expanded', 'false');
    }
  });

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'Escape') closeDrawer();
    else if (e.key === 'ArrowRight' && currentIndex < chapters.length - 1) scrollToChapter(currentIndex + 1);
    else if (e.key === 'ArrowLeft' && currentIndex > 0) scrollToChapter(currentIndex - 1);
  });

  // Init
  applyTheme(currentTheme);
  applyFontSize(fontSize);
  syncSocialButtons();
  markChapterRead('cover');
  updateCompletionUI();
  renderTOC();

  if (motion) {
    motion.initReaderScrollMotion(chapterContainer);
    motion.initTiltCards(chapterContainer);
    motion.initHideOnScroll(document.getElementById('topbar'));
    motion.initRipple();
    motion.initMagnetic(chapterContainer);
  }

  // Power Features Integration (Features 1-9)
  const features = window.WebBookFeatures;
  if (features) {
    // Feature 1: Auto-Resume Banner
    features.showResumeBanner(slug, (y) => window.scrollTo({ top: y, behavior: 'smooth' }));

    // Feature 2: Direct User Highlighter & Book Notes
    const notesSlot = document.getElementById('bookNotesSlot');
    const refreshBookNotes = () => features.renderUserNotesPanel(notesSlot, slug);
    features.initUserHighlighter(
      chapterContainer,
      { slug, title: book.title, author: book.author, category: book.category, path: `${slug}/` },
      refreshBookNotes
    );
    refreshBookNotes();

    // Feature 3: TTS Audiobook Mode + Equalizer Bars (MOV-113)
    const remoteTtsBtn = document.getElementById('remoteTtsBtn');
    const remoteTtsIcon = document.getElementById('remoteTtsIcon');
    const remoteTtsLabel = document.getElementById('remoteTtsLabel');
    const HEADPHONE_SVG = remoteTtsIcon ? remoteTtsIcon.innerHTML : '';
    const EQ_HTML = '<span class="wb-eq-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span>';
    const tts = features.createTTSController(chapterContainer, (isPlaying) => {
      if (remoteTtsBtn) remoteTtsBtn.classList.toggle('active', isPlaying);
      if (remoteTtsIcon) remoteTtsIcon.innerHTML = isPlaying ? EQ_HTML : HEADPHONE_SVG;
      if (remoteTtsLabel) remoteTtsLabel.textContent = isPlaying ? '낭독' : '듣기';
    });
    if (remoteTtsBtn) remoteTtsBtn.addEventListener('click', () => tts.toggle());

    // Feature 5: Related Books inside Book End Card
    features.renderRelatedBooks(document.getElementById('bookEndCard'), slug, {
      basePrefix: BASE_PREFIX,
      fallbackCategoryId: book.isBibleBook ? 'theology' : undefined
    });

    // Feature 6: Unified Command Palette (In-book chapters + glossary + excerpts + all books)
    const cmd = features.initCommandPalette({
      isSubpage: true,
      basePrefix: BASE_PREFIX,
      placeholder: `《${book.title}》 챕터·용어·발췌 및 전체 서재 검색...`,
      getLocalItems: () => {
        const local = [];
        chapters.forEach((ch, idx) => {
          local.push({
            title: `${ch.badge} · ${ch.title}`,
            sub: ch.tldr || ch.shortTitle || '',
            badge: '이 책 챕터',
            keywords: `${ch.badge} ${ch.shortTitle} ${ch.title} ${ch.tldr || ''}`.toLowerCase(),
            onSelect: () => scrollToChapter(idx)
          });
        });
        if (book.appendix && Array.isArray(book.appendix.glossary)) {
          const appIdx = chapters.findIndex((c) => c.id === 'appendix');
          book.appendix.glossary.forEach((g) => {
            local.push({
              title: g.term + (g.en ? ` (${g.en})` : ''),
              sub: g.def,
              badge: '핵심 용어',
              keywords: `${g.term} ${g.en || ''} ${g.def}`.toLowerCase(),
              onSelect: () => { if (appIdx >= 0) scrollToChapter(appIdx); }
            });
          });
        }
        return local;
      }
    });
    const topSearchBtn = document.getElementById('topSearchBtn');
    if (topSearchBtn) topSearchBtn.addEventListener('click', () => cmd.open());

    // Feature 9: PWA offline support
    features.initPWA(`${BASE_PREFIX}sw.js`);
  }

  // Feature: Original Text & Bilingual Excerpt Modal (Lazy-loaded)
  const coverOriginalBtn = document.getElementById('coverOriginalBtn');
  if (coverOriginalBtn) {
    let origModal = null;
    async function openOriginalModal() {
      if (!origModal) {
        origModal = document.createElement('div');
        origModal.id = 'originalTextModal';
        origModal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.72);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;';
        origModal.innerHTML = `
          <div style="background:var(--card-bg, #ffffff);color:var(--ink, #0f172a);max-width:780px;width:100%;max-height:85vh;border-radius:16px;border:1px solid var(--border, #e2e8f0);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 48px rgba(0,0,0,0.28);">
            <div style="padding:18px 22px;border-bottom:1px solid var(--border, #e2e8f0);display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--accent, #0f766e);letter-spacing:0.04em;">ORIGINAL TEXT · 원문 대조</div>
                <div style="font-size:17px;font-weight:700;margin-top:2px;">${esc(book.title)}${book.subtitle ? ` — ${esc(book.subtitle)}` : ''}</div>
              </div>
              <button type="button" id="closeOrigModalBtn" aria-label="닫기" style="background:transparent;border:1px solid var(--border, #cbd5e1);color:inherit;border-radius:8px;width:36px;height:36px;cursor:pointer;display:flex;align-items:center;justify-content:center;">${ICONS.close}</button>
            </div>
            <div id="origModalBody" style="padding:22px;overflow-y:auto;line-height:1.75;font-size:15px;">
              <p style="opacity:0.7;">원문 데이터를 불러오는 중입니다...</p>
            </div>
          </div>
        `;
        document.body.appendChild(origModal);
        origModal.addEventListener('click', (e) => {
          if (e.target === origModal) origModal.style.display = 'none';
        });
        const closeBtn = origModal.querySelector('#closeOrigModalBtn');
        if (closeBtn) closeBtn.addEventListener('click', () => { origModal.style.display = 'none'; });

        const bodyEl = origModal.querySelector('#origModalBody');
        let fullText = null;
        try {
          const resp = await fetch('./original.txt');
          if (resp.ok) {
            const txt = await resp.text();
            if (txt && txt.trim().length > 100) fullText = txt;
          }
        } catch (_) {}

        const excerptsHtml = Array.isArray(book.excerpts) && book.excerpts.length
          ? book.excerpts.map((ex, i) => `
              <div style="padding:16px;border:1px solid var(--border, #e2e8f0);border-radius:12px;margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--accent, #0f766e);margin-bottom:6px;">#${i + 1} · ${esc(ex.location || '')}</div>
                ${ex.original ? `<blockquote style="margin:0 0 10px 0;padding-left:12px;border-left:3px solid var(--accent, #0f766e);font-family:Georgia,serif;font-size:14.5px;opacity:0.92;">${esc(ex.original)}</blockquote>` : ''}
                <p style="margin:0;font-weight:500;">${esc(ex.quote || '')}</p>
              </div>
            `).join('')
          : '';

        const refs = (book.appendix && Array.isArray(book.appendix.references)) ? book.appendix.references : [];
        const refsHtml = refs.length
          ? `<div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border, #e2e8f0);">
              <div style="font-size:13px;font-weight:700;margin-bottom:8px;">공식 원문 및 검증 출처</div>
              <ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.7;">
                ${refs.map((r) => {
                  const label = typeof r === 'string' ? r : (r.title || r.label || r.url || '');
                  const url = typeof r === 'object' && r.url ? r.url : null;
                  return `<li>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent, #0f766e);text-decoration:underline;">${esc(label)}</a>` : esc(label)}</li>`;
                }).join('')}
              </ul>
            </div>`
          : '';

        if (fullText) {
          bodyEl.innerHTML = `
            <div style="margin-bottom:14px;font-size:13px;padding:10px 14px;border-radius:10px;background:rgba(15,118,110,0.08);color:var(--accent, #0f766e);font-weight:600;">
              퍼블릭 도메인 원문 파일(original.txt)을 불러왔습니다.
            </div>
            <pre style="white-space:pre-wrap;font-family:Georgia,serif;font-size:14.5px;line-height:1.8;margin:0 0 20px 0;">${esc(fullText)}</pre>
            ${refsHtml}
          `;
        } else {
          const notice = book.sourceTier === 'original'
            ? '핵심 원문 발췌와 번역 대조를 제공합니다. 아래 출처 링크에서 원문 전문을 바로 열람할 수 있습니다.'
            : '저작권 보호 도서이므로 공정 이용 범위의 핵심 원문 발췌 대조와 공식 원서·출처 링크를 제공합니다.';
          bodyEl.innerHTML = `
            <div style="margin-bottom:16px;font-size:13px;padding:10px 14px;border-radius:10px;background:rgba(15,118,110,0.08);color:var(--accent, #0f766e);font-weight:600;">
              ${notice}
            </div>
            ${excerptsHtml}
            ${refsHtml}
          `;
        }
      } else {
        origModal.style.display = 'flex';
      }
    }
    coverOriginalBtn.addEventListener('click', openOriginalModal);
  }

  // Feature: Clean Book-Style PDF Export (lazy-loaded reader/print.js + print.css)
  const printCtx = { book, chapters, coverSvg };
  let printEnginePromise = null;
  function loadPrintEngine() {
    if (printEnginePromise) return printEnginePromise;
    const cssReady = new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `${ENGINE_BASE}print.css`;
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
    });
    const jsReady = window.WebBookPrint
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = `${ENGINE_BASE}print.js`;
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });
    printEnginePromise = Promise.all([cssReady, jsReady]).then(() => window.WebBookPrint);
    printEnginePromise.catch(() => { printEnginePromise = null; });
    return printEnginePromise;
  }

  async function exportPdf() {
    stopAutoScroll();
    try {
      const engine = await loadPrintEngine();
      if (!engine) throw new Error('print engine unavailable');
      if (motion) motion.showToast('인쇄 창에서 대상(프린터)을 “PDF로 저장”으로 선택하세요.');
      await engine.print(printCtx);
    } catch (_) {
      if (motion) motion.showToast('PDF 엔진을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
    }
  }

  document.querySelectorAll('[data-pdf-action]').forEach((btn) => btn.addEventListener('click', exportPdf));
  window.addEventListener('beforeprint', () => {
    if (window.WebBookPrint) window.WebBookPrint.ensure(printCtx);
  });
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 2000));
  idle(() => { loadPrintEngine().catch(() => {}); });

  const initialHash = location.hash.replace('#', '');
  if (initialHash) {
    const idx = chapters.findIndex((c) => c.id === initialHash);
    if (idx > 0) {
      setTimeout(() => scrollToChapter(idx), 50);
    }
  }
  onScrollUpdate();
})();
