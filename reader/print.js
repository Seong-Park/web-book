/* ==========================================================================
   Web Book Print / PDF Engine (reader/print.js)
   Lazy-loaded by reader.js. Rebuilds the whole book from BOOK_DATA into a
   dedicated, print-only document (#printBook) so that "PDF로 저장" produces a
   clean paginated book: cover → title page → contents → about → chapters →
   must-read excerpts → appendix (glossary · quiz · references) → answer key →
   colophon. Interactive widgets are flattened into static, readable forms.
   ========================================================================== */

(function () {
  const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cssString(str) {
    return '"' + String(str == null ? '' : str).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/[\r\n]+/g, ' ') + '"';
  }

  function anchorId(id) {
    return 'pb-' + String(id || 'section').replace(/[^a-zA-Z0-9_-]/g, '-');
  }

  // Re-key SVG defs so the print cover never references gradients that live
  // inside the (display:none in print) on-screen reader cover.
  function printCoverSvg(svg) {
    if (!svg) return '';
    return String(svg)
      .replace(/([a-z]{2}_\d+)_f\b/g, '$1_p')
      .replace(/<svg\b(?![^>]*preserveAspectRatio)/, '<svg preserveAspectRatio="xMidYMid slice"');
  }

  /* ------------------------------------------------------------------------
     Static (print) widget renderers
     ------------------------------------------------------------------------ */
  const W = () => window.WebBookWidgets;

  function widgetHeader(w, fallbackTag) {
    return `
      <div class="widget-header">
        <h3 class="widget-title">${esc(w.title || '')}</h3>
        <span class="widget-tag">${esc(w.tag || fallbackTag)}</span>
      </div>
      ${w.desc ? `<p class="widget-desc">${esc(w.desc)}</p>` : ''}`;
  }

  function sliderSamples(w) {
    const min = w.min != null ? Number(w.min) : 1;
    const max = w.max != null ? Number(w.max) : 10;
    const step = w.step != null ? Number(w.step) || 1 : 1;
    if (Array.isArray(w.points) && w.points.length) {
      return w.points.slice().sort((a, b) => a.x - b.x).map((pt) => ({
        x: pt.x, left: pt.left, leftDesc: pt.leftDesc || '', right: pt.right, rightDesc: pt.rightDesc || ''
      }));
    }
    const evalFn = W() && W().evalPresetFormula;
    if (!evalFn) return [];
    const xs = new Set();
    const n = 5;
    for (let i = 0; i < n; i++) {
      const raw = min + ((max - min) * i) / (n - 1);
      xs.add(Number((Math.round(raw / step) * step).toFixed(4)));
    }
    return [...xs].sort((a, b) => a - b).map((x) => {
      const r = evalFn(w.preset, x, w.params);
      return { x, left: r.left, leftDesc: '', right: r.right, rightDesc: '' };
    });
  }

  function renderPrintWidget(w, key, quizSink) {
    switch (w.type) {
      case 'stepper': {
        const steps = w.steps || [];
        return `
          <div class="widget-box pb-widget" data-widget-type="stepper">
            ${widgetHeader(w, '단계별 탐험')}
            <ol class="pb-steps">
              ${steps.map((s, i) => `
                <li class="pb-step">
                  <span class="pb-step-tab">${esc(s.tab || `${i + 1}단계`)}</span>
                  <div><h4>${esc(s.title)}</h4><p>${esc(s.desc)}</p></div>
                </li>`).join('')}
            </ol>
          </div>`;
      }
      case 'myth-fact': {
        const cards = w.cards || [];
        return `
          <div class="widget-box pb-widget" data-widget-type="myth-fact">
            ${widgetHeader(w, '오해 vs 근거')}
            <div class="pb-myths">
              ${cards.map((c) => `
                <div class="pb-myth">
                  <p class="pb-myth-q"><span>흔한 오해</span>${esc(c.myth)}</p>
                  <p class="pb-myth-a"><span>실제 근거</span>${esc(c.fact)}</p>
                </div>`).join('')}
            </div>
          </div>`;
      }
      case 'slider-sim': {
        const rows = sliderSamples(w);
        const unit = w.unitSuffix || '';
        return `
          <div class="widget-box pb-widget" data-widget-type="slider-sim">
            ${widgetHeader(w, '시뮬레이션 결과표')}
            <table class="compare-table pb-sim-table">
              <thead><tr><th>입력값</th><th>${esc(w.leftLabel || '기준 A')}</th><th>${esc(w.rightLabel || '비교 B')}</th></tr></thead>
              <tbody>
                ${rows.map((r) => `
                  <tr>
                    <td><strong>${esc(r.x)}${esc(unit)}</strong></td>
                    <td>${esc(r.left)}${r.leftDesc ? `<br /><small>${esc(r.leftDesc)}</small>` : ''}</td>
                    <td>${esc(r.right)}${r.rightDesc ? `<br /><small>${esc(r.rightDesc)}</small>` : ''}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
            ${!w.points && (w.leftDesc || w.rightDesc) ? `<p class="pb-sim-note">${esc([w.leftDesc, w.rightDesc].filter(Boolean).join(' / '))}</p>` : ''}
          </div>`;
      }
      case 'checklist': {
        const items = w.items || [];
        return `
          <div class="widget-box pb-widget" data-widget-type="checklist">
            ${widgetHeader(w, '실전 체크리스트')}
            <ul class="pb-checklist">
              ${items.map((it) => `
                <li><span class="pb-box" aria-hidden="true"></span>
                  <div><strong>${esc(it.title)}</strong>${it.desc ? `<span>${esc(it.desc)}</span>` : ''}</div>
                </li>`).join('')}
            </ul>
          </div>`;
      }
      case 'quiz': {
        const qs = w.questions || [];
        const startNo = quizSink.length;
        qs.forEach((q) => quizSink.push(q));
        return `
          <div class="widget-box pb-widget" data-widget-type="quiz">
            <div class="widget-header">
              <h3 class="widget-title">${esc(w.title || '완독 점검 퀴즈')}</h3>
              <span class="widget-tag">정답은 책 끝 「정답과 해설」</span>
            </div>
            <ol class="pb-quiz" style="list-style:none;padding-left:0;">
              ${qs.map((q, qi) => {
                const text = String(q.q || '');
                const hasPrefix = /^Q?\d+[.):\s]/.test(text.trim());
                return `
                <li class="pb-quiz-item">
                  <p class="pb-quiz-q">${hasPrefix ? '' : `${startNo + qi + 1}. `}${esc(text)}</p>
                  <ul class="pb-quiz-opts">
                    ${(q.options || []).map((opt, oi) => `<li><span>${CIRCLED[oi] || oi + 1 + '.'}</span> ${esc(opt)}</li>`).join('')}
                  </ul>
                </li>`;
              }).join('')}
            </ol>
          </div>`;
      }
      default:
        return W() ? W().renderWidgetHTML(w, 'print-' + key) : '';
    }
  }

  function renderBody(ch, chIdx, quizSink) {
    let body = ch.html || '';
    const widgets = ch.widgets || [];
    const used = new Set();
    body = body.replace(/\{\{WIDGET_(\d+)\}\}/g, (_, n) => {
      const i = Number(n);
      if (!widgets[i]) return '';
      used.add(i);
      return renderPrintWidget(widgets[i], `${chIdx}-${i}`, quizSink);
    });
    widgets.forEach((w, i) => {
      if (!used.has(i)) body += renderPrintWidget(w, `${chIdx}-${i}`, quizSink);
    });
    return body;
  }

  /* ------------------------------------------------------------------------
     Document assembly
     ------------------------------------------------------------------------ */
  function build(ctx) {
    const book = ctx.book;
    const chapters = ctx.chapters || [];
    const coverObj = book.cover && typeof book.cover === 'object' ? book.cover : {};
    const tierLabel = book.sourceTier === 'original' ? '원문 직접 기반' : '오픈소스 · 공개자료 교차검증';
    const sourceUrl = location.origin + location.pathname;
    const today = new Date();
    const dateStr = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;
    const quizAnswers = [];

    const toc = [];
    const sectionsHtml = [];

    // About this book (cover takeaways + structure)
    const hasAbout = (Array.isArray(coverObj.takeaways) && coverObj.takeaways.length) || (Array.isArray(coverObj.highlights) && coverObj.highlights.length);
    if (hasAbout) {
      toc.push({ id: 'about', badge: '들어가며', title: '이 책에 대하여' });
      sectionsHtml.push(`
        <section class="pb-chapter" id="${anchorId('about')}">
          <header class="pb-ch-head">
            <p class="pb-ch-badge">들어가며</p>
            <h2 class="pb-ch-title">이 책에 대하여</h2>
            ${coverObj.thesis ? `<div class="pb-tldr">${esc(coverObj.thesis)}</div>` : ''}
          </header>
          <div class="chapter-body pb-body">
            ${Array.isArray(coverObj.takeaways) && coverObj.takeaways.length ? `
              <h2>이 책에서 얻어갈 핵심 인사이트</h2>
              <ol class="pb-takeaways">${coverObj.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
            ${Array.isArray(coverObj.highlights) && coverObj.highlights.length ? `
              <h2>전체 구성 한눈에 보기</h2>
              <div class="pb-overview">
                ${coverObj.highlights.map((h) => `
                  <div class="pb-overview-item">
                    <span class="pb-overview-kicker">${esc(h.kicker)}</span>
                    <strong>${esc(h.label)}</strong>
                    <p>${esc(h.desc)}</p>
                  </div>`).join('')}
              </div>` : ''}
          </div>
        </section>`);
    }

    chapters.forEach((ch, chIdx) => {
      if (ch.isCover) return;

      if (ch.id === 'excerpts' && Array.isArray(book.excerpts)) {
        toc.push({ id: ch.id, badge: ch.badge, title: ch.title });
        sectionsHtml.push(`
          <section class="pb-chapter" id="${anchorId(ch.id)}">
            <header class="pb-ch-head">
              <p class="pb-ch-badge">${esc(ch.badge)}</p>
              <h2 class="pb-ch-title">${esc(ch.title)}</h2>
              ${ch.engTitle ? `<p class="pb-ch-eng">${esc(ch.engTitle)}</p>` : ''}
              ${ch.tldr ? `<div class="pb-tldr">${esc(ch.tldr)}</div>` : ''}
            </header>
            <div class="chapter-body pb-body">
              ${book.excerpts.map((ex, i) => `
                <article class="pb-excerpt">
                  <p class="pb-excerpt-loc">${esc(ex.location || `핵심 발췌 ${i + 1}`)}</p>
                  <p class="pb-excerpt-quote">“${esc(ex.quote)}”</p>
                  ${ex.original ? `<p class="pb-excerpt-orig">${esc(ex.original)}</p>` : ''}
                  ${ex.why ? `<p class="pb-excerpt-why"><strong>왜 반드시 읽어야 하는가</strong> ${esc(ex.why)}</p>` : ''}
                  ${ex.sourceNote ? `<p class="pb-excerpt-note">${esc(ex.sourceNote)}</p>` : ''}
                </article>`).join('')}
            </div>
          </section>`);
        return;
      }

      if (ch.id === 'appendix' && book.appendix) {
        const app = book.appendix;
        toc.push({ id: ch.id, badge: '부록', title: '핵심 용어 사전 · 완독 퀴즈 · 출처' });
        const glossary = Array.isArray(app.glossary) && app.glossary.length ? `
          <h2>핵심 용어 사전</h2>
          <dl class="pb-glossary">
            ${app.glossary.map((g) => `
              <div class="pb-gloss-item">
                <dt>${esc(g.term)}${g.en ? ` <span>${esc(g.en)}</span>` : ''}</dt>
                <dd>${esc(g.def)}</dd>
              </div>`).join('')}
          </dl>` : '';
        const quiz = Array.isArray(app.quiz) && app.quiz.length
          ? `<h2>완독 점검 퀴즈</h2>${renderPrintWidget({ type: 'quiz', title: '방금 읽은 핵심 내용을 확인해 보세요', questions: app.quiz }, 'appendix-quiz', quizAnswers)}`
          : '';
        const refs = Array.isArray(app.references) && app.references.length ? `
          <h2>원문 및 참고 자료 출처</h2>
          <ol class="pb-refs">
            ${app.references.map((r) => {
              if (typeof r === 'string') return `<li>${esc(r)}</li>`;
              return `<li><strong>${esc(r.title || r.label || '')}</strong>${r.desc ? ` — ${esc(r.desc)}` : ''}${r.url ? `<br /><a href="${esc(r.url)}">${esc(r.url)}</a>` : ''}</li>`;
            }).join('')}
          </ol>` : '';
        sectionsHtml.push(`
          <section class="pb-chapter" id="${anchorId(ch.id)}">
            <header class="pb-ch-head">
              <p class="pb-ch-badge">부록</p>
              <h2 class="pb-ch-title">${esc(ch.title)}</h2>
              ${ch.engTitle ? `<p class="pb-ch-eng">${esc(ch.engTitle)}</p>` : ''}
            </header>
            <div class="chapter-body pb-body">${glossary}${quiz}${refs}</div>
          </section>`);
        return;
      }

      toc.push({ id: ch.id, badge: ch.badge, title: ch.title, eng: ch.engTitle });
      sectionsHtml.push(`
        <section class="pb-chapter" id="${anchorId(ch.id)}">
          <header class="pb-ch-head">
            <p class="pb-ch-badge">${esc(ch.badge || '')}</p>
            <h2 class="pb-ch-title">${esc(ch.title || '')}</h2>
            ${ch.engTitle ? `<p class="pb-ch-eng">${esc(ch.engTitle)}</p>` : ''}
            ${ch.tldr ? `<div class="pb-tldr"><strong>핵심 요약</strong> ${esc(ch.tldr)}</div>` : ''}
          </header>
          <div class="chapter-body pb-body">${renderBody(ch, chIdx, quizAnswers)}</div>
        </section>`);
    });

    // Answer key
    let answerKey = '';
    if (quizAnswers.length) {
      toc.push({ id: 'answers', badge: '부록', title: '정답과 해설' });
      answerKey = `
        <section class="pb-chapter pb-answers" id="${anchorId('answers')}">
          <header class="pb-ch-head">
            <p class="pb-ch-badge">부록</p>
            <h2 class="pb-ch-title">정답과 해설</h2>
          </header>
          <ol class="pb-answer-list">
            ${quizAnswers.map((q) => {
              const ans = Number(q.answer);
              const optText = Array.isArray(q.options) && q.options[ans] != null ? q.options[ans] : '';
              return `<li><p><strong>${CIRCLED[ans] || ans + 1} ${esc(optText)}</strong></p>${q.explain ? `<p>${esc(q.explain)}</p>` : ''}</li>`;
            }).join('')}
          </ol>
        </section>`;
    }

    const coverPage = `
      <section class="pb-cover" aria-label="표지">
        <div class="pb-cover-art">${printCoverSvg(ctx.coverSvg)}</div>
      </section>`;

    const titlePage = `
      <section class="pb-front pb-titlepage">
        <p class="pb-tp-cat">${esc(book.category || '정보전달 웹북')}</p>
        <h1 class="pb-tp-title">${esc(book.title)}</h1>
        ${book.subtitle ? `<p class="pb-tp-sub">${esc(book.subtitle)}</p>` : ''}
        <p class="pb-tp-author">${esc(book.author || '')}${book.year ? ` · ${esc(book.year)}` : ''}</p>
        ${coverObj.thesis ? `<p class="pb-tp-thesis">${esc(coverObj.thesis)}</p>` : ''}
        <p class="pb-tp-foot">누구나 쉽게 읽는 웹북 · ${esc(tierLabel)}</p>
      </section>`;

    const tocPage = `
      <section class="pb-front pb-toc" id="${anchorId('toc')}">
        <h2 class="pb-toc-title">차례</h2>
        <ol class="pb-toc-list">
          ${toc.map((t) => `
            <li>
              <a href="#${anchorId(t.id)}">
                <span class="pb-toc-badge">${esc(t.badge || '')}</span>
                <span class="pb-toc-text">${esc(t.title || '')}${t.eng ? `<small>${esc(t.eng)}</small>` : ''}</span>
              </a>
            </li>`).join('')}
        </ol>
      </section>`;

    const subStr = book.subtitle ? String(book.subtitle) : '';
    const yearSuffix = book.year && !subStr.includes(String(book.year)) ? ` (${esc(book.year)})` : '';
    const colophon = `
      <section class="pb-colophon">
        <div class="pb-colophon-inner">
          <p class="pb-col-title">《${esc(book.title)}》</p>
          <p>원작: ${esc(book.author || '')}${subStr ? `, <em>${esc(subStr)}</em>` : ''}${yearSuffix}</p>
          <p>자료 기반: ${esc(tierLabel)}</p>
          ${book.appendix && book.appendix.copyrightNote ? `<p>${esc(book.appendix.copyrightNote)}</p>` : '<p>이 웹북은 정보전달과 학습을 위해 쉬운 한국어 해설과 데이터 시각화로 재구성한 디지털 북입니다.</p>'}
          <p>온라인 웹북: <a href="${esc(sourceUrl)}">${esc(sourceUrl)}</a></p>
          <p>PDF 생성일: ${esc(dateStr)}</p>
        </div>
      </section>`;

    const root = document.createElement('div');
    root.id = 'printBook';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
      <style>
        @page {
          @top-right { content: ${cssString('《' + book.title + '》')}; }
        }
        @page cover { @top-right { content: none; } }
        @page front { @top-right { content: none; } }
      </style>
      ${coverPage}${titlePage}${tocPage}${sectionsHtml.join('')}${answerKey}${colophon}`;
    return root;
  }

  let built = null;

  function ensure(ctx) {
    if (built && document.body.contains(built)) return built;
    built = build(ctx);
    document.body.appendChild(built);
    return built;
  }

  async function print(ctx) {
    ensure(ctx);
    try {
      if (document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
      }
    } catch (_) {}
    const prevTitle = document.title;
    const b = ctx.book;
    document.title = `${b.title}${b.author ? ' — ' + String(b.author).replace(/\s*\([^)]*\)/g, '') : ''}`;
    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
    // Some mobile browsers never fire afterprint; restore defensively.
    setTimeout(restore, 4000);
  }

  window.WebBookPrint = { build, ensure, print };
})();
