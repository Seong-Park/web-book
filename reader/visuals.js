/* ==========================================================================
   Web Book Zero-Image Editorial Book Cover Generator (reader/visuals.js)
   Generates realistic 2:3 portrait bookstore covers (Stripe Press / Penguin /
   RIDI inspired) with spine highlight, clean typography, and category motif.
   Zero raster images, zero storage cost!
   ========================================================================== */

(function () {
  const CATEGORY_THEMES = {
    'tech-ai': {
      bg1: '#0F172A', bg2: '#1E3A5F', ink: '#F8FAFC', accent: '#38BDF8', warm: '#F59E0B', motif: 'orbit', label: 'AI · 테크'
    },
    'science': {
      bg1: '#0C1E2C', bg2: '#164E63', ink: '#F0F9FF', accent: '#22D3EE', warm: '#FBBF24', motif: 'constellation', label: '자연과학'
    },
    'psychology': {
      bg1: '#1C192E', bg2: '#3B2854', ink: '#FAF5FF', accent: '#F472B6', warm: '#FBBF24', motif: 'waves', label: '심리 · 인지'
    },
    'economics': {
      bg1: '#0B241E', bg2: '#14532D', ink: '#F0FDF4', accent: '#34D399', warm: '#FBBF24', motif: 'strata', label: '경제 · 금융'
    },
    'business': {
      bg1: '#1F1A17', bg2: '#442C1E', ink: '#FFFBEB', accent: '#F59E0B', warm: '#FB923C', motif: 'prism', label: '비즈니스'
    },
    'history': {
      bg1: '#281713', bg2: '#5B2A20', ink: '#FEF2F2', accent: '#F59E0B', warm: '#F87171', motif: 'arch', label: '역사 · 문명'
    },
    'philosophy': {
      bg1: '#171C26', bg2: '#2B364B', ink: '#F8FAFC', accent: '#93C5FD', warm: '#FCD34D', motif: 'compass', label: '철학 · 사회'
    },
    'health': {
      bg1: '#0E2924', bg2: '#115E59', ink: '#F0FDFA', accent: '#4ADE80', warm: '#38BDF8', motif: 'helix', label: '건강 · 의학'
    },
    'engineering': {
      bg1: '#111827', bg2: '#1F2937', ink: '#F9FAFB', accent: '#60A5FA', warm: '#34D399', motif: 'grid', label: '시스템 · 수학'
    },
    'culture-design': {
      bg1: '#2A1420', bg2: '#6B1D3A', ink: '#FFF1F2', accent: '#FB7185', warm: '#FBBF24', motif: 'bauhaus', label: '디자인 · 미디어'
    },
    'theology': {
      bg1: '#1C1427', bg2: '#432042', ink: '#FDFBF7', accent: '#F59E0B', warm: '#FDE68A', motif: 'rosewindow', label: '신학 · 종교'
    },
    'bible-ot': {
      bg1: '#1E1813', bg2: '#47301E', ink: '#FEFCE8', accent: '#EAB308', warm: '#FDE68A', motif: 'scroll', label: '구약성경'
    },
    'bible-nt': {
      bg1: '#131A2C', bg2: '#2C214A', ink: '#F8FAFC', accent: '#F59E0B', warm: '#93C5FD', motif: 'codex', label: '신약성경'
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

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function wrapLines(text, maxChars) {
    const clean = String(text || '').trim();
    if (!clean) return [];
    const words = clean.split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      const next = current ? current + ' ' + w : w;
      if (next.length > maxChars && current) {
        lines.push(current);
        current = w;
      } else {
        current = next;
      }
      if (lines.length >= 2) break;
    }
    if (current && lines.length < 3) lines.push(current);
    return lines.slice(0, 3);
  }

  function buildPortraitMotif(motif, seed, accent, warm) {
    const dx = (seed % 34) - 17;
    const dy = ((seed >> 4) % 26) - 13;

    switch (motif) {
      case 'orbit':
        return `
          <g transform="translate(${200 + dx}, ${345 + dy})">
            <circle r="112" fill="none" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.34"/>
            <circle r="76" fill="none" stroke="${warm}" stroke-width="1.3" stroke-dasharray="5 5" stroke-opacity="0.58"/>
            <circle r="40" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="8" fill="${warm}"/>
            <circle cx="76" cy="0" r="5" fill="${accent}"/>
            <circle cx="-54" cy="96" r="4" fill="${warm}"/>
          </g>`;
      case 'constellation':
        return `
          <g stroke="${accent}" stroke-opacity="0.48" stroke-width="1.2">
            <line x1="95" y1="290" x2="${185 + dx}" y2="${330 + dy}"/>
            <line x1="${185 + dx}" y1="${330 + dy}" x2="295" y2="285"/>
            <line x1="${185 + dx}" y1="${330 + dy}" x2="245" y2="420"/>
            <line x1="95" y1="290" x2="128" y2="415"/>
            <line x1="128" y1="415" x2="245" y2="420"/>
            <line x1="245" y1="420" x2="325" y2="380"/>
            <circle cx="95" cy="290" r="4.5" fill="${warm}"/>
            <circle cx="${185 + dx}" cy="${330 + dy}" r="7.5" fill="${accent}"/>
            <circle cx="295" cy="285" r="5" fill="${accent}"/>
            <circle cx="245" cy="420" r="6" fill="${warm}"/>
            <circle cx="128" cy="415" r="4" fill="${accent}"/>
            <circle cx="325" cy="380" r="4" fill="${warm}"/>
          </g>`;
      case 'waves':
        return `
          <g fill="none">
            <path d="M 32 ${340 + dy} C 120 ${265 + dy}, 240 ${415 + dy}, 385 ${315 + dy}" stroke="${accent}" stroke-width="2.2" stroke-opacity="0.65"/>
            <path d="M 32 ${378 + dy} C 135 ${305 + dy}, 260 ${445 + dy}, 385 ${352 + dy}" stroke="${warm}" stroke-width="1.7" stroke-opacity="0.58"/>
            <path d="M 32 ${305 + dy} C 125 ${240 + dy}, 235 ${375 + dy}, 385 ${282 + dy}" stroke="${accent}" stroke-width="1.1" stroke-opacity="0.34"/>
            <circle cx="${265 + dx}" cy="${342 + dy}" r="38" fill="${warm}" fill-opacity="0.14" stroke="${warm}" stroke-opacity="0.55"/>
          </g>`;
      case 'strata':
        return `
          <g>
            <rect x="82" y="388" width="34" height="92" rx="4" fill="${accent}" fill-opacity="0.28"/>
            <rect x="132" y="352" width="34" height="128" rx="4" fill="${accent}" fill-opacity="0.46"/>
            <rect x="182" y="314" width="34" height="166" rx="4" fill="${accent}" fill-opacity="0.65"/>
            <rect x="232" y="276" width="34" height="204" rx="4" fill="${warm}" fill-opacity="0.78"/>
            <rect x="282" y="242" width="34" height="238" rx="4" fill="${accent}" fill-opacity="0.92"/>
            <path d="M 80 398 L 148 350 L 198 312 L 248 274 L 308 236" fill="none" stroke="${warm}" stroke-width="2.2" stroke-linecap="round"/>
          </g>`;
      case 'prism':
        return `
          <g>
            <polygon points="${200 + dx},238 320,446 80,446" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.8"/>
            <polygon points="${200 + dx},288 282,428 118,428" fill="${warm}" fill-opacity="0.16" stroke="${warm}" stroke-width="1.4"/>
            <line x1="48" y1="364" x2="${200 + dx}" y2="338" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="1.5"/>
            <line x1="${200 + dx}" y1="338" x2="365" y2="306" stroke="${warm}" stroke-width="2"/>
            <line x1="${200 + dx}" y1="338" x2="365" y2="358" stroke="${accent}" stroke-width="2"/>
          </g>`;
      case 'arch':
        return `
          <g fill="none">
            <path d="M 96 472 L 96 348 A 104 104 0 0 1 304 348 L 304 472" stroke="${accent}" stroke-width="2" stroke-opacity="0.64"/>
            <path d="M 130 472 L 130 352 A 70 70 0 0 1 270 352 L 270 472" stroke="${warm}" stroke-width="1.6" stroke-opacity="0.68"/>
            <path d="M 164 472 L 164 358 A 36 36 0 0 1 236 358 L 236 472" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"/>
          </g>`;
      case 'compass':
        return `
          <g transform="translate(${200 + dx}, ${352 + dy})">
            <circle r="102" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="1.4"/>
            <circle r="66" fill="none" stroke="${warm}" stroke-opacity="0.48" stroke-width="1.2" stroke-dasharray="4 5"/>
            <polygon points="0,-82 14,0 0,82 -14,0" fill="${accent}" fill-opacity="0.42" stroke="${accent}" stroke-width="1.2"/>
            <polygon points="-82,0 0,-14 82,0 0,14" fill="${warm}" fill-opacity="0.36" stroke="${warm}" stroke-width="1.2"/>
            <circle r="7" fill="${warm}"/>
          </g>`;
      case 'helix':
        return `
          <g fill="none" stroke-width="2.2">
            <path d="M 105 245 C 195 305, 195 405, 295 468" stroke="${accent}" stroke-opacity="0.82"/>
            <path d="M 295 245 C 195 305, 195 405, 105 468" stroke="${warm}" stroke-opacity="0.78"/>
            <line x1="142" y1="285" x2="258" y2="285" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1.4"/>
            <line x1="168" y1="326" x2="232" y2="326" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="1.4"/>
            <line x1="168" y1="388" x2="232" y2="388" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="1.4"/>
            <line x1="142" y1="428" x2="258" y2="428" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1.4"/>
          </g>`;
      case 'grid':
        return `
          <g>
            <g stroke="${accent}" stroke-opacity="0.24" stroke-width="1">
              <line x1="88" y1="252" x2="312" y2="252"/><line x1="88" y1="308" x2="312" y2="308"/>
              <line x1="88" y1="364" x2="312" y2="364"/><line x1="88" y1="420" x2="312" y2="420"/>
              <line x1="88" y1="252" x2="88" y2="476"/><line x1="144" y1="252" x2="144" y2="476"/>
              <line x1="200" y1="252" x2="200" y2="476"/><line x1="256" y1="252" x2="256" y2="476"/>
            </g>
            <rect x="144" y="308" width="56" height="56" fill="${accent}" fill-opacity="0.36"/>
            <rect x="200" y="364" width="56" height="56" fill="${warm}" fill-opacity="0.48"/>
            <rect x="256" y="252" width="56" height="56" fill="${accent}" fill-opacity="0.24"/>
          </g>`;
      case 'pillar':
        return `
          <g fill="none">
            <rect x="105" y="246" width="190" height="14" rx="2" fill="${accent}" fill-opacity="0.30" stroke="${accent}" stroke-width="1.4"/>
            <rect x="120" y="260" width="160" height="8" rx="1.5" fill="${warm}" fill-opacity="0.35" stroke="${warm}" stroke-width="1.2"/>
            <rect x="132" y="268" width="22" height="162" rx="2" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.4"/>
            <line x1="143" y1="274" x2="143" y2="424" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1"/>
            <rect x="189" y="268" width="22" height="162" rx="2" fill="${warm}" fill-opacity="0.22" stroke="${warm}" stroke-width="1.4"/>
            <line x1="200" y1="274" x2="200" y2="424" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1"/>
            <rect x="246" y="268" width="22" height="162" rx="2" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.4"/>
            <line x1="257" y1="274" x2="257" y2="424" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1"/>
            <rect x="115" y="430" width="170" height="10" rx="1.5" fill="${warm}" fill-opacity="0.32" stroke="${warm}" stroke-width="1.2"/>
            <rect x="95" y="440" width="210" height="16" rx="2" fill="${accent}" fill-opacity="0.32" stroke="${accent}" stroke-width="1.4"/>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="46" stroke="${accent}" stroke-opacity="0.36" stroke-width="1" stroke-dasharray="3 3"/>
          </g>`;
      case 'leaf':
        return `
          <g fill="none">
            <path d="M 130 420 C 130 300, 210 240, 270 230 C 270 310, 210 400, 130 420 Z" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="1.6"/>
            <path d="M 130 420 C 180 340, 230 280, 270 230" stroke="${warm}" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M 175 348 C 195 352, 215 362, 230 376" stroke="${warm}" stroke-opacity="0.6" stroke-width="1.2"/>
            <path d="M 205 304 C 220 308, 238 316, 252 328" stroke="${warm}" stroke-opacity="0.6" stroke-width="1.2"/>
            <circle cx="${200 + dx}" cy="${330 + dy}" r="50" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="3 3"/>
          </g>`;
      case 'rosewindow':
        return `
          <g transform="translate(${200 + dx}, ${352 + dy})" fill="none">
            <circle r="108" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.6"/>
            <circle r="84" stroke="${warm}" stroke-opacity="0.58" stroke-width="1.2" stroke-dasharray="4 4"/>
            <circle r="54" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.5"/>
            <circle r="22" fill="${warm}" fill-opacity="0.22" stroke="${warm}" stroke-width="1.4"/>
            <line x1="0" y1="-108" x2="0" y2="108" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.4"/>
            <line x1="-108" y1="0" x2="108" y2="0" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.4"/>
            <line x1="-76" y1="-76" x2="76" y2="76" stroke="${warm}" stroke-opacity="0.38" stroke-width="1.1"/>
            <line x1="76" y1="-76" x2="-76" y2="76" stroke="${warm}" stroke-opacity="0.38" stroke-width="1.1"/>
            <polygon points="0,-54 14,-14 54,0 14,14 0,54 -14,14 -54,0 -14,-14" fill="${accent}" fill-opacity="0.24" stroke="${warm}" stroke-width="1.2"/>
            <circle cx="0" cy="-84" r="5" fill="${warm}"/>
            <circle cx="0" cy="84" r="5" fill="${warm}"/>
            <circle cx="-84" cy="0" r="5" fill="${warm}"/>
            <circle cx="84" cy="0" r="5" fill="${warm}"/>
            <circle r="6" fill="${warm}"/>
          </g>`;
      case 'scroll':
        return `
          <g transform="translate(${200 + dx}, ${352 + dy})" fill="none">
            <rect x="-86" y="-82" width="172" height="164" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"/>
            <rect x="-106" y="-92" width="20" height="184" rx="10" fill="${accent}" fill-opacity="0.24" stroke="${warm}" stroke-width="1.5"/>
            <rect x="86" y="-92" width="20" height="184" rx="10" fill="${accent}" fill-opacity="0.24" stroke="${warm}" stroke-width="1.5"/>
            <line x1="-58" y1="-44" x2="58" y2="-44" stroke="${warm}" stroke-opacity="0.72" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="-58" y1="-16" x2="46" y2="-16" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="-58" y1="12" x2="58" y2="12" stroke="${warm}" stroke-opacity="0.58" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="-58" y1="40" x2="36" y2="40" stroke="${accent}" stroke-opacity="0.52" stroke-width="1.6" stroke-linecap="round"/>
            <circle cx="0" cy="-64" r="4.5" fill="${warm}"/>
          </g>`;
      case 'codex':
        return `
          <g transform="translate(${200 + dx}, ${352 + dy})" fill="none">
            <path d="M -98 -68 C -56 -82, -22 -78, 0 -62 C 22 -78, 56 -82, 98 -68 L 98 76 C 56 62, 22 66, 0 82 C -22 66, -56 62, -98 76 Z" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.7"/>
            <line x1="0" y1="-62" x2="0" y2="82" stroke="${warm}" stroke-width="1.8"/>
            <circle cx="0" cy="-86" r="18" stroke="${warm}" stroke-opacity="0.68" stroke-width="1.3" stroke-dasharray="3 3"/>
            <line x1="0" y1="-108" x2="0" y2="-64" stroke="${warm}" stroke-width="1.5"/>
            <line x1="-18" y1="-86" x2="18" y2="-86" stroke="${warm}" stroke-width="1.5"/>
            <line x1="-74" y1="-26" x2="-22" y2="-26" stroke="${warm}" stroke-opacity="0.55" stroke-width="1.4"/>
            <line x1="-74" y1="2" x2="-26" y2="2" stroke="${accent}" stroke-opacity="0.5" stroke-width="1.4"/>
            <line x1="-74" y1="30" x2="-30" y2="30" stroke="${warm}" stroke-opacity="0.45" stroke-width="1.4"/>
            <line x1="22" y1="-26" x2="74" y2="-26" stroke="${warm}" stroke-opacity="0.55" stroke-width="1.4"/>
            <line x1="22" y1="2" x2="70" y2="2" stroke="${accent}" stroke-opacity="0.5" stroke-width="1.4"/>
            <line x1="22" y1="30" x2="64" y2="30" stroke="${warm}" stroke-opacity="0.45" stroke-width="1.4"/>
          </g>`;
      case 'cybernetic':
        return `
          <g>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="88" fill="none" stroke="${accent}" stroke-width="1.2" stroke-dasharray="4 6" stroke-opacity="0.4"/>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="48" fill="${accent}" fill-opacity="0.12" stroke="${warm}" stroke-width="1.4"/>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="8" fill="${warm}"/>
            <line x1="${120 + dx}" y1="${340 + dy}" x2="${280 + dx}" y2="${340 + dy}" stroke="${accent}" stroke-width="1" stroke-opacity="0.5"/>
            <line x1="${200 + dx}" y1="${260 + dy}" x2="${200 + dx}" y2="${420 + dy}" stroke="${accent}" stroke-width="1" stroke-opacity="0.5"/>
            <circle cx="${120 + dx}" cy="${340 + dy}" r="5" fill="${accent}"/>
            <circle cx="${280 + dx}" cy="${340 + dy}" r="5" fill="${accent}"/>
            <circle cx="${200 + dx}" cy="${260 + dy}" r="5" fill="${warm}"/>
            <circle cx="${200 + dx}" cy="${420 + dy}" r="5" fill="${warm}"/>
            <rect x="${186 + dx}" y="${326 + dy}" width="28" height="28" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.2" transform="rotate(45 ${200 + dx} ${340 + dy})"/>
          </g>`;
      case 'geometric':
        return `
          <g>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="82" fill="none" stroke="${accent}" stroke-width="1.4" stroke-opacity="0.45"/>
            <polygon points="${200 + dx},${255 + dy} ${272 + dx},${382 + dy} ${128 + dx},${382 + dy}" fill="${accent}" fill-opacity="0.16" stroke="${warm}" stroke-width="1.4"/>
            <rect x="${160 + dx}" y="${300 + dy}" width="80" height="80" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.2" transform="rotate(45 ${200 + dx} ${340 + dy})"/>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="7" fill="${warm}"/>
          </g>`;
      case 'system':
        return `
          <g>
            <rect x="${125 + dx}" y="${280 + dy}" width="65" height="42" rx="4" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.4"/>
            <rect x="${210 + dx}" y="${280 + dy}" width="65" height="42" rx="4" fill="${warm}" fill-opacity="0.22" stroke="${warm}" stroke-width="1.4"/>
            <rect x="${165 + dx}" y="${360 + dy}" width="70" height="44" rx="4" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="1.4"/>
            <line x1="${190 + dx}" y1="${301 + dy}" x2="${210 + dx}" y2="${301 + dy}" stroke="${warm}" stroke-width="1.6" stroke-dasharray="3 3"/>
            <path d="M ${157 + dx} ${322 + dy} L ${157 + dx} ${382 + dy} L ${165 + dx} ${382 + dy}" fill="none" stroke="${accent}" stroke-width="1.4"/>
            <path d="M ${242 + dx} ${322 + dy} L ${242 + dx} ${382 + dy} L ${235 + dx} ${382 + dy}" fill="none" stroke="${warm}" stroke-width="1.4"/>
            <circle cx="${157 + dx}" cy="${301 + dy}" r="4" fill="${accent}"/>
            <circle cx="${242 + dx}" cy="${301 + dy}" r="4" fill="${warm}"/>
            <circle cx="${200 + dx}" cy="${382 + dy}" r="4" fill="${accent}"/>
          </g>`;
      case 'editorial':
        return `
          <g transform="translate(${200 + dx}, ${352 + dy})" fill="none">
            <rect x="-92" y="-92" width="184" height="184" rx="4" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.4"/>
            <rect x="-82" y="-82" width="164" height="164" stroke="${warm}" stroke-opacity="0.35" stroke-width="1.1" stroke-dasharray="4 4"/>
            <circle r="46" fill="${accent}" fill-opacity="0.14" stroke="${warm}" stroke-width="1.4"/>
            <line x1="-104" y1="0" x2="104" y2="0" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2"/>
            <line x1="0" y1="-104" x2="0" y2="104" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2"/>
            <polygon points="0,-36 10,-10 36,0 10,10 0,36 -10,10 -36,0 -10,-10" fill="${warm}" fill-opacity="0.25" stroke="${warm}" stroke-width="1.2"/>
            <circle cx="0" cy="0" r="5" fill="${accent}"/>
            <circle cx="-62" cy="-62" r="3.5" fill="${warm}"/>
            <circle cx="62" cy="-62" r="3.5" fill="${warm}"/>
            <circle cx="-62" cy="62" r="3.5" fill="${warm}"/>
            <circle cx="62" cy="62" r="3.5" fill="${warm}"/>
          </g>`;
      case 'minimal':
        return `
          <g>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="68" fill="none" stroke="${accent}" stroke-width="1.6" stroke-opacity="0.5"/>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="26" fill="${warm}" fill-opacity="0.25" stroke="${warm}" stroke-width="1.4"/>
            <line x1="${125 + dx}" y1="${340 + dy}" x2="${275 + dx}" y2="${340 + dy}" stroke="${accent}" stroke-width="1.2" stroke-dasharray="3 4" stroke-opacity="0.5"/>
            <circle cx="${200 + dx}" cy="${340 + dy}" r="5" fill="${accent}"/>
          </g>`;
      case 'bauhaus':
      default:
        return `
          <g>
            <circle cx="${175 + dx}" cy="${345 + dy}" r="74" fill="${accent}" fill-opacity="0.30"/>
            <rect x="175" y="295" width="102" height="102" rx="10" fill="${warm}" fill-opacity="0.34" transform="rotate(14 226 346)"/>
            <circle cx="242" cy="408" r="34" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2"/>
          </g>`;
    }
  }

  function renderCoverSVG(book, options) {
    const opts = options || {};
    const theme = CATEGORY_THEMES[book.categoryId] || CATEGORY_THEMES['tech-ai'];
    const seed = hashString(book.slug || book.title);
    const motif = book.visualMotif || theme.motif;
    const styleVariant = seed % 4;
    const gradId = 'bk_' + seed + '_' + (opts.compact ? 'c' : 'f');
    const spineId = 'sp_' + seed + '_' + (opts.compact ? 'c' : 'f');
    const titleLines = wrapLines(book.title, 10);
    const subText = (book.subtitle || '').length > 32 ? book.subtitle.slice(0, 32) + '…' : (book.subtitle || '');
    const authorText = (book.author || '').replace(/\s*\([^)]*\)/g, '');
    const yearText = book.year ? String(book.year) : '';
    const numText = book.number || '001';
    const tierText = book.sourceTier === 'original' ? '원문 기반' : '오픈소스 검증';

    let coverUrl = typeof book.cover === 'string' ? book.cover : null;
    if (!coverUrl && typeof window !== 'undefined' && Array.isArray(window.LIBRARY_BOOKS)) {
      const reg = window.LIBRARY_BOOKS.find((b) => b.slug === book.slug);
      if (reg && typeof reg.cover === 'string') coverUrl = reg.cover;
    }

    if (coverUrl) {
      const inBookSubdir = typeof window !== 'undefined' && window.BOOK_DATA && window.BOOK_DATA.slug === book.slug;
      if (inBookSubdir && coverUrl.startsWith('./' + book.slug + '/')) {
        coverUrl = './' + coverUrl.slice(('./' + book.slug + '/').length);
      }
      const scrimTop = 'st_' + seed + '_' + (opts.compact ? 'c' : 'f');
      const scrimBot = 'sb_' + seed + '_' + (opts.compact ? 'c' : 'f');
      return `
        <svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(book.title)} 책 표지">
          <defs>
            <linearGradient id="${scrimTop}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#090D16" stop-opacity="0.82"/>
              <stop offset="55%" stop-color="#090D16" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#090D16" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="${scrimBot}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#090D16" stop-opacity="0"/>
              <stop offset="45%" stop-color="#090D16" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#090D16" stop-opacity="0.90"/>
            </linearGradient>
            <linearGradient id="${spineId}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.52"/>
              <stop offset="65%" stop-color="#000000" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.18"/>
            </linearGradient>
          </defs>
          <rect width="400" height="580" fill="${theme.bg1}"/>
          <image href="${esc(coverUrl)}" x="0" y="0" width="400" height="580" preserveAspectRatio="xMidYMid slice"/>
          <rect x="0" y="0" width="400" height="230" fill="url(#${scrimTop})"/>
          <rect x="0" y="370" width="400" height="210" fill="url(#${scrimBot})"/>
          <!-- Top editorial typography -->
          <text x="40" y="48" fill="${theme.warm}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12" font-weight="700" letter-spacing="1.1">${esc(theme.label)} · NO.${esc(numText)}</text>
          <g font-family="'Noto Serif KR', Georgia, serif" fill="#FFFFFF" font-weight="700" style="text-shadow:0 2px 12px rgba(0,0,0,0.45)">
            ${titleLines
              .map((line, i) => `<text x="40" y="${96 + i * 42}" font-size="${titleLines.length > 2 ? 29 : 34}" letter-spacing="-0.8">${esc(line)}</text>`)
              .join('')}
          </g>
          <text x="40" y="${108 + titleLines.length * 40}" fill="#E2E8F0" fill-opacity="0.92" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12.5">${esc(subText)}</text>
          <!-- Bottom author & edition band -->
          <line x1="40" y1="514" x2="366" y2="514" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1"/>
          <text x="40" y="544" fill="#FFFFFF" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="15" font-weight="700">${esc(authorText)}</text>
          <text x="366" y="544" text-anchor="end" fill="${theme.warm}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12" font-weight="700">${yearText ? esc(yearText) + ' · ' : ''}${tierText}</text>
          <!-- Realistic book spine -->
          <rect x="0" y="0" width="20" height="580" fill="url(#${spineId})"/>
          <line x1="20" y1="0" x2="20" y2="580" stroke="#FFFFFF" stroke-opacity="0.24" stroke-width="1"/>
        </svg>
      `;
    }

    const spineOverlay = `
      <rect x="0" y="0" width="22" height="580" fill="url(#${spineId})"/>
      <line x1="22" y1="0" x2="22" y2="580" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1"/>
      <line x1="24" y1="0" x2="24" y2="580" stroke="#000000" stroke-opacity="0.28" stroke-width="1"/>
    `;

    // Style 0: Penguin Classics 3-Band Edition
    if (styleVariant === 0) {
      return `
        <svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(book.title)} 책 표지">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${theme.bg1}"/>
              <stop offset="100%" stop-color="${theme.bg2}"/>
            </linearGradient>
            <linearGradient id="${spineId}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.45"/>
              <stop offset="65%" stop-color="#000000" stop-opacity="0.12"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.14"/>
            </linearGradient>
          </defs>
          <rect width="400" height="580" fill="url(#${gradId})"/>
          <g opacity="0.72" transform="translate(0, 72)">${buildPortraitMotif(motif, seed, theme.accent, theme.warm)}</g>
          <!-- Classic cream editorial band -->
          <rect x="22" y="130" width="378" height="236" fill="#F8F5EE"/>
          <rect x="22" y="130" width="378" height="5" fill="${theme.accent}"/>
          <rect x="22" y="361" width="378" height="5" fill="${theme.warm}"/>
          <text x="48" y="168" fill="#475569" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12" font-weight="700" letter-spacing="1.2">${esc(theme.label.toUpperCase())} · NO.${esc(numText)}</text>
          <g font-family="'Noto Serif KR', Georgia, serif" fill="#0F172A" font-weight="700">
            ${titleLines
              .map((line, i) => `<text x="48" y="${216 + i * 42}" font-size="${titleLines.length > 2 ? 28 : 33}" letter-spacing="-0.8">${esc(line)}</text>`)
              .join('')}
          </g>
          <text x="48" y="${228 + titleLines.length * 40}" fill="#64748B" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12.5">${esc(subText)}</text>
          <!-- Top & bottom metadata -->
          <text x="48" y="64" fill="${theme.ink}" fill-opacity="0.88" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="14" font-weight="600">${esc(authorText)}</text>
          <text x="366" y="64" text-anchor="end" fill="${theme.warm}" font-family="ui-monospace, monospace" font-size="13" font-weight="700">${esc(yearText)}</text>
          <text x="48" y="538" fill="${theme.ink}" fill-opacity="0.72" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="11.5" font-weight="600">BOOKFEED CLASSICS</text>
          <text x="366" y="538" text-anchor="end" fill="${theme.accent}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="11.5" font-weight="700">${tierText}</text>
          ${spineOverlay}
        </svg>
      `;
    }

    // Style 1: Swiss International Grid Poster
    if (styleVariant === 1) {
      return `
        <svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(book.title)} 책 표지">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${theme.bg2}"/>
              <stop offset="100%" stop-color="${theme.bg1}"/>
            </linearGradient>
            <linearGradient id="${spineId}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.42"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.1"/>
            </linearGradient>
          </defs>
          <rect width="400" height="580" fill="url(#${gradId})"/>
          <!-- Giant Swiss edition number watermark -->
          <text x="382" y="210" text-anchor="end" fill="#FFFFFF" fill-opacity="0.07" font-family="ui-monospace, monospace" font-size="148" font-weight="800">${esc(numText)}</text>
          <!-- Swiss grid lines -->
          <line x1="46" y1="0" x2="46" y2="580" stroke="#FFFFFF" stroke-opacity="0.1" stroke-width="1"/>
          <line x1="22" y1="92" x2="400" y2="92" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1"/>
          <line x1="22" y1="498" x2="400" y2="498" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1"/>
          <rect x="46" y="34" width="10" height="36" fill="${theme.accent}"/>
          <text x="68" y="52" fill="${theme.accent}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="13" font-weight="700">${esc(theme.label)}</text>
          <text x="68" y="70" fill="#FFFFFF" fill-opacity="0.65" font-family="ui-monospace, monospace" font-size="11.5">EDITION ${esc(numText)} ${yearText ? '· ' + esc(yearText) : ''}</text>
          <g font-family="'Noto Serif KR', Georgia, serif" fill="${theme.ink}" font-weight="700">
            ${titleLines
              .map((line, i) => `<text x="58" y="${156 + i * 46}" font-size="${titleLines.length > 2 ? 30 : 36}" letter-spacing="-1">${esc(line)}</text>`)
              .join('')}
          </g>
          <text x="58" y="${168 + titleLines.length * 44}" fill="#CBD5E1" fill-opacity="0.86" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="13">${esc(subText)}</text>
          <g transform="translate(12, 34)">${buildPortraitMotif(motif, seed, theme.accent, theme.warm)}</g>
          <text x="58" y="538" fill="${theme.ink}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="15" font-weight="700">${esc(authorText)}</text>
          <text x="366" y="538" text-anchor="end" fill="${theme.warm}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12" font-weight="700">${tierText}</text>
          ${spineOverlay}
        </svg>
      `;
    }

    // Style 2: Classic Hardcover Framed Edition
    if (styleVariant === 2) {
      return `
        <svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(book.title)} 책 표지">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${theme.bg1}"/>
              <stop offset="100%" stop-color="${theme.bg2}"/>
            </linearGradient>
            <linearGradient id="${spineId}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.12"/>
            </linearGradient>
          </defs>
          <rect width="400" height="580" fill="url(#${gradId})"/>
          <!-- Double gold/accent hardcover frame -->
          <rect x="40" y="28" width="334" height="524" fill="none" stroke="${theme.warm}" stroke-opacity="0.52" stroke-width="1.5"/>
          <rect x="48" y="36" width="318" height="508" fill="none" stroke="${theme.accent}" stroke-opacity="0.28" stroke-width="1"/>
          <text x="207" y="72" text-anchor="middle" fill="${theme.warm}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12" font-weight="700" letter-spacing="1.6">${esc(theme.label)} · NO.${esc(numText)}</text>
          <line x1="157" y1="88" x2="257" y2="88" stroke="${theme.warm}" stroke-opacity="0.45" stroke-width="1"/>
          <g font-family="'Noto Serif KR', Georgia, serif" fill="${theme.ink}" font-weight="700" text-anchor="middle">
            ${titleLines
              .map((line, i) => `<text x="207" y="${142 + i * 44}" font-size="${titleLines.length > 2 ? 28 : 33}" letter-spacing="-0.6">${esc(line)}</text>`)
              .join('')}
          </g>
          <text x="207" y="${156 + titleLines.length * 40}" text-anchor="middle" fill="#CBD5E1" fill-opacity="0.8" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12.5">${esc(subText)}</text>
          <g transform="translate(6, 26)">${buildPortraitMotif(motif, seed, theme.accent, theme.warm)}</g>
          <line x1="120" y1="484" x2="294" y2="484" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1"/>
          <text x="207" y="512" text-anchor="middle" fill="${theme.ink}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="15" font-weight="600">${esc(authorText)}</text>
          <text x="207" y="532" text-anchor="middle" fill="${theme.accent}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="11" font-weight="700">${yearText ? esc(yearText) + ' · ' : ''}${tierText}</text>
          ${spineOverlay}
        </svg>
      `;
    }

    // Style 3: Modern Split Paperback (Art Top + Warm Paper Bottom)
    return `
      <svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(book.title)} 책 표지">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.bg1}"/>
            <stop offset="100%" stop-color="${theme.bg2}"/>
          </linearGradient>
          <linearGradient id="${spineId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.42"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.1"/>
          </linearGradient>
        </defs>
        <rect width="400" height="310" fill="url(#${gradId})"/>
        <g transform="translate(0, -172)">${buildPortraitMotif(motif, seed, theme.accent, theme.warm)}</g>
        <rect x="22" y="310" width="378" height="270" fill="#FAF7F0"/>
        <rect x="22" y="310" width="378" height="4" fill="${theme.accent}"/>
        <text x="48" y="46" fill="${theme.accent}" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12.5" font-weight="700">${esc(theme.label)}</text>
        <text x="366" y="46" text-anchor="end" fill="#FFFFFF" fill-opacity="0.72" font-family="ui-monospace, monospace" font-size="12">No.${esc(numText)}</text>
        <g font-family="'Noto Serif KR', Georgia, serif" fill="#0F172A" font-weight="700">
          ${titleLines
            .map((line, i) => `<text x="48" y="${366 + i * 40}" font-size="${titleLines.length > 2 ? 27 : 31}" letter-spacing="-0.8">${esc(line)}</text>`)
            .join('')}
        </g>
        <text x="48" y="${378 + titleLines.length * 38}" fill="#64748B" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="12.5">${esc(subText)}</text>
        <line x1="48" y1="518" x2="366" y2="518" stroke="#CBD5E1" stroke-width="1"/>
        <text x="48" y="546" fill="#1E293B" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="14.5" font-weight="700">${esc(authorText)}</text>
        <text x="366" y="546" text-anchor="end" fill="#0F766E" font-family="'Pretendard Variable', Pretendard, sans-serif" font-size="11.5" font-weight="700">${tierText}</text>
        ${spineOverlay}
      </svg>
    `;
  }

  window.WebBookVisuals = {
    CATEGORY_THEMES,
    renderCoverSVG
  };
})();
