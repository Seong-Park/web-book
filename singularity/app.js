/* ==========================================================================
   The Singularity Is Nearer — Continuous Infinite-Scroll Web Book Controller
   With Floating Reader Remote Control + Auto-Scroll + Lightbox + 4 Widgets
   ========================================================================== */

(function () {
  const chapters = window.BOOK_CHAPTERS || [];
  const STORAGE_KEYS = {
    theme: 'webbook_theme',
    fontSize: 'webbook_font_size',
    readChapters: 'webbook_read_chapters_singularity',
    legacyReadChapters: 'webbook_read_chapters'
  };

  // DOM Elements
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
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  // Default to distraction-free centered continuous stream
  sidebar.classList.add('collapsed');
  reader.classList.add('expanded');
  if (chapterNav) chapterNav.style.display = 'none';

  // State
  const THEMES = ['light', 'sepia', 'dark'];
  const THEME_LABELS = { light: '밝음', sepia: '세피아', dark: '다크' };
  let currentTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  let currentIndex = 0;
  const defaultFontSize = window.innerWidth <= 680 ? 16 : 18;
  let fontSize = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize) || String(defaultFontSize), 10);
  let readSet = new Set(
    JSON.parse(
      localStorage.getItem(STORAGE_KEYS.readChapters) ||
        localStorage.getItem(STORAGE_KEYS.legacyReadChapters) ||
        '[]'
    )
  );

  // Interactive Widget Data
  const SIX_EPOCHS = [
    {
      title: '1단계: 물리학과 화학의 시대 (약 138억 년 전)',
      desc: '빅뱅 이후 원자와 분자가 만들어지며, 우주에 처음으로 물질과 물리 법칙이라는 "정보"가 기록되기 시작했어요.'
    },
    {
      title: '2단계: 생물학과 DNA의 시대 (약 38억 년 전)',
      desc: '탄소 기반 분자들이 스스로 복제하는 DNA를 만들면서 생명체가 탄생했어요. 이제 진화가 DNA에 정보를 저장하기 시작했죠.'
    },
    {
      title: '3단계: 뇌의 시대 (약 5억 년 전)',
      desc: '생명체가 신경계와 뇌를 갖게 되었어요. 유전자가 바뀔 때까지 수백만 년을 기다리지 않고, 한 세대 안에서 배우고 기억할 수 있게 됐답니다.'
    },
    {
      title: '4단계: 기술의 시대 (인류의 등장 ~ 현재)',
      desc: '인간이 도구, 문자, 인쇄술, 컴퓨터, 인터넷, 그리고 인공지능을 만들었어요. 기술 자체가 스스로를 빠르게 업그레이드하기 시작한 단계예요.'
    },
    {
      title: '5단계: 인간 지능과 기술의 융합 (지금 우리가 들어서는 문턱! ★)',
      desc: '인간의 생물학적 뇌와 클라우드 AI·나노기술이 하나로 이어지는 시대예요. 커즈와일은 우리가 바로 지금 4단계에서 5단계로 건너가고 있다고 봐요.'
    },
    {
      title: '6단계: 우주가 깨어나는 시대 (먼 미래)',
      desc: '인간과 AI가 결합한 초지능이 지구를 넘어 우주 전체의 물질과 에너지를 지능으로 채워나가는, 상상 너머의 마지막 진화 단계예요.'
    }
  ];

  const FOUR_BRIDGES = [
    {
      title: '1단계 다리 (현재): 지금 당장 지키는 건강 습관',
      desc: '균형 잡힌 식단, 꾸준한 운동, 충분한 수면, 정기 검진과 맞춤형 영양 관리로 몸을 건강하게 지켜서 "2단계 다리"가 완성될 때까지 건강하게 버티는 단계예요.'
    },
    {
      title: '2단계 다리 (2020년대~30년대): AI 바이오 & 유전자 치료',
      desc: 'AI가 신약을 며칠 만에 설계하고, 유전자 편집과 재생 의학으로 암·심장병·치매 같은 치명적인 질병을 정복하기 시작하는 단계예요.'
    },
    {
      title: '3단계 다리 (2030년대~40년대): 혈관 속 의료용 나노봇',
      desc: '적혈구 크기만 한 초소형 나노봇이 혈관을 순찰하며 손상된 세포를 실시간으로 수리하고, 노화 자체를 되돌려 "수명 탈출 속도(LEV)"를 본격적으로 넘어서요.'
    },
    {
      title: '4단계 다리 (2040년대 이후): 뇌-클라우드 융합 & 디지털 백업',
      desc: '생물학적 육체의 한계를 넘어 의식과 기억을 클라우드와 연결·확장하며, 질병과 노화의 공포에서 완전히 벗어나는 특이점 이후의 단계예요.'
    }
  ];

  // Render ALL chapters continuously on one page
  chapterContainer.innerHTML =
    chapters
      .map((ch, idx) => {
        if (ch.isCover) {
          return `<section class="book-section is-cover" id="${ch.id}" data-chapter-idx="${idx}">${ch.html}</section>`;
        }
        return `
          <section class="book-section" id="${ch.id}" data-chapter-idx="${idx}">
            <div class="chapter-divider" aria-hidden="true"><span>${ch.badge}</span></div>
            <header class="chapter-header">
              <div class="chapter-eyebrow">
                <span>${ch.badge}</span>
                <span>·</span>
                <span>읽는 시간 약 ${ch.readTime}</span>
              </div>
              <h2 class="chapter-title">${ch.title}</h2>
              <p class="chapter-eng">${ch.engTitle}</p>
              ${ch.tldr ? `<div class="chapter-tldr"><strong>핵심 요약:</strong> ${ch.tldr}</div>` : ''}
            </header>
            <div class="chapter-body">${ch.html}</div>
          </section>
        `;
      })
      .join('') +
    `
      <section id="bookNotesSlot" aria-label="이 책의 내 밑줄 노트"></section>
      <div class="book-end-card" id="bookEndCard">
        <p class="book-end-kicker">완독을 축하합니다</p>
        <h3>《마침내 특이점이 시작된다》를 모두 읽었습니다</h3>
        <p>서재로 돌아가 다른 10대 분야의 지식 웹북도 이어서 읽어보세요.</p>
        <div class="book-end-actions">
          <a href="../" class="btn-primary">서재로 돌아가기</a>
          <button type="button" class="btn-secondary" id="backToTopEndBtn">맨 위로 올라가기</button>
        </div>
      </div>
    `;

  // Inject Floating Reader Remote Control
  const remoteEl = document.createElement('aside');
  remoteEl.className = 'reader-remote';
  remoteEl.setAttribute('aria-label', '웹북 읽기 리모컨');
  remoteEl.innerHTML = `
    <button class="remote-btn" id="remoteTocBtn" type="button" data-tip="목차 열기" aria-label="목차 열기">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      <span class="remote-label">목차</span>
    </button>
    <button class="remote-btn" id="remotePrevBtn" type="button" data-tip="이전 챕터 (←)" aria-label="이전 챕터">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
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
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      <span class="remote-label">다음장</span>
    </button>
    <div class="remote-sep" aria-hidden="true"></div>
    <button class="remote-btn desktop-remote-only" data-font-action="decrease" type="button" data-tip="글자 작게" aria-label="글자 작게"><span class="remote-txt">가-</span></button>
    <button class="remote-btn desktop-remote-only" data-font-action="increase" type="button" data-tip="글자 크게" aria-label="글자 크게"><span class="remote-txt">가+</span></button>
    <button class="remote-btn desktop-remote-only" id="remoteThemeBtn" type="button" data-tip="테마 전환 (밝음·세피아·다크)" aria-label="테마 전환">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" fill-opacity="0.25"/></svg>
      <span class="remote-label" id="remoteThemeLabel">밝음</span>
    </button>
    <button class="remote-btn" id="remoteTtsBtn" type="button" data-tip="오디오북 낭독 (TTS)" aria-label="오디오북 낭독">
      <span id="remoteTtsIcon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></span>
      <span class="remote-label" id="remoteTtsLabel">듣기</span>
    </button>
    <button class="remote-btn" id="remoteAutoScrollBtn" type="button" data-tip="자동 스크롤 켜기/끄기" aria-label="자동 스크롤">
      <span id="remoteAutoIcon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg></span>
      <span class="remote-label" id="remoteAutoLabel">자동</span>
    </button>
    <button class="remote-btn" id="remoteTopBtn" type="button" data-tip="맨 위로 이동" aria-label="맨 위로">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
      <span class="remote-label">위로</span>
    </button>
  `;
  document.body.appendChild(remoteEl);

  const remotePct = document.getElementById('remotePct');
  const remoteRingFill = document.getElementById('remoteRingFill');
  const remoteThemeBtn = document.getElementById('remoteThemeBtn');
  const remoteThemeLabel = document.getElementById('remoteThemeLabel');
  const remoteAutoScrollBtn = document.getElementById('remoteAutoScrollBtn');
  const remoteAutoIcon = document.getElementById('remoteAutoIcon');
  const remoteAutoLabel = document.getElementById('remoteAutoLabel');

  const PLAY_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
  const PAUSE_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

  let autoScrolling = false;
  let autoScrollRaf = null;
  let lastFrame = 0;

  function stopAutoScroll() {
    autoScrolling = false;
    if (autoScrollRaf) cancelAnimationFrame(autoScrollRaf);
    autoScrollRaf = null;
    remoteAutoScrollBtn.classList.remove('active');
    remoteAutoIcon.innerHTML = PLAY_SVG;
    remoteAutoLabel.textContent = '자동';
  }

  function startAutoScroll() {
    autoScrolling = true;
    lastFrame = performance.now();
    remoteAutoScrollBtn.classList.add('active');
    remoteAutoIcon.innerHTML = PAUSE_SVG;
    remoteAutoLabel.textContent = '정지';
    const tick = (now) => {
      if (!autoScrolling) return;
      const dt = Math.min(50, now - lastFrame);
      lastFrame = now;
      window.scrollBy(0, (dt / 1000) * 52);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        stopAutoScroll();
        return;
      }
      autoScrollRaf = requestAnimationFrame(tick);
    };
    autoScrollRaf = requestAnimationFrame(tick);
  }

  remoteAutoScrollBtn.addEventListener('click', () => (autoScrolling ? stopAutoScroll() : startAutoScroll()));
  ['wheel', 'touchstart'].forEach((evt) => {
    window.addEventListener(evt, () => { if (autoScrolling) stopAutoScroll(); }, { passive: true });
  });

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
      localStorage.setItem('webbook_total_chapters_singularity', String(chapters.length));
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
          <button class="toc-item ${isActive ? 'active' : ''}" data-index="${idx}">
            <span class="toc-badge">${ch.badge}</span>
            <span class="toc-meta">
              <span class="toc-title">${ch.shortTitle}</span>
              <span class="toc-sub">약 ${ch.readTime}</span>
            </span>
            <span class="toc-check">${isRead ? '✓' : ''}</span>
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

  // Bind all interactive widgets once across the full stream
  chapterContainer.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = chapters.findIndex((c) => c.id === el.dataset.goto);
      if (idx >= 0) scrollToChapter(idx);
    });
  });

  chapterContainer.querySelectorAll('[data-zoom-src]').forEach((el) => {
    el.addEventListener('click', () => {
      lightboxImg.src = el.dataset.zoomSrc;
      lightboxImg.alt = el.dataset.zoomCaption || '';
      lightboxCaption.textContent = el.dataset.zoomCaption || '';
      lightbox.classList.add('open');
    });
  });

  const stepSlider = document.getElementById('stepSlider');
  if (stepSlider) {
    const stepValue = document.getElementById('stepValue');
    const linearResult = document.getElementById('linearResult');
    const linearDesc = document.getElementById('linearDesc');
    const expResult = document.getElementById('expResult');
    const expDesc = document.getElementById('expDesc');
    const updateCalc = () => {
      const n = parseInt(stepSlider.value, 10);
      const exp = Math.pow(2, n);
      stepValue.textContent = n + '걸음';
      linearResult.textContent = n.toLocaleString('ko-KR') + ' m';
      linearDesc.textContent = n < 15 ? '동네 편의점 앞 조금 걸어간 거리예요.' : '대형 버스 두어 대 길이밖에 안 돼요.';
      if (exp < 1000) {
        expResult.textContent = exp.toLocaleString('ko-KR') + ' m';
        expDesc.textContent = '아직은 직선 걸음이랑 큰 차이 없어 보이죠?';
      } else if (exp < 1000000) {
        expResult.textContent = (exp / 1000).toFixed(1) + ' km';
        expDesc.textContent = exp < 50000 ? '벌써 마라톤 코스에 가까워지고 있어요!' : '서울에서 부산까지 거리를 훌쩍 넘겨버렸어요!';
      } else {
        const km = Math.round(exp / 1000);
        const earthLaps = (km / 40075).toFixed(1);
        expResult.textContent = km.toLocaleString('ko-KR') + ' km';
        expDesc.textContent = earthLaps >= 1 ? `지구 한 바퀴(4만 km)를 약 ${earthLaps}바퀴 도는 거리예요!` : '대륙을 순식간에 가로지르는 거리예요!';
      }
    };
    stepSlider.addEventListener('input', updateCalc);
    updateCalc();
  }

  const epochWidget = document.getElementById('epochWidget');
  if (epochWidget) {
    const panel = document.getElementById('epochPanel');
    epochWidget.querySelectorAll('.epoch-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const i = parseInt(tab.dataset.epoch, 10);
        epochWidget.querySelectorAll('.epoch-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        panel.innerHTML = `<h4>${SIX_EPOCHS[i].title}</h4><p>${SIX_EPOCHS[i].desc}</p>`;
      });
    });
  }

  const bridgeWidget = document.getElementById('bridgeWidget');
  if (bridgeWidget) {
    const panel = document.getElementById('bridgePanel');
    bridgeWidget.querySelectorAll('.bridge-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.bridge, 10);
        bridgeWidget.querySelectorAll('.bridge-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        panel.innerHTML = `<h4>${FOUR_BRIDGES[i].title}</h4><p>${FOUR_BRIDGES[i].desc}</p>`;
      });
    });
  }

  const quizList = document.getElementById('quizList');
  if (quizList) {
    const scoreBadge = document.getElementById('quizScoreBadge');
    const QUESTIONS = [
      {
        q: 'Q1. 커즈와일이 말하는 "수확 가속의 법칙"의 핵심은 무엇일까요?',
        options: [
          '기술은 매년 똑같은 속도(일직선)로 천천히 발전한다.',
          '더 좋은 기술이 다음 기술을 더 빨리 만들어내어 기하급수적으로 빨라진다.',
          '반도체 크기가 한계에 도달하면 AI 발전도 곧 멈춘다.'
        ],
        answer: 1,
        explain: '정답! 좋은 도구가 다음 도구를 더 빨리·싸게 만드는 선순환 덕분에 정보 기술은 기하급수적으로 가속해요.'
      },
      {
        q: 'Q2. 커즈와일이 "뇌가 클라우드와 연결돼도 여전히 나"라고 주장하는 철학적 근거는?',
        options: [
          '내 몸의 세포는 평생 한 번도 바뀌지 않기 때문이다.',
          '"나"는 몸의 재료가 아니라 계속 이어지는 기억과 성격의 "패턴"이기 때문이다.',
          'AI가 인간의 기억을 전부 지우고 새로 써주기 때문이다.'
        ],
        answer: 1,
        explain: '정답! 물방울이 계속 바뀌어도 같은 강물이듯, 기억과 성격의 정보 패턴이 이어지면 여전히 "나"라는 패턴주의예요.'
      },
      {
        q: 'Q3. "수명 탈출 속도(LEV)"가 뜻하는 상태는?',
        options: [
          '우주선을 타고 지구를 탈출해 무중력에서 사는 것',
          '내가 1년 나이를 먹는 동안 의학 기술이 기대수명을 1년 이상 늘려주는 시점',
          '영양제만 먹으면 운동을 전혀 안 해도 되는 상태'
        ],
        answer: 1,
        explain: '정답! 의학의 발전 속도가 노화의 속도를 추월해, 1년 살수록 남은 수명이 오히려 늘어나는 분기점을 뜻해요.'
      },
      {
        q: 'Q4. AI·바이오 위험에 대한 커즈와일의 핵심 해법은?',
        options: [
          '모든 AI와 생명공학 연구를 전 세계적으로 영구 금지한다.',
          '위험은 과장됐으니 아무 규제 없이 내버려 둔다.',
          '기술을 멈추는 대신, 선제적 방어 기술(나노 면역 체계 등)과 국제 협력·AI 정렬을 강화한다.'
        ],
        answer: 2,
        explain: '정답! 착한 연구만 멈추면 무방비 상태가 되므로, 백신처럼 더 강력한 방어 기술과 안전장치를 먼저 구축해야 합니다.'
      }
    ];

    let answered = 0;
    let correctCount = 0;
    quizList.innerHTML = QUESTIONS.map(
      (item, qi) => `
        <div class="quiz-card" data-qi="${qi}">
          <p class="quiz-q">${item.q}</p>
          <div class="quiz-options">
            ${item.options.map((opt, oi) => `<button class="quiz-opt" data-oi="${oi}">${oi + 1}. ${opt}</button>`).join('')}
          </div>
          <p class="quiz-feedback"></p>
        </div>
      `
    ).join('');

    quizList.querySelectorAll('.quiz-card').forEach((card) => {
      const qi = parseInt(card.dataset.qi, 10);
      const item = QUESTIONS[qi];
      const feedback = card.querySelector('.quiz-feedback');
      const buttons = card.querySelectorAll('.quiz-opt');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (card.dataset.done === '1') return;
          card.dataset.done = '1';
          answered++;
          const chosen = parseInt(btn.dataset.oi, 10);
          buttons.forEach((b) => (b.disabled = true));
          buttons[item.answer].classList.add('correct');
          if (chosen === item.answer) {
            correctCount++;
            feedback.textContent = '정답! ' + item.explain;
            if (window.WebBookMotion) window.WebBookMotion.burstAt(btn, ['#10b981', '#34d399', '#1e40af', '#f59e0b']);
          } else {
            btn.classList.add('wrong');
            feedback.textContent = '오답 — ' + item.explain;
            if (window.WebBookMotion) window.WebBookMotion.shake(btn);
          }
          feedback.classList.add('show');
          scoreBadge.textContent = `${answered} / ${QUESTIONS.length} 풀음 (정답 ${correctCount}개)`;
          if (answered === QUESTIONS.length && correctCount === QUESTIONS.length && window.WebBookMotion) {
            window.WebBookMotion.confettiBurst(42);
            window.WebBookMotion.showToast('완독 퀴즈 만점을 축하합니다!');
          }
        });
      });
    });
  }

  // Continuous scroll tracking
  const sections = [...chapterContainer.querySelectorAll('.book-section')];
  let celebratedCompletion = false;
  function onScrollUpdate() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 100;
    progressFill.style.width = pct + '%';
    if (remotePct) remotePct.textContent = pct + '%';
    if (remoteRingFill) {
      remoteRingFill.style.strokeDashoffset = String((100.53 * (1 - pct / 100)).toFixed(2));
    }

    const anchorY = scrollTop + 140;
    let activeIdx = 0;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= anchorY) activeIdx = i;
      else break;
    }

    if (pct >= 96) chapters.forEach((c) => markChapterRead(c.id));
    else markChapterRead(chapters[activeIdx].id);

    if (pct >= 98 && !celebratedCompletion) {
      celebratedCompletion = true;
      if (window.WebBookMotion) {
        window.WebBookMotion.confettiBurst(36);
        window.WebBookMotion.showToast('완독을 축하합니다! 서재에서 다음 책도 읽어보세요.');
      }
    }

    if (activeIdx !== currentIndex) {
      currentIndex = activeIdx;
      const ch = chapters[currentIndex];
      topbarChapterTitle.textContent = `${ch.badge} · ${ch.shortTitle}`;
      renderTOC();
      if (window.WebBookMotion && scrollTop > 220) {
        window.WebBookMotion.showDynamicIsland(ch.badge, ch.shortTitle, pct);
      }
    }

    if (window.WebBookFeatures) {
      clearTimeout(onScrollUpdate._saveT);
      onScrollUpdate._saveT = setTimeout(() => {
        const ch = chapters[currentIndex] || {};
        window.WebBookFeatures.saveReadingProgress('singularity', {
          scrollPos: Math.round(scrollTop),
          pct,
          chapterId: ch.id || '',
          chapterTitle: ch.badge ? `${ch.badge} · ${ch.shortTitle}` : '마침내 특이점이 시작된다'
        });
      }, 300);
    }
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });

  // Controls
  menuToggle.addEventListener('click', toggleDrawer);
  closeSidebar.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);
  document.getElementById('remoteTocBtn').addEventListener('click', toggleDrawer);
  document.getElementById('remotePrevBtn').addEventListener('click', () => scrollToChapter(currentIndex - 1));
  document.getElementById('remoteNextBtn').addEventListener('click', () => scrollToChapter(currentIndex + 1));
  document.getElementById('remoteTopBtn').addEventListener('click', () => { stopAutoScroll(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.getElementById('backToTopEndBtn').addEventListener('click', () => scrollToChapter(0));

  if (remoteThemeBtn) {
    remoteThemeBtn.addEventListener('click', () => {
      const next = THEMES[(THEMES.indexOf(currentTheme) + 1) % THEMES.length];
      if (window.WebBookMotion) {
        window.WebBookMotion.transitionTheme(() => applyTheme(next), remoteThemeBtn);
        window.WebBookMotion.showToast(`화면 테마: ${THEME_LABELS[next]} 모드`);
      } else {
        applyTheme(next);
      }
    });
  }

  document.getElementById('brandLink').addEventListener('click', (e) => { e.preventDefault(); scrollToChapter(0); });
  document.querySelectorAll('[data-theme-set]').forEach((btn) => btn.addEventListener('click', () => {
    if (window.WebBookMotion) window.WebBookMotion.transitionTheme(() => applyTheme(btn.dataset.themeSet), btn);
    else applyTheme(btn.dataset.themeSet);
  }));
  document.querySelectorAll('[data-font-action="decrease"]').forEach((btn) => btn.addEventListener('click', () => applyFontSize(fontSize - 1)));
  document.querySelectorAll('[data-font-action="increase"]').forEach((btn) => btn.addEventListener('click', () => applyFontSize(fontSize + 1)));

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

  lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) lightbox.classList.remove('open');
      else closeDrawer();
      return;
    }
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight' && currentIndex < chapters.length - 1) scrollToChapter(currentIndex + 1);
    else if (e.key === 'ArrowLeft' && currentIndex > 0) scrollToChapter(currentIndex - 1);
  });

  applyTheme(currentTheme);
  applyFontSize(fontSize);
  markChapterRead('cover');
  updateCompletionUI();
  renderTOC();

  if (window.WebBookMotion) {
    window.WebBookMotion.initReaderScrollMotion(chapterContainer);
    window.WebBookMotion.initHideOnScroll(document.getElementById('topbar'));
    window.WebBookMotion.initTiltCards(chapterContainer);
    window.WebBookMotion.initRipple();
    window.WebBookMotion.initMagnetic(chapterContainer);
  }

  if (window.WebBookFeatures) {
    const f = window.WebBookFeatures;
    f.showResumeBanner('singularity', (y) => window.scrollTo({ top: y, behavior: 'smooth' }));

    const notesSlot = document.getElementById('bookNotesSlot');
    const refreshNotes = () => f.renderUserNotesPanel(notesSlot, 'singularity');
    f.initUserHighlighter(
      chapterContainer,
      { slug: 'singularity', title: '마침내 특이점이 시작된다', author: '레이 커즈와일', category: 'AI · 테크 · 미래학', path: 'singularity/' },
      refreshNotes
    );
    refreshNotes();

    const remoteTtsBtn = document.getElementById('remoteTtsBtn');
    const remoteTtsIcon = document.getElementById('remoteTtsIcon');
    const remoteTtsLabel = document.getElementById('remoteTtsLabel');
    const HEADPHONE_SVG = remoteTtsIcon ? remoteTtsIcon.innerHTML : '';
    const EQ_HTML = '<span class="wb-eq-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span>';
    const tts = f.createTTSController(chapterContainer, (isPlaying) => {
      if (remoteTtsBtn) remoteTtsBtn.classList.toggle('active', isPlaying);
      if (remoteTtsIcon) remoteTtsIcon.innerHTML = isPlaying ? EQ_HTML : HEADPHONE_SVG;
      if (remoteTtsLabel) remoteTtsLabel.textContent = isPlaying ? '낭독' : '듣기';
    });
    if (remoteTtsBtn) remoteTtsBtn.addEventListener('click', () => tts.toggle());

    f.renderRelatedBooks(document.getElementById('bookEndCard'), 'singularity');

    f.initCommandPalette({
      isSubpage: true,
      placeholder: '《마침내 특이점이 시작된다》 챕터 및 전체 서재 검색...',
      getLocalItems: () =>
        chapters.map((ch, idx) => ({
          title: `${ch.badge} · ${ch.title}`,
          sub: ch.tldr || ch.shortTitle || '',
          badge: '이 책 챕터',
          keywords: `${ch.badge} ${ch.shortTitle} ${ch.title} ${ch.tldr || ''}`.toLowerCase(),
          onSelect: () => scrollToChapter(idx)
        }))
    });

    f.initPWA('../sw.js');
  }

  const initialHash = location.hash.replace('#', '');
  if (initialHash) {
    const idx = chapters.findIndex((c) => c.id === initialHash);
    if (idx > 0) setTimeout(() => scrollToChapter(idx), 50);
  }
  onScrollUpdate();
})();
