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

  window.WebBookMotion = {
    showToast,
    burstAt,
    shake,
    confettiBurst,
    initTiltCards,
    initReaderScrollMotion,
    initHideOnScroll
  };
})();
