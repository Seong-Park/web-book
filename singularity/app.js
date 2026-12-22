/* ==========================================================================
   The Singularity Is Nearer — Interactive Web Book Controller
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

  // State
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

  // Data for Interactive Widgets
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

  // Theme initialization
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
    if (fontSizeIndicator) {
      fontSizeIndicator.textContent = fontSize + 'px';
    }
  }

  function saveReadProgress(chapterId) {
    readSet.add(chapterId);
    localStorage.setItem(STORAGE_KEYS.readChapters, JSON.stringify([...readSet]));
    localStorage.setItem('webbook_total_chapters_singularity', String(chapters.length));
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
        const idx = parseInt(btn.dataset.index, 10);
        goToChapter(idx, true);
        closeMobileDrawer();
      });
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
    } else {
      chapterContainer.innerHTML = `
        <header class="chapter-header">
          <div class="chapter-eyebrow">
            <span>${ch.badge}</span>
            <span>·</span>
            <span>읽는 시간 약 ${ch.readTime}</span>
          </div>
          <h1 class="chapter-title">${ch.title}</h1>
          <p class="chapter-eng">${ch.engTitle}</p>
          ${ch.tldr ? `<div class="chapter-tldr"><strong>📌 3줄 핵심 요약:</strong> ${ch.tldr}</div>` : ''}
        </header>
        <div class="chapter-body">
          ${ch.html}
        </div>
      `;
    }

    renderBottomNav(idx);
    renderTOC();
    bindInteractiveElements();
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
               <span class="nav-card-title">${prev.badge}. ${prev.shortTitle}</span>
             </button>`
          : '<div></div>'
      }
      ${
        next
          ? `<button class="nav-card next" data-nav-index="${idx + 1}">
               <span class="nav-card-dir">다음 챕터 →</span>
               <span class="nav-card-title">${next.badge}. ${next.shortTitle}</span>
             </button>`
          : `<button class="nav-card next" data-nav-index="0">
               <span class="nav-card-dir">처음으로 ↺</span>
               <span class="nav-card-title">표지로 돌아가기</span>
             </button>`
      }
    `;

    chapterNav.querySelectorAll('[data-nav-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToChapter(parseInt(btn.dataset.navIndex, 10), true);
      });
    });
  }

  function goToChapter(idx, updateHash) {
    if (idx < 0 || idx >= chapters.length) return;
    if (updateHash) {
      history.pushState(null, '', '#' + chapters[idx].id);
    }
    renderChapter(idx);
  }

  function goToChapterById(id, updateHash) {
    const idx = chapters.findIndex((c) => c.id === id);
    goToChapter(idx >= 0 ? idx : 0, updateHash);
  }

  // Bind buttons, zoomable images, and interactive widgets inside rendered chapter
  function bindInteractiveElements() {
    // Internal chapter jump buttons
    chapterContainer.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => goToChapterById(el.dataset.goto, true));
    });

    // Image lightbox zoom
    chapterContainer.querySelectorAll('[data-zoom-src]').forEach((el) => {
      el.addEventListener('click', () => {
        lightboxImg.src = el.dataset.zoomSrc;
        lightboxImg.alt = el.dataset.zoomCaption || '';
        lightboxCaption.textContent = el.dataset.zoomCaption || '';
        lightbox.classList.add('open');
      });
    });

    // Widget 1: Exponential 30-step calculator (Chapter 1)
    const stepSlider = document.getElementById('stepSlider');
    if (stepSlider) {
      const stepValue = document.getElementById('stepValue');
      const linearResult = document.getElementById('linearResult');
      const linearDesc = document.getElementById('linearDesc');
      const expResult = document.getElementById('expResult');
      const expDesc = document.getElementById('expDesc');

      const updateCalc = () => {
        const n = parseInt(stepSlider.value, 10);
        const linear = n;
        const exp = Math.pow(2, n);

        stepValue.textContent = n + '걸음';
        linearResult.textContent = linear.toLocaleString('ko-KR') + ' m';
        linearDesc.textContent =
          n < 15
            ? '동네 편의점 앞 조금 걸어간 거리예요.'
            : '대형 버스 두어 대 길이밖에 안 돼요.';

        if (exp < 1000) {
          expResult.textContent = exp.toLocaleString('ko-KR') + ' m';
          expDesc.textContent = '아직은 직선 걸음이랑 큰 차이 없어 보이죠?';
        } else if (exp < 1000000) {
          expResult.textContent = (exp / 1000).toFixed(1) + ' km';
          expDesc.textContent =
            exp < 50000
              ? '어? 벌써 마라톤 코스에 가까워지고 있어요!'
              : '서울에서 부산까지 거리를 훌쩍 넘겨버렸어요!';
        } else {
          const km = Math.round(exp / 1000);
          const earthLaps = (km / 40075).toFixed(1);
          expResult.textContent = km.toLocaleString('ko-KR') + ' km';
          expDesc.textContent =
            earthLaps >= 1
              ? `지구 한 바퀴(4만 km)를 약 ${earthLaps}바퀴나 도는 거리예요! 🤯`
              : '대륙을 순식간에 가로지르는 엄청난 거리예요!';
        }
      };

      stepSlider.addEventListener('input', updateCalc);
      updateCalc();
    }

    // Widget 2: Six Epochs Stepper (Chapter 1)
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

    // Widget 3: Four Bridges to Longevity (Chapter 6)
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

    // Widget 4: Quick Self-Check Quiz (Appendix)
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
          explain: '정답! 좋은 도구가 다음 도구를 더 빨리·싸게 만드는 선순환 덕분에 정보 기술은 두 배씩(기하급수적으로) 가속해요.'
        },
        {
          q: 'Q2. 커즈와일이 "뇌가 클라우드와 연결돼도 여전히 나"라고 주장하는 철학적 근거는?',
          options: [
            '내 몸의 세포는 평생 한 번도 바뀌지 않기 때문이다.',
            '"나"는 몸의 재료가 아니라 계속 이어지는 기억과 성격의 "패턴"이기 때문이다.',
            'AI가 인간의 기억을 전부 지우고 새로 써주기 때문이다.'
          ],
          answer: 1,
          explain: '정답! 물방울이 계속 바뀌어도 같은 강물이듯, 기억과 성격의 정보 패턴이 이어지면 여전히 "나"라는 패턴주의(Patternism)예요.'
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
          explain: '정답! 착한 연구만 멈추면 오히려 무방비 상태가 되므로, 백신처럼 더 강력한 방어 기술과 안전장치를 먼저 구축해야 한다고 강조해요.'
        }
      ];

      let answered = 0;
      let correctCount = 0;

      quizList.innerHTML = QUESTIONS.map(
        (item, qi) => `
          <div class="quiz-card" data-qi="${qi}">
            <p class="quiz-q">${item.q}</p>
            <div class="quiz-options">
              ${item.options
                .map(
                  (opt, oi) =>
                    `<button class="quiz-opt" data-oi="${oi}">${oi + 1}. ${opt}</button>`
                )
                .join('')}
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
              feedback.textContent = '✅ ' + item.explain;
            } else {
              btn.classList.add('wrong');
              feedback.textContent = '💡 아쉽지만 오답! ' + item.explain;
            }
            feedback.classList.add('show');
            scoreBadge.textContent = `${answered} / ${QUESTIONS.length} 풀음 (정답 ${correctCount}개)`;
          });
        });
      });
    }
  }

  // Reading scroll progress bar
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 100;
    progressFill.style.width = pct + '%';
  }

  // Sidebar toggle (desktop collapse & mobile drawer)
  function isMobile() {
    return window.innerWidth <= 960;
  }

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

  // Brand link -> cover
  document.getElementById('brandLink').addEventListener('click', (e) => {
    e.preventDefault();
    goToChapter(0, true);
  });

  // Theme & font size listeners (desktop + mobile popover)
  document.querySelectorAll('[data-theme-set]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });

  document.querySelectorAll('[data-font-action="decrease"]').forEach((btn) => {
    btn.addEventListener('click', () => applyFontSize(fontSize - 1));
  });
  document.querySelectorAll('[data-font-action="increase"]').forEach((btn) => {
    btn.addEventListener('click', () => applyFontSize(fontSize + 1));
  });

  // Mobile Aa settings popover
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

  // Lightbox close
  lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

  // Keyboard navigation (Left / Right arrows + Esc)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      lightbox.classList.remove('open');
      return;
    }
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

  // Init
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || 'light');
  applyFontSize(fontSize);
  updateCompletionUI();

  const initialHash = location.hash.replace('#', '') || 'cover';
  goToChapterById(initialHash, false);
})();
