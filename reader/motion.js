/* ==========================================================================
   Web Book Motion Engine (reader/motion.js)
   Implements curated micro-interactions from Seong-Park/ui-motion-warehouse:
   - MOV-018 Scroll Reveal
   - MOV-027 Shake
   - MOV-028 / MOV-102 Toast & Undo Snackbar
   - MOV-029 Confetti
   - MOV-030 Like Burst
   - MOV-052 Hover Tilt 3D
   - MOV-074 Hide on Scroll (Topbar)
   - MOV-085 Marker Highlight Sweep
   ========================================================================== */

(function () {
  const reducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // MOV-028 & MOV-102: Toast / Undo Snackbar
  let toastHost = null;
  function ensureToastHost() {
    if (!toastHost) {
      toastHost = document.createElement('div');
      toastHost.className = 'wb-toast-host';
      toastHost.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastHost);
    }
    return toastHost;
  }

  function showToast(message, options) {
    const opts = options || {};
    const host = ensureToastHost();
    // Keep toast stack clean (max 2)
    while (host.children.length >= 2) host.firstChild.remove();

    const el = document.createElement('div');
    el.className = 'wb-toast';
    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    el.appendChild(textSpan);

    let timer = null;
    const dismiss = () => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 260);
    };

    if (opts.actionLabel && typeof opts.onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wb-toast-action';
      btn.textContent = opts.actionLabel;
      btn.addEventListener('click', () => {
        clearTimeout(timer);
        opts.onAction();
        dismiss();
      });
      el.appendChild(btn);
    }

    host.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    timer = setTimeout(dismiss, opts.duration || 2600);
  }

  // MOV-030: Like Burst
  function burstAt(targetEl, colors) {
    if (reducedMotion() || !targetEl) return;
    targetEl.classList.remove('wb-like-pop');
    void targetEl.offsetWidth;
    targetEl.classList.add('wb-like-pop');

    const rect = targetEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const palette = colors || ['#e11d48', '#fb7185', '#f59e0b', '#3b82f6'];

    for (let i = 0; i < 8; i++) {
      const dot = document.createElement('span');
      dot.className = 'wb-burst-particle';
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = palette[i % palette.length];
      document.body.appendChild(dot);

      const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.3 - 0.15);
      const dist = 24 + Math.random() * 16;
      requestAnimationFrame(() => {
        dot.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0.2)`;
        dot.style.opacity = '0';
      });
      setTimeout(() => dot.remove(), 580);
    }
  }

  // MOV-027: Shake
  function shake(el) {
    if (reducedMotion() || !el) return;
    el.classList.remove('wb-shake');
    void el.offsetWidth;
    el.classList.add('wb-shake');
  }

  // MOV-029: Lightweight Celebratory Confetti
  function confettiBurst(count) {
    if (reducedMotion()) return;
    const total = count || 36;
    const colors = ['#1e40af', '#3b82f6', '#f59e0b', '#e11d48', '#10b981', '#38bdf8'];
    const vw = window.innerWidth;

    for (let i = 0; i < total; i++) {
      const p = document.createElement('span');
      p.className = 'wb-confetti';
      const startX = vw * (0.2 + Math.random() * 0.6);
      const driftX = (Math.random() - 0.5) * 260;
      const fallY = window.innerHeight * (0.55 + Math.random() * 0.45);
      const rot = (Math.random() - 0.5) * 720;
      const dur = 950 + Math.random() * 650;

      p.style.left = startX + 'px';
      p.style.top = '-12px';
      p.style.background = colors[i % colors.length];
      p.style.transition = `transform ${dur}ms cubic-bezier(0.2, 0.8, 0.3, 1), opacity ${dur}ms ease-in`;
      document.body.appendChild(p);

      requestAnimationFrame(() => {
        p.style.transform = `translate(${driftX}px, ${fallY}px) rotate(${rot}deg)`;
        p.style.opacity = '0';
      });
      setTimeout(() => p.remove(), dur + 60);
    }
  }

  // MOV-052: Hover Tilt 3D for Bookstore 2:3 Covers
  function initTiltCards(root) {
    if (reducedMotion()) return;
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
    const scope = root || document;
    scope.querySelectorAll('.shelf-cover-link, .spotlight-cover, .book-cover-frame').forEach((card) => {
      if (card.dataset.wbTiltBound === '1') return;
      card.dataset.wbTiltBound = '1';
      card.classList.add('wb-tilt-card');

      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 10;
        const ry = (px - 0.5) * 12;
        card.classList.add('is-tilting');
        card.style.setProperty('--glare-x', `${Math.round(px * 100)}%`);
        card.style.setProperty('--glare-y', `${Math.round(py * 100)}%`);
        card.style.transform = `perspective(820px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  // MOV-018: Scroll Reveal & MOV-085: Marker Highlight Sweep
  function initReaderScrollMotion(root) {
    const scope = root || document;
    const revealTargets = scope.querySelectorAll('.chapter-divider, .widget-box, .excerpt-card, .callout, .book-end-card');
    const markTargets = scope.querySelectorAll('.chapter-body mark');

    if (reducedMotion() || !('IntersectionObserver' in window)) {
      return;
    }

    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('wb-reveal');
      }
    });

    markTargets.forEach((m) => {
      m.classList.add('wb-hl-ready');
      const rect = m.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        m.classList.add('is-drawn');
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    scope.querySelectorAll('.wb-reveal').forEach((el) => revealObserver.observe(el));

    const hlObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
            hlObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -12% 0px' }
    );

    scope.querySelectorAll('.wb-hl-ready:not(.is-drawn)').forEach((m) => hlObserver.observe(m));

    // MOV-081 & MOV-003: Staggered Determinate Bar Chart Scroll Fill
    const chartBoxes = scope.querySelectorAll('[data-widget-type="chart"]');
    chartBoxes.forEach((box) => {
      const fills = box.querySelectorAll('.bar-fill');
      const rect = box.getBoundingClientRect();
      fills.forEach((f, idx) => {
        f.classList.add('wb-bar-ready');
        f.style.setProperty('--bar-i', String(idx));
        if (rect.top < window.innerHeight * 0.9) {
          f.classList.add('is-filled');
        }
      });
    });

    const chartObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.bar-fill.wb-bar-ready').forEach((f) => {
              f.classList.add('is-filled');
            });
            chartObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    chartBoxes.forEach((box) => chartObserver.observe(box));
  }

  // MOV-074: Hide Topbar on Scroll Down, Reveal on Scroll Up
  function initHideOnScroll(topbarEl) {
    if (reducedMotion() || !topbarEl) return;
    let lastY = window.scrollY;
    let ticking = false;

    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          const delta = y - lastY;
          if (y > 140 && delta > 8) {
            topbarEl.classList.add('topbar-hidden');
          } else if (delta < -6 || y <= 90) {
            topbarEl.classList.remove('topbar-hidden');
          }
          lastY = y;
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  // MOV-058 / MOV-067 / MOV-087: Circular Reveal Theme Transition
  function transitionTheme(applyFn, originEl) {
    if (typeof applyFn !== 'function') return;
    if (originEl) {
      originEl.classList.remove('wb-theme-spin');
      void originEl.offsetWidth;
      originEl.classList.add('wb-theme-spin');
    }
    if (reducedMotion() || typeof document.startViewTransition !== 'function') {
      applyFn();
      return;
    }

    let x = window.innerWidth - 40;
    let y = 28;
    if (originEl && originEl.getBoundingClientRect) {
      const r = originEl.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
    const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const vt = document.startViewTransition(() => {
      applyFn();
    });
    vt.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`]
          },
          {
            duration: 460,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      })
      .catch(() => {});
  }

  // MOV-065: Dynamic Island Chapter Pill
  let islandEl = null;
  let islandTimer = null;
  function showDynamicIsland(badge, title, pct) {
    if (reducedMotion()) return;
    if (!islandEl) {
      islandEl = document.createElement('div');
      islandEl.className = 'wb-island';
      islandEl.setAttribute('aria-live', 'polite');
      islandEl.innerHTML = `
        <span class="wb-island-badge" id="wbIslandBadge"></span>
        <span class="wb-island-title" id="wbIslandTitle"></span>
        <span class="wb-island-pct" id="wbIslandPct"></span>
      `;
      document.body.appendChild(islandEl);
    }
    islandEl.querySelector('#wbIslandBadge').textContent = badge || '';
    islandEl.querySelector('#wbIslandTitle').textContent = title || '';
    islandEl.querySelector('#wbIslandPct').textContent = pct != null ? `${pct}%` : '';

    islandEl.classList.remove('show');
    void islandEl.offsetWidth;
    islandEl.classList.add('show');
    clearTimeout(islandTimer);
    islandTimer = setTimeout(() => {
      if (islandEl) islandEl.classList.remove('show');
    }, 2200);
  }

  // MOV-019: Sticky Header Shrink
  function initStickyHeaderShrink(headerEl) {
    if (!headerEl) return;
    let ticking = false;
    const update = () => {
      headerEl.classList.toggle('is-shrunk', window.scrollY > 36);
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  // MOV-025: Tactile Ripple (delegated)
  let rippleBound = false;
  function initRipple() {
    if (reducedMotion() || rippleBound) return;
    rippleBound = true;
    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest('.btn-solid, .btn-primary, .btn-secondary, .cat-chip, .quiz-opt');
      if (!target || target.disabled) return;
      target.classList.add('wb-ripple-host');
      const r = target.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 0.85;
      const wave = document.createElement('span');
      wave.className = 'wb-ripple-wave';
      wave.style.width = size + 'px';
      wave.style.height = size + 'px';
      wave.style.left = e.clientX - r.left - size / 2 + 'px';
      wave.style.top = e.clientY - r.top - size / 2 + 'px';
      target.appendChild(wave);
      setTimeout(() => wave.remove(), 580);
    });
  }

  // MOV-054: Magnetic CTA Buttons (desktop pointer)
  function initMagnetic(root) {
    if (reducedMotion()) return;
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
    const scope = root || document;
    scope.querySelectorAll('.spotlight-card .btn-solid, .book-end-actions .btn-primary, .cover-actions .btn-primary').forEach((btn) => {
      if (btn.dataset.wbMagBound === '1') return;
      btn.dataset.wbMagBound = '1';
      btn.classList.add('wb-magnetic');
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 9;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // MOV-096 & MOV-070: Segmented Control Sliding Pill Indicator
  function syncSegmentedControl(container, itemSelector) {
    if (!container) return;
    container.classList.add('wb-seg-host');
    let pill = container.querySelector('.wb-seg-pill');
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'wb-seg-pill';
      pill.setAttribute('aria-hidden', 'true');
      container.prepend(pill);
    }
    const active = container.querySelector(`${itemSelector || 'button'}.active`);
    if (!active) {
      pill.style.opacity = '0';
      return;
    }
    pill.style.opacity = '1';
    pill.style.width = active.offsetWidth + 'px';
    pill.style.height = active.offsetHeight + 'px';
    pill.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop - 3}px)`;
  }

  // MOV-042: Count Up Stat Animation
  function animateCountUp(el, targetVal) {
    if (!el) return;
    const end = Number(targetVal) || 0;
    const start = parseInt(el.dataset.wbCount ?? el.textContent, 10);
    el.dataset.wbCount = String(end);
    if (reducedMotion() || Number.isNaN(start) || start === end) {
      el.textContent = String(end);
      return;
    }
    const dur = 420;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(start + (end - start) * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // MOV-151: Badge Pop
  function popBadge(el) {
    if (reducedMotion() || !el) return;
    el.classList.remove('wb-badge-pop');
    void el.offsetWidth;
    el.classList.add('wb-badge-pop');
  }

  // MOV-076: Fly to My Shelf Parabolic Arc
  function flyToTarget(sourceEl, targetEl) {
    if (reducedMotion() || !sourceEl || !targetEl) return;
    const sr = sourceEl.getBoundingClientRect();
    const tr = targetEl.getBoundingClientRect();
    if (tr.width === 0 && tr.height === 0) return;

    const sx = sr.left + sr.width / 2 - 12;
    const sy = sr.top + sr.height / 2 - 12;
    const tx = tr.left + tr.width / 2 - 12;
    const ty = tr.top + tr.height / 2 - 12;

    const dot = document.createElement('div');
    dot.className = 'wb-fly-dot';
    dot.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
    dot.style.left = '0px';
    dot.style.top = '0px';
    document.body.appendChild(dot);

    const dur = 540;
    const t0 = performance.now();
    const cx = (sx + tx) / 2;
    const cy = Math.min(sy, ty) - 70;

    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const omt = 1 - e;
      const x = omt * omt * sx + 2 * omt * e * cx + e * e * tx;
      const y = omt * omt * sy + 2 * omt * e * cy + e * e * ty;
      const scale = 1 - 0.35 * e;
      dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
      dot.style.opacity = String(t > 0.82 ? Math.max(0, 1 - (t - 0.82) / 0.18) : 1);
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        dot.remove();
        popBadge(targetEl);
      }
    };
    requestAnimationFrame(tick);
  }

  window.WebBookMotion = {
    showToast,
    burstAt,
    shake,
    confettiBurst,
    initTiltCards,
    initReaderScrollMotion,
    initHideOnScroll,
    transitionTheme,
    showDynamicIsland,
    initStickyHeaderShrink,
    initRipple,
    initMagnetic,
    syncSegmentedControl,
    animateCountUp,
    popBadge,
    flyToTarget
  };
})();
