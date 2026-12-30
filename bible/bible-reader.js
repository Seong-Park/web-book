/* ==========================================================================
   성경 66권 다중 해석 렌즈 스위처 & 확장 컨트롤러 (/bible/bible-reader.js)
   - reader/reader.js 렌더링 이후 실행되어 다음 기능을 자동 주입한다:
     1) 상단 Sticky 해석 렌즈 스위처 바 (객관 요약 / 개혁주의 / 가톨릭 / 성서비평학 / 개신교 분파 / 전체 비교)
     2) localStorage('webbook_bible_lens')에 독자 선택 자동 저장 (첫 진입 기본값: 'neutral')
     3) 각 장 상단 히브리어·헬라어 핵심 원어 키워드 블록
     4) 각 장 하단 구조화된 학파·종파별 해석 레이어:
        - 안전한 인라인 하이라이트(<mark class="hl">, <mark class="hl-key">, <strong>) 렌더링
        - 한 줄 핵심 요약(summary) + 라벨별 핵심 포인트 목록(points) + 핵심 쟁점(keyPoint)
        - '전체 비교' 모드에서는 3초 대조용 요약 매트릭스 표 + 2×2 구조화 카드 동시 제공
     5) 완독 카드 내 성경 66권 이전/다음 발행 권 네비게이션
   ========================================================================== */

