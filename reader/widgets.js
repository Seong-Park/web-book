/* ==========================================================================
   Web Book Declarative Data Visualization & Interactive Widget Renderer
   Supports multi-chapter continuous scroll with globally unique widget keys.
   ========================================================================== */

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function defaultTag(type) {
    const map = {
      flow: '개념 도식',
      chart: '데이터 시각화',
      quadrant: '2×2 매트릭스',
      stepper: '단계별 탐험',
      'myth-fact': '오해 vs 근거',
      'slider-sim': '인터랙티브 시뮬레이터',
      compare: '핵심 비교표',
      checklist: '실전 체크리스트',
      dialogue: '핵심 문답',
      quiz: '이해도 퀴즈'
    };
    return map[type] || '시각화';
  }

  function renderWidgetHTML(w, widgetKey) {
    const key = String(widgetKey);
    const wid = `wb-widget-${key}`;
    const tag = w.tag || defaultTag(w.type);
    const header = `
      <div class="widget-header">
        <h3 class="widget-title">${esc(w.title || '')}</h3>
        <span class="widget-tag">${esc(tag)}</span>
      </div>
      ${w.desc ? `<p class="widget-desc">${esc(w.desc)}</p>` : ''}
    `;

    switch (w.type) {
      case 'flow': {
        const nodes = w.steps || [];
        const isVert = w.layout === 'vertical';
        const itemsHtml = nodes
          .map((s, i) => {
            const node = `
              <div class="flow-node ${s.highlight ? 'highlight' : ''}">
                <span class="flow-step-num">${esc(s.badge || `STEP ${i + 1}`)}</span>
                <div class="flow-node-title">${esc(s.title)}</div>
                <div class="flow-node-desc">${esc(s.desc)}</div>
              </div>
            `;
            const arrow = i < nodes.length - 1 ? `<div class="flow-arrow" aria-hidden="true">${isVert ? '↓' : '→'}</div>` : '';
            return node + arrow;
          })
          .join('');
        return `
          <div class="widget-box" data-widget-type="flow" id="${wid}">
            ${header}
            <div class="flow-track ${isVert ? 'vertical' : ''}">${itemsHtml}</div>
            ${w.cycleNote ? `<div class="flow-cycle-note">↻ ${esc(w.cycleNote)}</div>` : ''}
          </div>
        `;
      }

      case 'chart': {
        const items = w.items || [];
        const maxVal = Math.max(...items.map((x) => Number(x.value) || 0), 1);
        const rows = items
          .map((item) => {
            const pct = Math.max(4, Math.min(100, Math.round(((Number(item.value) || 0) / maxVal) * 100)));
            const tone = item.tone === 'warm' ? 'warm' : item.tone === 'coral' ? 'coral' : '';
            return `
              <div class="bar-row">
                <div class="bar-meta">
                  <span class="bar-label">${esc(item.label)}</span>
                  <span class="bar-val">${esc(item.display || item.value)}</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill ${tone}" style="width:${pct}%"></div>
                </div>
                ${item.note ? `<div class="bar-note">${esc(item.note)}</div>` : ''}
              </div>
            `;
          })
          .join('');
        return `
          <div class="widget-box" data-widget-type="chart" id="${wid}">
            ${header}
            <div class="bar-chart">${rows}</div>
            ${w.caption ? `<div class="chart-caption">${esc(w.caption)}</div>` : ''}
          </div>
        `;
      }

      case 'quadrant': {
        const cells = w.cells || [];
        const gridHtml = cells
          .slice(0, 4)
          .map((c) => {
            const toneClass = c.tone ? `tone-${c.tone}` : '';
            return `
              <div class="quadrant-cell ${toneClass}">
                ${c.badge ? `<span class="quadrant-cell-badge">${esc(c.badge)}</span>` : ''}
                <h4>${esc(c.title)}</h4>
                <p>${esc(c.desc)}</p>
              </div>
            `;
          })
          .join('');
        return `
          <div class="widget-box" data-widget-type="quadrant" id="${wid}">
            ${header}
            <div class="quadrant-wrap">
              ${w.yTop ? `<div class="quadrant-axis-top">▲ ${esc(w.yTop)}</div>` : ''}
              <div class="quadrant-middle">
                ${w.xLeft ? `<div class="quadrant-axis-side">◀ ${esc(w.xLeft)}</div>` : '<div></div>'}
                <div class="quadrant-grid">${gridHtml}</div>
                ${w.xRight ? `<div class="quadrant-axis-side">${esc(w.xRight)} ▶</div>` : '<div></div>'}
              </div>
              ${w.yBottom ? `<div class="quadrant-axis-bottom">▼ ${esc(w.yBottom)}</div>` : ''}
            </div>
          </div>
        `;
      }

      case 'stepper': {
        const steps = w.steps || [];
        const initIdx = Math.min(Math.max(0, w.defaultIndex || 0), Math.max(0, steps.length - 1));
        const init = steps[initIdx] || { title: '', desc: '' };
        return `
          <div class="widget-box" data-widget-type="stepper" data-widget-key="${esc(key)}" id="${wid}">
            ${header}
            <div class="stepper-tabs" role="tablist">
              ${steps
                .map(
                  (s, i) =>
                    `<button class="stepper-tab ${i === initIdx ? 'active' : ''}" type="button" data-step-i="${i}">${esc(s.tab || `${i + 1}단계`)}</button>`
                )
                .join('')}
            </div>
            <div class="stepper-panel">
              <h4>${esc(init.title)}</h4>
              <p>${esc(init.desc)}</p>
            </div>
          </div>
        `;
      }

      case 'myth-fact': {
        const cards = w.cards || [];
        return `
          <div class="widget-box" data-widget-type="myth-fact" id="${wid}">
            ${header}
            <div class="myth-grid">
              ${cards
                .map(
                  (c) => `
                  <button class="myth-card" type="button" aria-expanded="false">
                    <span class="myth-badge">흔한 오해</span>
                    <span class="myth-statement">${esc(c.myth)}</span>
                    <span class="myth-hint">눌러서 근거 확인</span>
                    <span class="myth-answer"><strong>실제 근거:</strong> ${esc(c.fact)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        `;
      }

      case 'slider-sim': {
        const min = w.min != null ? w.min : 1;
        const max = w.max != null ? w.max : 10;
        const step = w.step != null ? w.step : 1;
        const val = w.initial != null ? w.initial : Math.round((min + max) / 2);
        return `
          <div class="widget-box" data-widget-type="slider-sim" data-widget-key="${esc(key)}" id="${wid}">
            ${header}
            <div class="slider-row">
              <input type="range" class="sim-range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${esc(w.title || '시뮬레이터')}" />
              <div class="slider-value sim-current"></div>
            </div>
            <div class="compare-cards">
              <div class="compare-card">
                <div class="compare-label">${esc(w.leftLabel || '기준 A')}</div>
                <div class="compare-num sim-left-num">-</div>
                <p class="compare-sub sim-left-desc"></p>
              </div>
              <div class="compare-card highlight">
                <div class="compare-label">${esc(w.rightLabel || '비교 B')}</div>
                <div class="compare-num sim-right-num">-</div>
                <p class="compare-sub sim-right-desc"></p>
              </div>
            </div>
          </div>
        `;
      }

      case 'compare': {
        const cols = w.columns || [];
        const rows = w.rows || [];
        return `
          <div class="widget-box" data-widget-type="compare" id="${wid}">
            ${header}
            <div class="compare-table-wrap">
              <table class="compare-table">
                <thead>
                  <tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${rows
                    .map((r) => `<tr>${r.map((cell, ci) => `<td>${ci === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join('')}</tr>`)
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }

      case 'checklist': {
        const items = w.items || [];
        return `
          <div class="widget-box" data-widget-type="checklist" data-widget-key="${esc(key)}" id="${wid}">
            ${header}
            <div class="checklist-list">
              ${items
                .map(
                  (it, i) => `
                  <label class="checklist-item">
                    <input type="checkbox" data-check-i="${i}" />
                    <span class="checklist-text">
                      <strong>${esc(it.title)}</strong>
                      ${it.desc ? `<span>${esc(it.desc)}</span>` : ''}
                    </span>
                  </label>
                `
                )
                .join('')}
            </div>
            <div class="checklist-summary">0 / ${items.length}개 체크됨 — 해당하는 항목을 눌러 바로 점검해 보세요.</div>
          </div>
        `;
      }

      case 'dialogue': {
        const turns = w.turns || [];
        return `
          <div class="widget-box" data-widget-type="dialogue" id="${wid}">
            ${header}
            <div class="dialogue-stack">
              ${turns
                .map((t) => {
                  const role = t.role === 'critic' ? 'critic' : 'author';
                  return `
                    <div class="dialogue-card ${role}">
                      <div class="dialogue-speaker">${esc(t.speaker)}</div>
                      <p>${esc(t.text)}</p>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        `;
      }

      case 'quiz': {
        const qs = w.questions || [];
        return `
          <div class="widget-box" data-widget-type="quiz" data-widget-key="${esc(key)}" id="${wid}">
            <div class="widget-header">
              <h3 class="widget-title">${esc(w.title || '완독 점검 퀴즈')}</h3>
              <span class="widget-tag quiz-score-badge">0 / ${qs.length} 풀음</span>
            </div>
            ${w.desc ? `<p class="widget-desc">${esc(w.desc)}</p>` : ''}
            <div class="quiz-list">
              ${qs
                .map(
                  (item, qi) => `
                  <div class="quiz-card" data-qi="${qi}">
                    <p class="quiz-q">${esc(item.q)}</p>
                    <div class="quiz-options">
                      ${(item.options || [])
                        .map((opt, oi) => `<button class="quiz-opt" type="button" data-oi="${oi}">${oi + 1}. ${esc(opt)}</button>`)
                        .join('')}
                    </div>
                    <p class="quiz-feedback"></p>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        `;
      }

      default:
        return '';
    }
  }

  function evalPresetFormula(preset, x, params) {
    const p = params || {};
    switch (preset) {
      case 'compound': {
        const base = p.base || 100;
        const rate = p.rate || 0.08;
        return {
          left: Math.round(base * (1 + rate * x)).toLocaleString('ko-KR') + (p.unit || ''),
          right: Math.round(base * Math.pow(1 + rate, x)).toLocaleString('ko-KR') + (p.unit || '')
        };
      }
      case 'exponential': {
        return {
          left: Math.round(x * (p.stepSize || 1)).toLocaleString('ko-KR') + (p.unit || ''),
          right: Math.round(Math.pow(p.factor || 2, x)).toLocaleString('ko-KR') + (p.unit || '')
        };
      }
      case 'habit1pct':
        return { left: Math.pow(0.99, x).toFixed(2) + '배', right: Math.pow(1.01, x).toFixed(2) + '배' };
      case 'ratio':
      default:
        return {
          left: Number(((p.a || 1) * x).toFixed(1)).toLocaleString('ko-KR') + (p.unit || ''),
          right: Number(((p.b || 2) * x).toFixed(1)).toLocaleString('ko-KR') + (p.unit || '')
        };
    }
  }

  function bindWidgets(container, widgetMap, slug) {
    if (!widgetMap) return;

    // Stepper
    container.querySelectorAll('[data-widget-type="stepper"]').forEach((box) => {
      const w = widgetMap[box.dataset.widgetKey];
      if (!w || !w.steps) return;
      const panel = box.querySelector('.stepper-panel');
      box.querySelectorAll('.stepper-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          const i = Number(tab.dataset.stepI);
          box.querySelectorAll('.stepper-tab').forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');
          const st = w.steps[i];
          panel.innerHTML = `<h4>${esc(st.title)}</h4><p>${esc(st.desc)}</p>`;
          panel.classList.remove('wb-panel-enter');
          void panel.offsetWidth;
          panel.classList.add('wb-panel-enter');
        });
      });
    });

    // Myth vs Fact (MOV-053 Flip Card Perspective Reveal)
    container.querySelectorAll('.myth-card').forEach((card) => {
      card.addEventListener('click', () => {
        const revealed = card.classList.toggle('revealed');
        card.setAttribute('aria-expanded', String(revealed));
        card.classList.remove('wb-flipping');
        void card.offsetWidth;
        card.classList.add('wb-flipping');
        const badge = card.querySelector('.myth-badge');
        if (badge) badge.textContent = revealed ? '근거 확인됨' : '흔한 오해';
      });
    });

    // Slider Simulator
    container.querySelectorAll('[data-widget-type="slider-sim"]').forEach((box) => {
      const w = widgetMap[box.dataset.widgetKey];
      if (!w) return;
      const input = box.querySelector('.sim-range');
      const curEl = box.querySelector('.sim-current');
      const lNum = box.querySelector('.sim-left-num');
      const lDesc = box.querySelector('.sim-left-desc');
      const rNum = box.querySelector('.sim-right-num');
      const rDesc = box.querySelector('.sim-right-desc');

      const update = () => {
        const x = Number(input.value);
        curEl.textContent = `${x}${w.unitSuffix || ''}`;
        if (Array.isArray(w.points) && w.points.length) {
          const pt = w.points.reduce((best, item) =>
            Math.abs(item.x - x) < Math.abs(best.x - x) ? item : best
          );
          lNum.textContent = pt.left;
          lDesc.textContent = pt.leftDesc || '';
          rNum.textContent = pt.right;
          rDesc.textContent = pt.rightDesc || '';
        } else {
          const res = evalPresetFormula(w.preset, x, w.params);
          lNum.textContent = res.left;
          lDesc.textContent = w.leftDesc || '';
          rNum.textContent = res.right;
          rDesc.textContent = w.rightDesc || '';
        }
      };
      input.addEventListener('input', update);
      update();
    });

    // Checklist
    container.querySelectorAll('[data-widget-type="checklist"]').forEach((box) => {
      const keyName = box.dataset.widgetKey;
      const w = widgetMap[keyName];
      if (!w || !w.items) return;
      const storageKey = `webbook_check_${slug || 'book'}_${w.id || keyName}`;
      const saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
      const summary = box.querySelector('.checklist-summary');
      const inputs = box.querySelectorAll('input[type="checkbox"]');

      const refresh = () => {
        const count = saved.size;
        const total = w.items.length;
        const pct = total ? Math.round((count / total) * 100) : 0;
        let msg = w.feedbackLow || '지금 바로 실행할 1~2가지를 골라 시작해 보세요.';
        if (pct >= 80) msg = w.feedbackHigh || '훌륭해요! 핵심 원칙 대부분을 이미 실천하고 있네요.';
        else if (pct >= 40) msg = w.feedbackMid || '좋은 출발이에요! 남은 항목을 하나씩 루틴에 붙여보세요.';
        summary.textContent = `${count} / ${total}개 완료 (${pct}%) — ${msg}`;
      };

      inputs.forEach((cb) => {
        const ci = Number(cb.dataset.checkI);
        if (saved.has(ci)) {
          cb.checked = true;
          cb.closest('.checklist-item').classList.add('checked');
        }
        cb.addEventListener('change', () => {
          if (cb.checked) saved.add(ci);
          else saved.delete(ci);
          const row = cb.closest('.checklist-item');
          row.classList.toggle('checked', cb.checked);
          if (cb.checked) {
            row.classList.remove('wb-check-pop');
            void row.offsetWidth;
            row.classList.add('wb-check-pop');
          }
          localStorage.setItem(storageKey, JSON.stringify([...saved]));
          refresh();
        });
      });
      refresh();
    });

    // Quiz
    container.querySelectorAll('[data-widget-type="quiz"]').forEach((box) => {
      const w = widgetMap[box.dataset.widgetKey];
      if (!w || !w.questions) return;
      const badge = box.querySelector('.quiz-score-badge');
      let answered = 0;
      let correct = 0;

      box.querySelectorAll('.quiz-card').forEach((card) => {
        const qi = Number(card.dataset.qi);
        const item = w.questions[qi];
        const feedback = card.querySelector('.quiz-feedback');
        const buttons = card.querySelectorAll('.quiz-opt');

        buttons.forEach((btn) => {
          btn.addEventListener('click', () => {
            if (card.dataset.done === '1') return;
            card.dataset.done = '1';
            answered++;
            const chosen = Number(btn.dataset.oi);
            buttons.forEach((b) => (b.disabled = true));
            if (buttons[item.answer]) buttons[item.answer].classList.add('correct');
            if (chosen === item.answer) {
              correct++;
              feedback.textContent = '정답! ' + item.explain;
              if (window.WebBookMotion) window.WebBookMotion.burstAt(btn, ['#1e40af', '#38bdf8', '#10b981']);
            } else {
              btn.classList.add('wrong');
              feedback.textContent = '오답 — ' + item.explain;
              if (window.WebBookMotion) window.WebBookMotion.shake(btn);
            }
            feedback.classList.add('show');
            badge.textContent = `${answered} / ${w.questions.length} 풀음 (정답 ${correct}개)`;

            if (answered === w.questions.length && correct === w.questions.length && window.WebBookMotion) {
              window.WebBookMotion.confettiBurst(42);
              window.WebBookMotion.showToast('완독 퀴즈 만점을 달성했습니다!');
            }
          });
        });
      });
    });
  }

  window.WebBookWidgets = {
    renderWidgetHTML,
    bindWidgets,
    evalPresetFormula
  };
})();
