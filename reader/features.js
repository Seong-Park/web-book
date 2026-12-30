/* ==========================================================================
   Web Book Power Features Engine (reader/features.js)
   Implements all 9 flagship web-book platform features (zero backend cost):
   1. Continue Reading Carousel (MOV-020) & In-App Auto-Resume Banner (MOV-145)
   2. User Direct Highlighter & Notes (MOV-148 Popover + Reader/Library Notes)
   3. TTS Audiobook Mode (Web Speech API + MOV-083 Karaoke + MOV-113 Equalizer)
   4. SNS Quote Card PNG Generator (High-DPI Canvas, 3 Themes, 4:5 & 1:1)
   5. Related Books Recommendation Grid (inside Book End Card)
   6. Unified Command Palette (Cmd/Ctrl+K & /, MOV-013 Modal Pop)
   7. Reading Streak, 28-Day Heatmap (MOV-132) & 10-Domain Balance Radar
   8. Quote Swipe Cards Deck (MOV-088 Swipe Cards / MOV-115 Card Shuffle)
   9. PWA Service Worker Registration & Install Prompt
   ========================================================================== */

(function () {
  const KEYS = {
    progressMeta: 'webbook_progress_meta_v1',
    highlights: 'webbook_user_highlights_v1',
    activity: 'webbook_activity_log_v1',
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

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function toast(msg, opts) {
    if (window.WebBookMotion && typeof window.WebBookMotion.showToast === 'function') {
      window.WebBookMotion.showToast(msg, opts);
    }
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  /* ========================================================================
     FEATURE 7A: Activity Log & Reading Streak
     ======================================================================== */
  let lastActivityTick = 0;
  function recordDailyActivity(weight) {
    const now = Date.now();
    if (!weight && now - lastActivityTick < 15000) return;
    lastActivityTick = now;
    const log = readJSON(KEYS.activity, {});
    const k = todayISO();
    log[k] = (log[k] || 0) + (weight || 1);
    writeJSON(KEYS.activity, log);
  }

  function computeStreak(log) {
    let streak = 0;
    const d = new Date();
    const todayKey = todayISO();
    if (!log[todayKey]) {
      d.setDate(d.getDate() - 1);
    }
    for (let i = 0; i < 365; i++) {
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (log[k] && log[k] > 0) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  /* ========================================================================
     FEATURE 1: Continue Reading Progress + Auto-Resume Banner + Carousel
     ======================================================================== */
  function saveReadingProgress(slug, meta) {
    if (!slug) return;
    const all = readJSON(KEYS.progressMeta, {});
    all[slug] = Object.assign({}, all[slug] || {}, meta, { updatedAt: Date.now() });
    writeJSON(KEYS.progressMeta, all);
    if (meta && meta.pct >= 3) recordDailyActivity();
  }

  function getReadingMeta(slug) {
    const all = readJSON(KEYS.progressMeta, {});
    return all[slug] || null;
  }

  function showResumeBanner(slug, onResume) {
    const saved = getReadingMeta(slug);
    const legacyScroll = parseInt(localStorage.getItem('webbook_scroll_' + slug) || '0', 10);
    const scrollPos = saved && saved.scrollPos ? saved.scrollPos : legacyScroll;
    const pct = saved && saved.pct ? saved.pct : 0;
    if (!scrollPos || scrollPos < 260 || pct >= 98) return;
    if (location.hash && location.hash.length > 1) return;

    const banner = document.createElement('div');
    banner.className = 'wb-resume-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', '이어 읽기 안내');
    const label = saved && saved.chapterTitle ? `${saved.chapterTitle} (${pct}%)` : `지난번 읽던 위치 (${pct || '중간'}%)`;
    banner.innerHTML = `
      <div class="wb-resume-text">지난번 읽던 <strong>${esc(label)}</strong>부터 이어서 읽을까요?</div>
      <button type="button" class="wb-resume-go" id="wbResumeGoBtn">이어 읽기</button>
      <button type="button" class="wb-resume-close" aria-label="닫기">&times;</button>
    `;
    document.body.appendChild(banner);
    requestAnimationFrame(() => banner.classList.add('show'));

    const close = () => {
      banner.classList.remove('show');
      setTimeout(() => banner.remove(), 300);
    };

    banner.querySelector('#wbResumeGoBtn').addEventListener('click', () => {
      close();
      if (typeof onResume === 'function') onResume(scrollPos, saved);
      else window.scrollTo({ top: scrollPos, behavior: 'smooth' });
    });
    banner.querySelector('.wb-resume-close').addEventListener('click', close);
    setTimeout(close, 12000);
  }

  function renderContinueReadingCarousel(container, books, renderCoverFn) {
    if (!container || !Array.isArray(books)) return;
    const allMeta = readJSON(KEYS.progressMeta, {});
    const inProgress = books
      .map((b) => {
        const meta = allMeta[b.slug];
        const readArr = readJSON('webbook_read_chapters_' + b.slug, []);
        const totalCh = parseInt(localStorage.getItem('webbook_total_chapters_' + b.slug) || '0', 10);
        let pct = meta && typeof meta.pct === 'number' ? meta.pct : 0;
        if (!pct && readArr.length) {
          pct = totalCh ? Math.min(100, Math.round((readArr.length / totalCh) * 100)) : Math.min(90, readArr.length * 10);
        }
        return {
          book: b,
          pct,
          chapterTitle: (meta && meta.chapterTitle) || '읽는 중',
          updatedAt: (meta && meta.updatedAt) || (readArr.length ? 1 : 0)
        };
      })
      .filter((x) => x.pct > 0 && x.pct < 100)
      .sort((a, b) => b.updatedAt - a.updatedAt);

    if (!inProgress.length) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = `
      <div class="wb-continue-section">
        <div class="wb-section-mini-head">
          <h2 class="wb-section-mini-title">지금 읽던 책 이어 읽기</h2>
          <span class="section-count">${inProgress.length}권</span>
        </div>
        <div class="wb-continue-track">
          ${inProgress
            .map(
              (item) => `
            <a class="wb-continue-card" href="${esc(item.book.path)}">
              <div class="wb-continue-thumb">${renderCoverFn(item.book)}</div>
              <div class="wb-continue-meta">
                <div class="wb-continue-kicker">${esc(item.chapterTitle)}</div>
                <div class="wb-continue-title">${esc(item.book.title)}</div>
                <div class="wb-continue-bar"><span style="width:${item.pct}%"></span></div>
                <div class="wb-continue-sub">${item.pct}% 읽음 · 바로 이어 읽기 →</div>
              </div>
            </a>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     FEATURE 2: Direct User Highlighter & Notes (MOV-148 Popover)
     ======================================================================== */
  function getUserHighlights(slug) {
    const all = readJSON(KEYS.highlights, []);
    return slug ? all.filter((h) => h.slug === slug) : all;
  }

  function addUserHighlight(entry) {
    const all = readJSON(KEYS.highlights, []);
    const item = Object.assign(
      {
        id: 'hl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        color: 'yellow',
        note: '',
        createdAt: Date.now()
      },
      entry
    );
    all.unshift(item);
    writeJSON(KEYS.highlights, all);
    recordDailyActivity(2);
    return item;
  }

  function removeUserHighlight(id) {
    const all = readJSON(KEYS.highlights, []);
    const next = all.filter((h) => h.id !== id);
    writeJSON(KEYS.highlights, next);
  }

  function markTextInSection(container, hl) {
    if (!container || !hl || !hl.text || hl.text.length < 4) return;
    const sec = hl.chapterId ? container.querySelector('#' + CSS.escape(hl.chapterId)) : container;
    const scope = sec || container;
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement || node.parentElement.closest('mark, button, script, style, .widget-box')) continue;
      const idx = node.nodeValue.indexOf(hl.text);
      if (idx !== -1) {
        const range = document.createRange();
        range.setStart(node, idx);
        range.setEnd(node, idx + hl.text.length);
        const mark = document.createElement('mark');
        mark.className = 'wb-user-hl';
        mark.dataset.hlId = hl.id;
        mark.dataset.hlColor = hl.color || 'yellow';
        mark.title = hl.note ? `내 메모: ${hl.note}` : '내가 밑줄 친 문장 (클릭하여 삭제)';
        try {
          range.surroundContents(mark);
        } catch {}
        break;
      }
    }
  }

  function initUserHighlighter(container, bookMeta, onChange) {
    if (!container || !bookMeta) return;

    // Restore previously saved highlights visually
    getUserHighlights(bookMeta.slug).forEach((hl) => markTextInSection(container, hl));

    // Allow clicking an existing user highlight to inspect/delete
    container.addEventListener('click', (e) => {
      const m = e.target.closest('mark.wb-user-hl');
      if (!m) return;
      const id = m.dataset.hlId;
      const hl = getUserHighlights(bookMeta.slug).find((x) => x.id === id);
      if (!hl) return;
      toast(hl.note ? `내 메모: ${hl.note}` : '내가 밑줄 친 문장입니다.', {
        actionLabel: '밑줄 삭제',
        duration: 3800,
        onAction: () => {
          removeUserHighlight(id);
          const parent = m.parentNode;
          if (parent) {
            parent.replaceChild(document.createTextNode(m.textContent), m);
            parent.normalize();
          }
          if (typeof onChange === 'function') onChange();
        }
      });
    });

    // Build floating Popover (MOV-148)
    const pop = document.createElement('div');
    pop.className = 'wb-hl-popover';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', '문장 하이라이트 도구');
    pop.innerHTML = `
      <div class="wb-hl-pop-row">
        <button type="button" class="wb-hl-pop-btn" data-hl-act="yellow" title="노란 형광펜"><span class="wb-hl-swatch" style="background:#facc15"></span>밑줄</button>
        <button type="button" class="wb-hl-pop-btn" data-hl-act="mint" title="민트 형광펜"><span class="wb-hl-swatch" style="background:#34d399"></span>핵심</button>
        <button type="button" class="wb-hl-pop-btn" data-hl-act="note">메모</button>
        <button type="button" class="wb-hl-pop-btn" data-hl-act="card">카드</button>
        <button type="button" class="wb-hl-pop-btn" data-hl-act="copy">복사</button>
      </div>
      <div class="wb-hl-note-box" id="wbHlNoteBox">
        <input type="text" class="wb-hl-note-input" id="wbHlNoteInput" placeholder="이 문장에 대한 한 줄 메모..." />
        <button type="button" class="wb-hl-note-save" id="wbHlNoteSave">저장</button>
      </div>
    `;
    document.body.appendChild(pop);

    let pendingSelection = null;
    const noteBox = pop.querySelector('#wbHlNoteBox');
    const noteInput = pop.querySelector('#wbHlNoteInput');

    function hidePop() {
      pop.classList.remove('show');
      noteBox.classList.remove('open');
      noteInput.value = '';
    }

    function commitHighlight(color, noteText) {
      if (!pendingSelection) return;
      const item = addUserHighlight({
        slug: bookMeta.slug,
        bookTitle: bookMeta.title,
        author: bookMeta.author,
        path: bookMeta.path || `${bookMeta.slug}/`,
        chapterId: pendingSelection.chapterId,
        chapterTitle: pendingSelection.chapterTitle,
        text: pendingSelection.text,
        color: color || 'yellow',
        note: noteText || ''
      });
      markTextInSection(container, item);
      window.getSelection().removeAllRanges();
      hidePop();
      toast(noteText ? '밑줄과 한 줄 메모를 내 서재에 저장했습니다.' : '내 밑줄에 저장했습니다.');
      if (typeof onChange === 'function') onChange();
    }

    pop.addEventListener('mousedown', (e) => {
      if (e.target !== noteInput) e.preventDefault();
    });

    pop.querySelectorAll('[data-hl-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!pendingSelection) return;
        const act = btn.dataset.hlAct;
        if (act === 'yellow' || act === 'mint') {
          commitHighlight(act, '');
        } else if (act === 'note') {
          noteBox.classList.add('open');
          setTimeout(() => noteInput.focus(), 20);
        } else if (act === 'card') {
          const text = pendingSelection.text;
          hidePop();
          openQuoteCardModal({
            quote: text,
            bookTitle: bookMeta.title,
            author: bookMeta.author,
            category: bookMeta.category || 'WEB BOOK'
          });
        } else if (act === 'copy') {
          const str = `“${pendingSelection.text}” — ${bookMeta.author}, 《${bookMeta.title}》`;
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(str).catch(() => {});
          hidePop();
          toast('선택한 문장을 복사했습니다.');
        }
      });
    });

    pop.querySelector('#wbHlNoteSave').addEventListener('click', () => {
      commitHighlight('rose', noteInput.value.trim());
    });
    noteInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') commitHighlight('rose', noteInput.value.trim());
      if (e.key === 'Escape') hidePop();
    });

    function checkSelection() {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) {
        if (!noteBox.classList.contains('open')) hidePop();
        return;
      }
      const text = sel.toString().trim().replace(/\s+/g, ' ');
      if (text.length < 6 || text.length > 360) {
        hidePop();
        return;
      }
      const range = sel.getRangeAt(0);
      const common = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
      if (!common || !container.contains(common) || !common.closest('.chapter-body, .excerpt-quote')) {
        hidePop();
        return;
      }
      const section = common.closest('.book-section');
      const rect = range.getBoundingClientRect();
      if (!rect.width && !rect.height) return;

      pendingSelection = {
        text,
        chapterId: section ? section.id : '',
        chapterTitle: section && section.querySelector('.chapter-title') ? section.querySelector('.chapter-title').textContent.trim() : bookMeta.title
      };

      const cx = Math.min(window.innerWidth - 150, Math.max(150, rect.left + rect.width / 2));
      const cy = Math.max(76, rect.top - 10);
      pop.style.left = cx + 'px';
      pop.style.top = cy + 'px';
      pop.classList.add('show');
    }

    document.addEventListener('mouseup', () => setTimeout(checkSelection, 10));
    document.addEventListener('touchend', () => setTimeout(checkSelection, 30));
    document.addEventListener('mousedown', (e) => {
      if (!pop.contains(e.target)) hidePop();
    });
  }

  function renderUserNotesPanel(container, slug, onDeleted) {
    if (!container) return;
    const list = getUserHighlights(slug);
    if (!list.length) {
      container.innerHTML = '';
      return;
    }
    container.innerHTML = `
      <div class="wb-notes-panel">
        <div class="wb-section-mini-head">
          <h2 class="wb-section-mini-title">내가 밑줄 친 문장 · 독서 노트</h2>
          <span class="section-count">${list.length}개</span>
        </div>
        <div class="wb-notes-list">
          ${list
            .map(
              (h) => `
            <div class="wb-note-item" data-color="${esc(h.color || 'yellow')}">
              <p class="wb-note-quote">“${esc(h.text)}”</p>
              ${h.note ? `<p class="wb-note-memo">메모: ${esc(h.note)}</p>` : ''}
              <div class="wb-note-foot">
                <span>${esc(h.bookTitle)} · ${esc(h.chapterTitle || '')}</span>
                <div class="wb-note-actions">
                  <button type="button" class="wb-mini-btn" data-note-card="${esc(h.id)}">이미지 카드</button>
                  <button type="button" class="wb-mini-btn" data-note-del="${esc(h.id)}">삭제</button>
                </div>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-note-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const h = list.find((x) => x.id === btn.dataset.noteCard);
        if (h) openQuoteCardModal({ quote: h.text, bookTitle: h.bookTitle, author: h.author || '', category: 'MY HIGHLIGHT' });
      });
    });
    container.querySelectorAll('[data-note-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeUserHighlight(btn.dataset.noteDel);
        renderUserNotesPanel(container, slug, onDeleted);
        toast('저장된 밑줄을 삭제했습니다.');
        if (typeof onDeleted === 'function') onDeleted();
      });
    });
  }

  /* ========================================================================
     FEATURE 3: TTS Audiobook Mode (Web Speech API + MOV-083 + MOV-113)
     ======================================================================== */
  function createTTSController(container, onStateChange) {
    const SPEEDS = [1.0, 1.25, 1.5, 0.85];
    let speedIdx = 0;
    let speaking = false;
    let blocks = [];
    let currentIdx = -1;
    let activeEl = null;

    const dock = document.createElement('div');
    dock.className = 'wb-tts-dock';
    dock.innerHTML = `
      <span class="wb-eq-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
      <span id="wbTtsLabel">낭독 중</span>
      <button type="button" id="wbTtsPrev">이전</button>
      <button type="button" id="wbTtsNext">다음</button>
      <button type="button" id="wbTtsSpeed">1.0x</button>
      <button type="button" id="wbTtsStop">중지</button>
    `;
    document.body.appendChild(dock);

    function clearHighlight() {
      if (activeEl) activeEl.classList.remove('wb-tts-active');
      activeEl = null;
    }

    function collectBlocks() {
      return [...container.querySelectorAll('.chapter-header h2, .chapter-body h2, .chapter-body h3, .chapter-body p, .chapter-body blockquote, .excerpt-quote')]
        .filter((el) => {
          const t = (el.textContent || '').trim();
          return t.length >= 6 && !el.closest('.widget-box');
        });
    }

    function findNearestBlockIndex(list) {
      const targetY = window.scrollY + 120;
      for (let i = 0; i < list.length; i++) {
        const y = list[i].getBoundingClientRect().top + window.scrollY;
        if (y >= targetY - 40) return i;
      }
      return 0;
    }

    function notify() {
      dock.classList.toggle('show', speaking);
      if (typeof onStateChange === 'function') onStateChange(speaking, SPEEDS[speedIdx]);
    }

    function stop() {
      speaking = false;
      clearHighlight();
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
      notify();
    }

    function speakAt(idx) {
      if (!speaking) return;
      if (idx < 0 || idx >= blocks.length) {
        stop();
        toast('오디오북 낭독을 마쳤습니다.');
        return;
      }
      currentIdx = idx;
      clearHighlight();
      activeEl = blocks[idx];
      activeEl.classList.add('wb-tts-active');
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const cleanText = activeEl.textContent.replace(/인용 복사|복사됨/g, '').trim();
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'ko-KR';
      utter.rate = SPEEDS[speedIdx];
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const koVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
      if (koVoice) utter.voice = koVoice;

      utter.onend = () => {
        if (speaking && currentIdx === idx) speakAt(idx + 1);
      };
      utter.onerror = () => {
        if (speaking) stop();
      };
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
      } catch {
        stop();
      }
      const lbl = dock.querySelector('#wbTtsLabel');
      if (lbl) lbl.textContent = `낭독 ${idx + 1}/${blocks.length}`;
    }

    function start() {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        toast('현재 브라우저에서 음성 낭독(TTS)을 지원하지 않습니다.');
        return;
      }
      blocks = collectBlocks();
      if (!blocks.length) return;
      speaking = true;
      notify();
      toast('오디오북 낭독을 시작합니다.');
      speakAt(findNearestBlockIndex(blocks));
    }

    dock.querySelector('#wbTtsPrev').addEventListener('click', () => speakAt(Math.max(0, currentIdx - 1)));
    dock.querySelector('#wbTtsNext').addEventListener('click', () => speakAt(currentIdx + 1));
    dock.querySelector('#wbTtsSpeed').addEventListener('click', (e) => {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      e.currentTarget.textContent = SPEEDS[speedIdx] + 'x';
      if (speaking) speakAt(currentIdx);
    });
    dock.querySelector('#wbTtsStop').addEventListener('click', stop);
    window.addEventListener('beforeunload', stop);

    return {
      toggle: () => (speaking ? stop() : start()),
      stop,
      isSpeaking: () => speaking
    };
  }

  /* ========================================================================
     FEATURE 4: SNS Quote Card PNG Generator (High-DPI Canvas)
     ======================================================================== */
  let cardModalEl = null;
  const CARD_THEMES = {
    paper: { name: '에디토리얼 페이퍼', bg1: '#faf8f5', bg2: '#f0ebe1', ink: '#18181b', sub: '#57534e', accent: '#1e40af', border: '#e5dfd3' },
    midnight: { name: '미드나잇 잉크', bg1: '#0f172a', bg2: '#1e293b', ink: '#f8fafc', sub: '#94a3b8', accent: '#38bdf8', border: 'rgba(255,255,255,0.14)' },
    cobalt: { name: '코발트 아카이브', bg1: '#1e3a8a', bg2: '#0f172a', ink: '#ffffff', sub: '#bfdbfe', accent: '#f59e0b', border: 'rgba(255,255,255,0.18)' }
  };

  function wrapCanvasText(ctx, text, maxWidth) {
    const words = text.split('');
    const lines = [];
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i];
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        lines.push(line.trim());
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line.trim()) lines.push(line.trim());
    return lines;
  }

  function drawQuoteCanvas(canvas, payload, themeKey, ratio) {
    const t = CARD_THEMES[themeKey] || CARD_THEMES.paper;
    const W = 1080;
    const H = ratio === '1:1' ? 1080 : 1350;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, t.bg1);
    grad.addColorStop(1, t.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle geometric editorial framing
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 3;
    ctx.strokeRect(54, 54, W - 108, H - 108);

    // Accent bar
    ctx.fillStyle = t.accent;
    ctx.fillRect(104, 114, 72, 7);

    // Kicker
    ctx.fillStyle = t.accent;
    ctx.font = '700 28px Pretendard, sans-serif';
    ctx.fillText((payload.category || 'WEB BOOK EXCERPT').toUpperCase(), 104, 168);

    // Giant quote mark
    ctx.fillStyle = t.accent;
    ctx.globalAlpha = 0.22;
    ctx.font = '700 180px Georgia, serif';
    ctx.fillText('“', 92, 345);
    ctx.globalAlpha = 1;

    // Main quote body
    const cleanQuote = String(payload.quote || '').replace(/^[“"']|[”"']$/g, '').trim();
    const fontSize = cleanQuote.length > 130 ? 40 : cleanQuote.length > 80 ? 46 : 54;
    ctx.fillStyle = t.ink;
    ctx.font = `700 ${fontSize}px "Noto Serif KR", Pretendard, Georgia, serif`;
    const lines = wrapCanvasText(ctx, cleanQuote, W - 208).slice(0, ratio === '1:1' ? 8 : 11);
    const lineHeight = Math.round(fontSize * 1.56);
    const blockH = lines.length * lineHeight;
    let startY = Math.max(330, Math.round((H - blockH) / 2) + 18);
    lines.forEach((ln) => {
      ctx.fillText(ln, 104, startY);
      startY += lineHeight;
    });

    // Bottom Divider & Source Attribution
    const footY = H - 196;
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(104, footY - 36);
    ctx.lineTo(W - 104, footY - 36);
    ctx.stroke();

    ctx.fillStyle = t.ink;
    ctx.font = '800 34px Pretendard, sans-serif';
    ctx.fillText(`《${payload.bookTitle || '북피드 서재'}》`, 104, footY + 12);

    ctx.fillStyle = t.sub;
    ctx.font = '600 26px Pretendard, sans-serif';
    ctx.fillText(payload.author || '', 104, footY + 54);

    // Watermark
    ctx.fillStyle = t.accent;
    ctx.font = '800 24px Pretendard, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('북피드 서재 · web-book-aud.pages.dev', W - 104, footY + 54);
    ctx.textAlign = 'left';
  }

  function openQuoteCardModal(payload) {
    let themeKey = 'paper';
    let ratio = '4:5';
    let currentPayload = payload || {};

    if (!cardModalEl) {
      cardModalEl = document.createElement('div');
      cardModalEl.className = 'wb-modal-backdrop';
      cardModalEl.setAttribute('role', 'dialog');
      cardModalEl.setAttribute('aria-modal', 'true');
      cardModalEl.setAttribute('aria-label', '인용구 이미지 카드 생성기');
      cardModalEl.innerHTML = `
        <div class="wb-modal-card">
          <div class="wb-modal-head">
            <h3 class="wb-modal-title">SNS 인용구 카드 만들기</h3>
            <button type="button" class="wb-modal-close" aria-label="닫기">&times;</button>
          </div>
          <div class="wb-card-preview-wrap">
            <canvas id="wbQuoteCanvas"></canvas>
          </div>
          <div class="wb-card-controls">
            <div class="wb-chip-group" id="wbCardThemes">
              <button type="button" class="wb-opt-pill active" data-ct="paper">페이퍼</button>
              <button type="button" class="wb-opt-pill" data-ct="midnight">미드나잇</button>
              <button type="button" class="wb-opt-pill" data-ct="cobalt">코발트</button>
            </div>
            <div class="wb-chip-group" id="wbCardRatios">
              <button type="button" class="wb-opt-pill active" data-cr="4:5">4:5 인스타</button>
              <button type="button" class="wb-opt-pill" data-cr="1:1">1:1 정방형</button>
            </div>
          </div>
          <div class="wb-modal-actions">
            <button type="button" class="wb-primary-cta" id="wbCardDownloadBtn">PNG 이미지 저장</button>
            <button type="button" class="wb-secondary-cta" id="wbCardCopyTextBtn">문장 복사</button>
          </div>
        </div>
      `;
      document.body.appendChild(cardModalEl);
      cardModalEl.addEventListener('click', (e) => {
        if (e.target === cardModalEl) cardModalEl.classList.remove('open');
      });
      cardModalEl.querySelector('.wb-modal-close').addEventListener('click', () => cardModalEl.classList.remove('open'));
    }

    const canvas = cardModalEl.querySelector('#wbQuoteCanvas');
    const redraw = () => drawQuoteCanvas(canvas, currentPayload, themeKey, ratio);

    cardModalEl.querySelectorAll('[data-ct]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ct === themeKey);
      btn.onclick = () => {
        themeKey = btn.dataset.ct;
        cardModalEl.querySelectorAll('[data-ct]').forEach((b) => b.classList.toggle('active', b.dataset.ct === themeKey));
        redraw();
      };
    });

    cardModalEl.querySelectorAll('[data-cr]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cr === ratio);
      btn.onclick = () => {
        ratio = btn.dataset.cr;
        cardModalEl.querySelectorAll('[data-cr]').forEach((b) => b.classList.toggle('active', b.dataset.cr === ratio));
        redraw();
      };
    });

    cardModalEl.querySelector('#wbCardDownloadBtn').onclick = () => {
      try {
        const a = document.createElement('a');
        a.download = `webbook-quote-${Date.now()}.png`;
        a.href = canvas.toDataURL('image/png');
        a.click();
        toast('고해상도 인용구 카드 PNG가 저장되었습니다.');
      } catch {
        toast('이미지 저장 중 오류가 발생했습니다.');
      }
    };

    cardModalEl.querySelector('#wbCardCopyTextBtn').onclick = () => {
      const txt = `“${currentPayload.quote}” — ${currentPayload.author || ''}, 《${currentPayload.bookTitle || ''}》`;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
      toast('인용 문장을 클립보드에 복사했습니다.');
    };

    redraw();
    cardModalEl.classList.add('open');
  }

  /* ========================================================================
     FEATURE 5: Related Books Recommendation Grid (inside Book End Card)
     ======================================================================== */
  function renderRelatedBooks(endCardEl, currentSlug, options) {
    if (!endCardEl || !Array.isArray(window.LIBRARY_BOOKS)) return;
    const opts = options || {};
    const prefix = typeof opts.basePrefix === 'string' ? opts.basePrefix : '../';
    const all = window.LIBRARY_BOOKS;
    const current = all.find((b) => b.slug === currentSlug);
    const others = all.filter((b) => b.slug !== currentSlug);
    if (!others.length) return;

    const curTags = new Set((current && current.tags) || []);
    const scored = others
      .map((b) => {
        let score = 1;
        if (current && b.categoryId === current.categoryId) score += 4;
        else if (opts.fallbackCategoryId && b.categoryId === opts.fallbackCategoryId) score += 5;
        else if (opts.fallbackCategoryId === 'theology' && (b.categoryId === 'philosophy' || b.categoryId === 'history')) score += 2;
        (b.tags || []).forEach((t) => {
          if (curTags.has(t)) score += 2;
        });
        return { book: b, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const wrap = document.createElement('div');
    wrap.className = 'wb-related-wrap';
    wrap.innerHTML = `
      <h4 class="wb-related-heading">이어서 읽으면 좋은 연관 웹북</h4>
      <div class="wb-related-grid">
        ${scored
          .map(({ book: b }) => {
            const cleanCover = String(b.cover || '').replace(/^\.\//, '');
            const cleanPath = String(b.path || '').replace(/^\.\//, '');
            const cover = cleanCover
              ? `<img src="${prefix}${esc(cleanCover)}" alt="${esc(b.title)}" loading="lazy" />`
              : window.WebBookVisuals
              ? window.WebBookVisuals.renderCoverSVG(b)
              : '';
            return `
              <a class="wb-related-card" href="${prefix}${esc(cleanPath)}">
                <div class="wb-related-cover">${cover}</div>
                <div style="min-width:0;">
                  <div class="wb-related-cat">${esc(b.category)}</div>
                  <div class="wb-related-title">${esc(b.title)}</div>
                  <div class="wb-related-author">${esc((b.author || '').replace(/\s*\([^)]*\)/g, ''))}</div>
                </div>
              </a>
            `;
          })
          .join('')}
      </div>
    `;
    endCardEl.appendChild(wrap);
  }

  /* ========================================================================
     FEATURE 6: Unified Command Palette (Cmd/Ctrl+K or /, MOV-013 Modal Pop)
     ======================================================================== */
  function initCommandPalette(options) {
    const opts = options || {};
    const modal = document.createElement('div');
    modal.className = 'wb-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', '통합 빠른 검색');
    modal.innerHTML = `
      <div class="wb-cmd-card">
        <div class="wb-cmd-input-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="search" class="wb-cmd-input" id="wbCmdInput" placeholder="${esc(opts.placeholder || '책 제목, 저자, 챕터, 용어, 내 밑줄 즉시 검색...')}" />
          <span class="wb-kbd">ESC</span>
        </div>
        <div class="wb-cmd-results" id="wbCmdResults"></div>
        <div class="wb-cmd-foot">
          <span>↑↓ 이동 · Enter 열기</span>
          <span>단축키: Cmd/Ctrl + K 또는 /</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const input = modal.querySelector('#wbCmdInput');
    const resultsEl = modal.querySelector('#wbCmdResults');
    let filtered = [];
    let selIdx = 0;

    function buildItems() {
      const items = [];
      if (typeof opts.getLocalItems === 'function') {
        items.push(...opts.getLocalItems());
      }
      const books = window.LIBRARY_BOOKS || [];
      const prefix = typeof opts.basePrefix === 'string' ? opts.basePrefix : (opts.isSubpage ? '../' : '');
      if (window.BIBLE_CATALOG && Array.isArray(window.BIBLE_CATALOG.books)) {
        window.BIBLE_CATALOG.books
          .filter((bb) => bb.status === 'published')
          .forEach((bb) => {
            items.push({
              title: `성경 ${bb.number} · ${bb.title} (${bb.engTitle})`,
              sub: `${bb.groupName} · ${bb.coreTheme}`,
              badge: '성경 66권',
              keywords: [bb.title, bb.engTitle, bb.abbr, bb.groupName, bb.coreTheme, '성경', 'bible'].join(' ').toLowerCase(),
              onSelect: () => {
                window.location.href = `${prefix}bible/${bb.slug}/`;
              }
            });
          });
      }
      books.forEach((b) => {
        items.push({
          title: b.title,
          sub: `${b.author} · ${b.category} · ${b.featuredQuote || b.summary}`,
          badge: '웹북',
          keywords: [b.title, b.subtitle, b.author, b.category, ...(b.tags || []), b.featuredQuote || ''].join(' ').toLowerCase(),
          onSelect: () => {
            window.location.href = prefix + b.path;
          }
        });
      });
      getUserHighlights().forEach((h) => {
        items.push({
          title: `“${h.text.slice(0, 48)}${h.text.length > 48 ? '…' : ''}”`,
          sub: `${h.bookTitle}${h.note ? ' · 메모: ' + h.note : ''}`,
          badge: '내 밑줄',
          keywords: (h.text + ' ' + (h.note || '') + ' ' + h.bookTitle).toLowerCase(),
          onSelect: () => {
            window.location.href = prefix + (h.path || `${h.slug}/`) + (h.chapterId ? `#${h.chapterId}` : '');
          }
        });
      });
      return items;
    }

    function renderList() {
      const q = (input.value || '').trim().toLowerCase();
      const all = buildItems();
      filtered = q ? all.filter((it) => it.keywords.includes(q)) : all.slice(0, 10);
      filtered = filtered.slice(0, 14);
      selIdx = Math.min(selIdx, Math.max(0, filtered.length - 1));

      if (!filtered.length) {
        resultsEl.innerHTML = `<div style="padding:26px;text-align:center;color:var(--ink-muted,var(--text-muted));font-size:0.86rem;">“${esc(input.value)}”에 해당하는 항목이 없습니다.</div>`;
        return;
      }

      resultsEl.innerHTML = filtered
        .map(
          (it, i) => `
          <button type="button" class="wb-cmd-item ${i === selIdx ? 'selected' : ''}" data-cmd-i="${i}">
            <div style="min-width:0;">
              <div class="wb-cmd-item-title">${esc(it.title)}</div>
              <div class="wb-cmd-item-sub">${esc(it.sub)}</div>
            </div>
            <span class="wb-cmd-badge">${esc(it.badge)}</span>
          </button>`
        )
        .join('');

      resultsEl.querySelectorAll('[data-cmd-i]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = filtered[Number(btn.dataset.cmdI)];
          close();
          if (item && typeof item.onSelect === 'function') item.onSelect();
        });
      });
    }

    function open() {
      modal.classList.add('open');
      input.value = '';
      selIdx = 0;
      renderList();
      setTimeout(() => input.focus(), 20);
    }

    function close() {
      modal.classList.remove('open');
    }

    input.addEventListener('input', () => {
      selIdx = 0;
      renderList();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selIdx = Math.min(filtered.length - 1, selIdx + 1);
        renderList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selIdx = Math.max(0, selIdx - 1);
        renderList();
      } else if (e.key === 'Enter' && filtered[selIdx]) {
        e.preventDefault();
        const item = filtered[selIdx];
        close();
        if (typeof item.onSelect === 'function') item.onSelect();
      } else if (e.key === 'Escape') {
        close();
      }
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    window.addEventListener('keydown', (e) => {
      const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('open')) close();
        else open();
      } else if (e.key === '/' && !inField && !modal.classList.contains('open')) {
        e.preventDefault();
        open();
      }
    });

    return { open, close };
  }

  /* ========================================================================
     FEATURE 7B: Reading Streak, 28-Day Heatmap (MOV-132) & 10-Domain Radar
     ======================================================================== */
  function renderAnalyticsWidget(container, books, categories) {
    if (!container || !Array.isArray(categories)) return;
    const log = readJSON(KEYS.activity, {});
    const streak = computeStreak(log);
    const activeDays = Object.values(log).filter((v) => v > 0).length;

    // 28-day heatmap cells
    const cells = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const val = log[k] || 0;
      const lv = val >= 5 ? 'lv-3' : val >= 2 ? 'lv-2' : val >= 1 ? 'lv-1' : '';
      cells.push(`<span class="wb-heat-cell ${lv}" title="${k}: 활동 ${val}회"></span>`);
    }

    // 10-Domain Reading Balance Radar SVG
    const savedSet = new Set(readJSON(KEYS.bookmarks, []));
    const domainScores = categories.map((c) => {
      let score = 0;
      books
        .filter((b) => b.categoryId === c.id)
        .forEach((b) => {
          score += 0.28; // base library presence
          if (savedSet.has(b.slug)) score += 0.45;
          const readArr = readJSON('webbook_read_chapters_' + b.slug, []);
          if (readArr.length) score += Math.min(0.8, readArr.length * 0.14);
        });
      return Math.min(1, score);
    });

    const cx = 120;
    const cy = 115;
    const maxR = 72;
    const n = categories.length || 10;

    const ringPolys = [0.33, 0.66, 1].map((ratio) => {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        pts.push(`${(cx + Math.cos(ang) * maxR * ratio).toFixed(1)},${(cy + Math.sin(ang) * maxR * ratio).toFixed(1)}`);
      }
      return `<polygon points="${pts.join(' ')}" fill="none" stroke="var(--line, #e5e7eb)" stroke-width="1"/>`;
    });

    const axes = [];
    const dataPts = [];
    const labels = [];
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const x2 = cx + Math.cos(ang) * maxR;
      const y2 = cy + Math.sin(ang) * maxR;
      axes.push(`<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--line, #e5e7eb)" stroke-width="1"/>`);

      const r = Math.max(0.14, domainScores[i]) * maxR;
      dataPts.push(`${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`);

      const lx = cx + Math.cos(ang) * (maxR + 20);
      const ly = cy + Math.sin(ang) * (maxR + 16);
      const shortLbl = (categories[i].short || '').split('·')[0];
      labels.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="var(--ink-secondary, #525866)" font-size="8.5" font-weight="700">${esc(shortLbl)}</text>`);
    }

    container.innerHTML = `
      <h2 class="rail-panel-title">독서 스트릭 & 지식 밸런스</h2>
      <div class="wb-streak-row">
        <div>
          <div class="wb-streak-num">${streak}일 연속 독서</div>
          <div class="wb-streak-sub">누적 활동 ${activeDays}일 · 최근 28일 잔디</div>
        </div>
        <span class="wb-cmd-badge">${streak > 0 ? '진행 중' : '오늘 시작'}</span>
      </div>
      <div class="wb-heatmap-grid" aria-label="최근 28일 독서 히트맵">${cells.join('')}</div>
      <div class="wb-radar-wrap">
        <svg class="wb-radar-svg" viewBox="0 0 240 230" role="img" aria-label="${n}대 분야 독서 밸런스 레이더 차트">
          ${ringPolys.join('')}
          ${axes.join('')}
          <polygon points="${dataPts.join(' ')}" fill="var(--brand, #1e40af)" fill-opacity="0.22" stroke="var(--brand, #1e40af)" stroke-width="2"/>
          ${labels.join('')}
        </svg>
      </div>
    `;
  }

  /* ========================================================================
     FEATURE 8: Today's Quote Swipe Cards Deck (MOV-088 / MOV-115 Shuffle)
     ======================================================================== */
  function renderSwipeQuoteDeck(container, books, onSaveBook) {
    if (!container || !Array.isArray(books) || !books.length) return;
    let deck = books.map((b) => ({
      slug: b.slug,
      title: b.title,
      author: b.author,
      category: b.category,
      path: b.path,
      quote: b.featuredQuote || b.summary
    }));
    let cursor = 0;

    function renderDeck() {
      const visible = [];
      for (let d = 0; d < Math.min(3, deck.length); d++) {
        visible.push({ item: deck[(cursor + d) % deck.length], depth: d });
      }
      container.innerHTML = `
        <div class="wb-swipe-wrap">
          <div class="wb-section-mini-head">
            <h2 class="wb-section-mini-title">오늘의 문장 스와이프 발견</h2>
            <span class="section-count">${(cursor % deck.length) + 1} / ${deck.length}</span>
          </div>
          <div class="wb-swipe-stage" id="wbSwipeStage">
            ${visible
              .reverse()
              .map(
                ({ item, depth }) => `
              <div class="wb-swipe-card" data-depth="${depth}" data-slug="${esc(item.slug)}">
                <div class="wb-swipe-kicker">
                  <span>${esc(item.category)}</span>
                  <span>좌우로 스와이프</span>
                </div>
                <p class="wb-swipe-quote">“${esc(item.quote)}”</p>
                <div class="wb-swipe-source">${esc(item.author)} · 《${esc(item.title)}》</div>
              </div>`
              )
              .join('')}
          </div>
          <div class="wb-swipe-controls">
            <button type="button" class="wb-swipe-btn" id="wbSwipePass">다음 문장</button>
            <button type="button" class="wb-swipe-btn" id="wbSwipeShuffle">셔플</button>
            <button type="button" class="wb-swipe-btn" id="wbSwipeCard">이미지 카드</button>
            <button type="button" class="wb-swipe-btn accent" id="wbSwipeSave">서재 담기</button>
          </div>
        </div>
      `;

      const topCard = container.querySelector('.wb-swipe-card[data-depth="0"]');
      const current = deck[cursor % deck.length];

      function dismiss(dir) {
        if (!topCard) return;
        topCard.style.transform = `translateX(${dir * 340}px) rotate(${dir * 16}deg)`;
        topCard.style.opacity = '0';
        if (dir > 0 && typeof onSaveBook === 'function') {
          onSaveBook(current.slug, topCard);
        }
        setTimeout(() => {
          cursor = (cursor + 1) % deck.length;
          renderDeck();
        }, 240);
      }

      if (topCard) {
        let startX = 0;
        let dx = 0;
        let dragging = false;

        topCard.addEventListener('pointerdown', (e) => {
          dragging = true;
          startX = e.clientX;
          dx = 0;
          topCard.classList.add('dragging');
          if (topCard.setPointerCapture) topCard.setPointerCapture(e.pointerId);
        });
        topCard.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          dx = e.clientX - startX;
          topCard.style.transform = `translateX(${dx}px) rotate(${(dx * 0.045).toFixed(1)}deg)`;
        });
        const finishDrag = () => {
          if (!dragging) return;
          dragging = false;
          topCard.classList.remove('dragging');
          if (Math.abs(dx) > 90) dismiss(dx > 0 ? 1 : -1);
          else topCard.style.transform = '';
        };
        topCard.addEventListener('pointerup', finishDrag);
        topCard.addEventListener('pointercancel', finishDrag);
      }

      container.querySelector('#wbSwipePass').addEventListener('click', () => dismiss(-1));
      container.querySelector('#wbSwipeSave').addEventListener('click', () => dismiss(1));
      container.querySelector('#wbSwipeShuffle').addEventListener('click', () => {
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        cursor = 0;
        renderDeck();
        toast('문장 카드를 새로 섞었습니다.');
      });
      container.querySelector('#wbSwipeCard').addEventListener('click', () => {
        openQuoteCardModal({
          quote: current.quote,
          bookTitle: current.title,
          author: current.author,
          category: current.category
        });
      });
    }

    renderDeck();
  }

  /* ========================================================================
     FEATURE 9: PWA Registration & Install Prompt
     ======================================================================== */
  function initPWA(swPath, installBtn) {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register(swPath || './sw.js').catch(() => {});
    }
    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.classList.add('visible');
    });
    if (installBtn) {
      installBtn.addEventListener('click', () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.finally(() => {
          deferredPrompt = null;
          installBtn.classList.remove('visible');
        });
      });
    }
  }

  window.WebBookFeatures = {
    recordDailyActivity,
    saveReadingProgress,
    getReadingMeta,
    showResumeBanner,
    renderContinueReadingCarousel,
    getUserHighlights,
    initUserHighlighter,
    renderUserNotesPanel,
    createTTSController,
    openQuoteCardModal,
    renderRelatedBooks,
    initCommandPalette,
    renderAnalyticsWidget,
    renderSwipeQuoteDeck,
    initPWA
  };
})();
