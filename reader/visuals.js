/* ==========================================================================
   Web Book Zero-Image Editorial Cover Generator (reader/visuals.js)
   Generates crisp, unique, deterministic inline SVG book covers per book
   based on category palette + slug hash. Zero binary storage cost!
   ========================================================================== */

(function () {
  const CATEGORY_THEMES = {
    'tech-ai': {
      bg1: '#0b132b', bg2: '#132a4a', accent: '#2dd4bf', warm: '#fbbf24', motif: 'orbit'
    },
    'science': {
      bg1: '#0c1821', bg2: '#1b3a4b', accent: '#38bdf8', warm: '#a78bfa', motif: 'constellation'
    },
    'psychology': {
      bg1: '#1e1633', bg2: '#312352', accent: '#c084fc', warm: '#f472b6', motif: 'waves'
    },
    'economics': {
      bg1: '#0f201d', bg2: '#1b3b34', accent: '#34d399', warm: '#fbbf24', motif: 'strata'
    },
    'business': {
      bg1: '#1c1917', bg2: '#322b26', accent: '#f59e0b', warm: '#fb923c', motif: 'prism'
    },
    'history': {
      bg1: '#231612', bg2: '#3e2720', accent: '#e09f3e', warm: '#e76f51', motif: 'arch'
    },
    'philosophy': {
      bg1: '#181c24', bg2: '#2a3040', accent: '#93c5fd', warm: '#fcd34d', motif: 'compass'
    },
    'health': {
      bg1: '#0f2421', bg2: '#16423c', accent: '#4ade80', warm: '#38bdf8', motif: 'helix'
    },
    'engineering': {
      bg1: '#111827', bg2: '#1f2937', accent: '#60a5fa', warm: '#34d399', motif: 'grid'
    },
    'culture-design': {
      bg1: '#271426', bg2: '#431d3d', accent: '#fb7185', warm: '#fbbf24', motif: 'bauhaus'
    }
  };

  function hashString(str) {
    let h = 2166136261;
    const s = String(str || 'book');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildMotif(motif, seed, accent, warm) {
    const shiftX = (seed % 70) - 35;
    const shiftY = ((seed >> 4) % 40) - 20;

    switch (motif) {
      case 'orbit':
        return `
          <g opacity="0.9">
            <circle cx="${480 + shiftX}" cy="${180 + shiftY}" r="135" fill="none" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.35"/>
            <circle cx="${480 + shiftX}" cy="${180 + shiftY}" r="92" fill="none" stroke="${warm}" stroke-width="1.4" stroke-dasharray="6 6" stroke-opacity="0.55"/>
            <circle cx="${480 + shiftX}" cy="${180 + shiftY}" r="48" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.6"/>
            <circle cx="${480 + shiftX}" cy="${180 + shiftY}" r="10" fill="${warm}"/>
            <circle cx="${572 + shiftX}" cy="${180 + shiftY}" r="6" fill="${accent}"/>
            <circle cx="${412 + shiftX}" cy="${270 + shiftY}" r="5" fill="${warm}" fill-opacity="0.8"/>
            <path d="M 80 280 Q 260 120, ${480 + shiftX} ${180 + shiftY}" fill="none" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.45"/>
          </g>`;
      case 'constellation':
        return `
          <g stroke="${accent}" stroke-opacity="0.42" stroke-width="1.2">
            <line x1="360" y1="80" x2="${440 + shiftX}" y2="${130 + shiftY}"/>
            <line x1="${440 + shiftX}" y1="${130 + shiftY}" x2="540" y2="95"/>
            <line x1="${440 + shiftX}" y1="${130 + shiftY}" x2="490" y2="235"/>
            <line x1="490" y1="235" x2="585" y2="195"/>
            <line x1="360" y1="80" x2="395" y2="220"/>
            <line x1="395" y1="220" x2="490" y2="235"/>
            <circle cx="360" cy="80" r="4" fill="${warm}"/>
            <circle cx="${440 + shiftX}" cy="${130 + shiftY}" r="7" fill="${accent}"/>
            <circle cx="540" cy="95" r="5" fill="${accent}"/>
            <circle cx="490" cy="235" r="6" fill="${warm}"/>
            <circle cx="585" cy="195" r="4" fill="${accent}"/>
            <circle cx="395" cy="220" r="4.5" fill="${accent}" fill-opacity="0.8"/>
          </g>`;
      case 'waves':
        return `
          <g fill="none">
            <path d="M 0 ${210 + shiftY} C 160 ${130 + shiftY}, 310 ${280 + shiftY}, 640 ${160 + shiftY}" stroke="${accent}" stroke-width="2" stroke-opacity="0.55"/>
            <path d="M 0 ${245 + shiftY} C 190 ${165 + shiftY}, 360 ${305 + shiftY}, 640 ${195 + shiftY}" stroke="${warm}" stroke-width="1.6" stroke-opacity="0.5"/>
            <path d="M 0 ${175 + shiftY} C 180 ${105 + shiftY}, 340 ${240 + shiftY}, 640 ${125 + shiftY}" stroke="${accent}" stroke-width="1" stroke-opacity="0.3"/>
            <circle cx="${490 + shiftX}" cy="${165 + shiftY}" r="42" fill="${warm}" fill-opacity="0.14" stroke="${warm}" stroke-opacity="0.5"/>
          </g>`;
      case 'strata':
        return `
          <g>
            <rect x="370" y="${210 + shiftY}" width="28" height="100" rx="4" fill="${accent}" fill-opacity="0.28"/>
            <rect x="412" y="${175 + shiftY}" width="28" height="135" rx="4" fill="${accent}" fill-opacity="0.45"/>
            <rect x="454" y="${135 + shiftY}" width="28" height="175" rx="4" fill="${accent}" fill-opacity="0.65"/>
            <rect x="496" y="${95 + shiftY}" width="28" height="215" rx="4" fill="${warm}" fill-opacity="0.78"/>
            <rect x="538" y="${65 + shiftY}" width="28" height="245" rx="4" fill="${accent}" fill-opacity="0.9"/>
            <path d="M 355 245 L 426 182 L 468 142 L 510 100 L 568 62" fill="none" stroke="${warm}" stroke-width="2.2" stroke-linecap="round"/>
          </g>`;
      case 'prism':
        return `
          <g>
            <polygon points="${470 + shiftX},55 585,255 355,255" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.8"/>
            <polygon points="${470 + shiftX},100 545,235 395,235" fill="${warm}" fill-opacity="0.16" stroke="${warm}" stroke-width="1.4"/>
            <line x1="250" y1="185" x2="${470 + shiftX}" y2="155" stroke="#fff" stroke-opacity="0.35" stroke-width="1.6"/>
            <line x1="${470 + shiftX}" y1="155" x2="620" y2="120" stroke="${warm}" stroke-width="2"/>
            <line x1="${470 + shiftX}" y1="155" x2="620" y2="170" stroke="${accent}" stroke-width="2"/>
          </g>`;
      case 'arch':
        return `
          <g fill="none">
            <path d="M 375 310 L 375 165 A 105 105 0 0 1 585 165 L 585 310" stroke="${accent}" stroke-width="2" stroke-opacity="0.6"/>
            <path d="M 410 310 L 410 170 A 70 70 0 0 1 550 170 L 550 310" stroke="${warm}" stroke-width="1.6" stroke-opacity="0.65"/>
            <path d="M 445 310 L 445 175 A 35 35 0 0 1 515 175 L 515 310" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.2"/>
            <line x1="330" y1="275" x2="610" y2="275" stroke="${warm}" stroke-opacity="0.35"/>
          </g>`;
      case 'compass':
        return `
          <g transform="translate(${480 + shiftX}, ${175 + shiftY})">
            <circle r="105" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1.4"/>
            <circle r="68" fill="none" stroke="${warm}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 5"/>
            <polygon points="0,-82 14,0 0,82 -14,0" fill="${accent}" fill-opacity="0.4" stroke="${accent}" stroke-width="1.2"/>
            <polygon points="-82,0 0,-14 82,0 0,14" fill="${warm}" fill-opacity="0.35" stroke="${warm}" stroke-width="1.2"/>
            <circle r="7" fill="${warm}"/>
          </g>`;
      case 'helix':
        return `
          <g fill="none" stroke-width="2">
            <path d="M 365 55 C 455 110, 455 215, 565 280" stroke="${accent}" stroke-opacity="0.8"/>
            <path d="M 565 55 C 455 110, 455 215, 365 280" stroke="${warm}" stroke-opacity="0.75"/>
            <line x1="408" y1="90" x2="522" y2="90" stroke="#fff" stroke-opacity="0.28" stroke-width="1.4"/>
            <line x1="435" y1="130" x2="495" y2="130" stroke="#fff" stroke-opacity="0.35" stroke-width="1.4"/>
            <line x1="435" y1="205" x2="495" y2="205" stroke="#fff" stroke-opacity="0.35" stroke-width="1.4"/>
            <line x1="408" y1="245" x2="522" y2="245" stroke="#fff" stroke-opacity="0.28" stroke-width="1.4"/>
          </g>`;
      case 'grid':
        return `
          <g>
            <g stroke="${accent}" stroke-opacity="0.22" stroke-width="1">
              <line x1="360" y1="70" x2="580" y2="70"/><line x1="360" y1="125" x2="580" y2="125"/>
              <line x1="360" y1="180" x2="580" y2="180"/><line x1="360" y1="235" x2="580" y2="235"/>
              <line x1="360" y1="70" x2="360" y2="275"/><line x1="415" y1="70" x2="415" y2="275"/>
              <line x1="470" y1="70" x2="470" y2="275"/><line x1="525" y1="70" x2="525" y2="275"/>
            </g>
            <rect x="415" y="125" width="55" height="55" fill="${accent}" fill-opacity="0.35"/>
            <rect x="470" y="180" width="55" height="55" fill="${warm}" fill-opacity="0.45"/>
            <rect x="525" y="70" width="55" height="55" fill="${accent}" fill-opacity="0.22"/>
            <circle cx="470" cy="180" r="6" fill="${warm}"/>
          </g>`;
      case 'bauhaus':
      default:
        return `
          <g>
            <circle cx="${470 + shiftX}" cy="${165 + shiftY}" r="82" fill="${accent}" fill-opacity="0.28"/>
            <rect x="455" y="95" width="110" height="110" rx="12" fill="${warm}" fill-opacity="0.32" transform="rotate(14 510 150)"/>
            <circle cx="520" cy="215" r="38" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="2"/>
            <line x1="360" y1="245" x2="590" y2="105" stroke="${warm}" stroke-width="2" stroke-opacity="0.65"/>
          </g>`;
    }
  }

  function renderCoverSVG(book, options) {
    const opts = options || {};
    const theme = CATEGORY_THEMES[book.categoryId] || CATEGORY_THEMES['tech-ai'];
    const seed = hashString(book.slug || book.title);
    const motif = book.visualMotif || theme.motif;
    const gradId = 'g_' + seed;
    const shortTitle = (book.title || '').length > 22 ? book.title.slice(0, 22) + '…' : (book.title || '');
    const engSub = (book.subtitle || '').length > 48 ? book.subtitle.slice(0, 48) + '…' : (book.subtitle || '');
    const showText = opts.showText !== false;

    return `
      <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(book.title)} 표지 그래픽">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.bg1}"/>
            <stop offset="100%" stop-color="${theme.bg2}"/>
          </linearGradient>
        </defs>
        <rect width="640" height="340" fill="url(#${gradId})"/>
        <circle cx="580" cy="40" r="170" fill="${theme.accent}" fill-opacity="0.08"/>
        <circle cx="80" cy="320" r="140" fill="${theme.warm}" fill-opacity="0.06"/>
        ${buildMotif(motif, seed, theme.accent, theme.warm)}
        ${
          showText
            ? `
          <g font-family="'Pretendard Variable', Pretendard, -apple-system, sans-serif">
            <rect x="36" y="138" width="38" height="3.5" rx="2" fill="${theme.warm}"/>
            <text x="36" y="182" fill="#f8fafc" font-size="28" font-weight="800" letter-spacing="-0.5">${escapeXml(shortTitle)}</text>
            <text x="36" y="212" fill="#cbd5e1" font-size="13.5" font-weight="500" opacity="0.88">${escapeXml(engSub)}</text>
            <text x="36" y="286" fill="${theme.accent}" font-size="13" font-weight="700">${escapeXml(book.author || '')}</text>
          </g>
        `
            : ''
        }
      </svg>
    `;
  }

  window.WebBookVisuals = {
    CATEGORY_THEMES,
    renderCoverSVG
  };
})();
