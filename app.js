/* ==========================================================================
   The Singularity Is Nearer — Interactive Web Book Controller
   ========================================================================== */

(function () {
  const chapters = window.BOOK_CHAPTERS || [];
  const STORAGE_KEYS = {
    theme: 'webbook_theme',
    fontSize: 'webbook_font_size',
    readChapters: 'webbook_read_chapters'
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
  const fontDecrease = document.getElementById('fontDecrease');
  const fontIncrease = document.getElementById('fontIncrease');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  // State
  let currentIndex = 0;
  let fontSize = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize) || '18', 10);
  let readSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.readChapters) || '[]'));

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
    document.querySelectorAll('.theme-dot').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeSet === theme);
    });
  }

  function applyFontSize(size) {
    fontSize = Math.min(24, Math.max(15, size));
    document.documentElement.style.setProperty('--reader-font-size', fontSize + 'px');
    localStorage.setItem(STORAGE_KEYS.fontSize, String(fontSize));
  }

  function saveReadProgress(chapterId) {
    readSet.add(chapterId);
    localStorage.setItem(STORAGE_KEYS.readChapters, JSON.stringify([...readSet]));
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

  // Theme & font size listeners
  document.querySelectorAll('.theme-dot').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });

  fontDecrease.addEventListener('click', () => applyFontSize(fontSize - 1));
  fontIncrease.addEventListener('click', () => applyFontSize(fontSize + 1));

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