(function () {
  const book = window.BOOK_DATA;
  if (!book || !book.isBibleBook) return;

  const LENS_KEY = 'webbook_bible_lens';
  const LENSES = window.BIBLE_LENSES || [
    { id: 'neutral', label: '객관 요약', short: '객관 요약', tone: 'neutral', tagline: '역사·문학·본문 구조 중심의 중립 베이스' },
    { id: 'reformed', label: '개혁주의 · 복음주의', short: '개혁주의', tone: 'reformed', tagline: '언약신학 · 구속사 · 오직 성경' },
    { id: 'catholic', label: '가톨릭', short: '가톨릭', tone: 'catholic', tagline: '성전(교부·교도권) · 성사론' },
    { id: 'critical', label: '현대 성서비평학', short: '성서비평학', tone: 'critical', tagline: '역사비평 · 문서/편집비평 · 고고학' },
    { id: 'protestant-sub', label: '개신교 세부 분파', short: '개신교 분파', tone: 'sub', tagline: '칼뱅주의 vs 알미니안·웨슬리안 등 세부 쟁점' },
    { id: 'compare', label: '전체 나란히 비교', short: '전체 비교', tone: 'compare', tagline: '4대 학파·종파 해석을 한 화면에서 동시 대조' }
  ];

  const SINGLE_LENS_IDS = ['reformed', 'catholic', 'critical', 'protestant-sub'];
  const validLensIds = new Set(LENSES.map((l) => l.id));

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Safely render editorial highlight markup (<mark class="hl">, <mark class="hl-key">, <strong>, <em>)
  function safeRich(str) {
    return esc(str)
      .replace(/&lt;mark class=&quot;hl&quot;&gt;/g, '<mark class="hl">')
      .replace(/&lt;mark class=&quot;hl-key&quot;&gt;/g, '<mark class="hl-key">')
      .replace(/&lt;\/mark&gt;/g, '</mark>')
      .replace(/&lt;strong&gt;/g, '<strong>')
      .replace(/&lt;\/strong&gt;/g, '</strong>')
      .replace(/&lt;em&gt;/g, '<em>')
      .replace(/&lt;\/em&gt;/g, '</em>');
  }

  function getSavedLens() {
    try {
      const saved = localStorage.getItem(LENS_KEY);
      if (saved && validLensIds.has(saved)) return saved;
    } catch {}
    return 'neutral';
  }

  function saveLens(id) {
    try { localStorage.setItem(LENS_KEY, id); } catch {}
  }

  let activeLens = getSavedLens();

  // 1. Inject Sticky Interpretation Lens Switcher Bar right after #topbar
  const topbar = document.getElementById('topbar');
  const lensBar = document.createElement('div');
  lensBar.className = 'bible-lens-bar';
  lensBar.id = 'bibleLensBar';
  lensBar.setAttribute('role', 'region');
  lensBar.setAttribute('aria-label', '학파 및 종파별 해석 렌즈 전환');

  lensBar.innerHTML = `
    <div class="bible-lens-bar-inner">
      <span class="bible-lens-label">해석 렌즈</span>
      <div class="bible-lens-pills" id="bibleLensPills" role="tablist">
        ${LENSES.map(
          (l) => `
          <button type="button" class="bible-lens-pill ${l.id === activeLens ? 'active' : ''}" data-lens="${esc(l.id)}" role="tab" aria-selected="${l.id === activeLens}">
            <span class="bible-lens-dot" aria-hidden="true"></span>
            <span>${esc(l.short)}</span>
          </button>`
        ).join('')}
      </div>
    </div>
    <div class="bible-lens-status" id="bibleLensStatus"></div>
  `;

  if (topbar && topbar.parentNode) {
    topbar.parentNode.insertBefore(lensBar, topbar.nextSibling);
  }

  // 2. Map chapters by ID and inject Hebrew/Greek keyTerms + perspective slot
  const chDataList = Array.isArray(book.chapters) ? book.chapters : [];
  const chSlots = [];

  chDataList.forEach((ch) => {
    const sec = document.getElementById(ch.id);
    if (!sec) return;
    const bodyEl = sec.querySelector('.chapter-body');
    if (!bodyEl) return;

    if (Array.isArray(ch.keyTerms) && ch.keyTerms.length) {
      const termBox = document.createElement('div');
      termBox.className = 'bible-terms-box';
      termBox.innerHTML = `
        <div class="bible-terms-title">이 장의 핵심 원어 키워드 (히브리어 · 헬라어)</div>
        <div class="bible-terms-grid">
          ${ch.keyTerms
            .map(
              (t) => `
            <div class="bible-term-chip">
              <div class="bible-term-orig">
                <span>${esc(t.original)}</span>
                <span class="bible-term-translit">${esc(t.translit)}</span>
              </div>
              <p class="bible-term-meaning">${esc(t.meaning)}</p>
            </div>`
            )
            .join('')}
        </div>
      `;
      bodyEl.insertBefore(termBox, bodyEl.firstChild);
    }

    if (ch.perspectives && typeof ch.perspectives === 'object') {
      const slot = document.createElement('div');
      slot.className = 'bible-lens-slot';
      slot.dataset.chapterId = ch.id;
      bodyEl.appendChild(slot);
      chSlots.push({ ch, slot });
    }
  });

  function renderSingleLensCard(lensId, data, compact) {
    const meta = LENSES.find((l) => l.id === lensId);
    if (!meta || !data) return '';

    const hasStructured = Array.isArray(data.points) && data.points.length > 0;
    const bodyContent = hasStructured
      ? `
        ${data.summary ? `<p class="bible-lens-summary">${safeRich(data.summary)}</p>` : ''}
        <ul class="bible-lens-points">
          ${data.points
            .map(
              (pt) => `
            <li class="bible-lens-point">
              <span class="bible-point-label">${esc(pt.label)}</span>
              <div class="bible-point-text">${safeRich(pt.text)}</div>
            </li>`
            )
            .join('')}
        </ul>`
      : `<p class="bible-lens-body">${safeRich(data.body || '')}</p>`;

    return `
      <div class="bible-lens-card" data-tone="${esc(meta.tone)}">
        <div class="bible-lens-card-head">
          <span class="bible-lens-badge">${esc(meta.label)}</span>
          ${data.anchor ? `<span class="bible-lens-source">${esc(data.anchor)}</span>` : ''}
        </div>
        <h4 class="bible-lens-heading">${esc(data.title || meta.tagline)}</h4>
        ${bodyContent}
        ${data.keyPoint ? `<div class="bible-lens-keypoint"><strong>핵심 쟁점</strong>${safeRich(data.keyPoint)}</div>` : ''}
        ${
          !compact
            ? `
          <div class="bible-lens-card-foot">
            <span class="bible-lens-source">다른 학파의 해석도 한 화면에서 대조해 보세요.</span>
            <div class="bible-neutral-actions">
              <button type="button" class="bible-quick-btn primary" data-set-lens="compare">4대 관점 나란히 비교</button>
              <button type="button" class="bible-quick-btn" data-set-lens="neutral">객관 요약만 보기</button>
            </div>
          </div>`
            : ''
        }
      </div>
    `;
  }

  function renderCompareMatrix(perspectives) {
    const rows = SINGLE_LENS_IDS.map((id) => {
      const meta = LENSES.find((l) => l.id === id);
      const data = perspectives[id];
      if (!meta || !data) return '';
      const oneLine = data.keyPoint || data.title || '';
      return `
        <tr>
          <td class="bible-matrix-school" data-tone="${esc(meta.tone)}">${esc(meta.short)}</td>
          <td>${safeRich(oneLine)}</td>
          <td class="bible-lens-source">${esc(data.anchor || '')}</td>
        </tr>`;
    }).join('');

    return `
      <div class="bible-compare-matrix" aria-label="4대 학파 핵심 요약 대조표">
        <table>
          <thead>
            <tr>
              <th>학파 · 종파</th>
              <th>핵심 입장 한눈에 보기</th>
              <th>대표 근거 · 문헌</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderAllSlots() {
    const currentMeta = LENSES.find((l) => l.id === activeLens) || LENSES[0];
    const statusEl = document.getElementById('bibleLensStatus');
    if (statusEl) {
      statusEl.innerHTML = `
        <span><strong>${esc(currentMeta.label)}</strong> · ${esc(currentMeta.tagline)}</span>
        <span>${activeLens === 'neutral' ? '기본 중립 본문 집중 모드' : '선택한 해석 렌즈가 자동 저장됩니다'}</span>
      `;
    }

    lensBar.querySelectorAll('.bible-lens-pill').forEach((btn) => {
      const isAct = btn.dataset.lens === activeLens;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    chSlots.forEach(({ ch, slot }) => {
      const p = ch.perspectives || {};
      if (activeLens === 'neutral') {
        slot.innerHTML = `
          <div class="bible-neutral-hint">
            <div class="bible-neutral-hint-text">
              <strong>학파 · 종파별 해석 레이어</strong> — 개혁주의 · 가톨릭 · 성서비평학 · 개신교 세부 분파의 관점을 구조화해 비교합니다.
            </div>
            <div class="bible-neutral-actions">
              <button type="button" class="bible-quick-btn" data-set-lens="reformed">개혁주의</button>
              <button type="button" class="bible-quick-btn" data-set-lens="catholic">가톨릭</button>
              <button type="button" class="bible-quick-btn" data-set-lens="critical">성서비평학</button>
              <button type="button" class="bible-quick-btn" data-set-lens="protestant-sub">개신교 분파</button>
              <button type="button" class="bible-quick-btn primary" data-set-lens="compare">전체 비교</button>
            </div>
          </div>
        `;
      } else if (activeLens === 'compare') {
        const matrix = renderCompareMatrix(p);
        const cards = SINGLE_LENS_IDS.map((id) => renderSingleLensCard(id, p[id], true)).join('');
        slot.innerHTML = `
          <div class="bible-compare-wrap">
            <div class="bible-compare-head">
              <h4 class="bible-compare-title">${esc(ch.badge)} · 4대 학파 · 종파 해석 한눈에 비교</h4>
              <button type="button" class="bible-quick-btn" data-set-lens="neutral">접기 (객관 요약만)</button>
            </div>
            ${matrix}
            <div class="bible-compare-grid">${cards}</div>
          </div>
        `;
      } else {
        slot.innerHTML = renderSingleLensCard(activeLens, p[activeLens], false);
      }

      slot.querySelectorAll('[data-set-lens]').forEach((btn) => {
        btn.addEventListener('click', () => {
          setLens(btn.dataset.setLens);
        });
      });
    });
  }

  function setLens(nextId) {
    if (!validLensIds.has(nextId)) return;
    activeLens = nextId;
    saveLens(nextId);
    renderAllSlots();
  }

  lensBar.querySelectorAll('.bible-lens-pill').forEach((btn) => {
    btn.addEventListener('click', () => setLens(btn.dataset.lens));
  });

  // 3. Add Prev / Next published Bible books navigation inside #bookEndCard
  const endCard = document.getElementById('bookEndCard');
  if (endCard && window.BIBLE_CATALOG && Array.isArray(window.BIBLE_CATALOG.books)) {
    const published = window.BIBLE_CATALOG.books.filter((b) => b.status === 'published');
    const curIdx = published.findIndex((b) => b.slug === book.bibleSlug || `bible-${b.slug}` === book.slug);
    if (published.length > 1 && curIdx >= 0) {
      const prev = published[(curIdx - 1 + published.length) % published.length];
      const next = published[(curIdx + 1) % published.length];
      const navRow = document.createElement('div');
      navRow.className = 'bible-nav-row';
      navRow.innerHTML = `
        <a class="bible-nav-link" href="../${esc(prev.slug)}/">
          <div class="bible-nav-kicker">← 다른 성경 권 읽기 (${esc(prev.groupName)})</div>
          <div class="bible-nav-title">${esc(prev.number)}. ${esc(prev.title)} (${esc(prev.engTitle)})</div>
        </a>
        <a class="bible-nav-link" href="../${esc(next.slug)}/">
          <div class="bible-nav-kicker">이어서 성경 권 읽기 (${esc(next.groupName)}) →</div>
          <div class="bible-nav-title">${esc(next.number)}. ${esc(next.title)} (${esc(next.engTitle)})</div>
        </a>
      `;
      const relatedWrap = endCard.querySelector('.wb-related-wrap');
      if (relatedWrap) endCard.insertBefore(navRow, relatedWrap);
      else endCard.appendChild(navRow);
    }
  }

  renderAllSlots();
})();
