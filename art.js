/* وێنە و ئایکۆنەکان. هەموویان لێرەدا کێشراون، هیچ فایلێکی وێنە پێویست نییە. */
window.ICON = (() => {
  const s = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  return {
    projects: s('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/>'),
    contact: s('<path d="M21 12a8 8 0 0 1-8 8H4l1.7-3.4A8 8 0 1 1 21 12z"/><path d="M9 12h.01M13 12h.01M17 12h.01"/>'),
    settings: s('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>'),
    search: s('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    back: s('<path d="M15 5l-7 7 7 7"/>'),
    plus: s('<path d="M12 5v14M5 12h14"/>'),
    edit: s('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
    trash: s('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
    tick: s('<path d="M5 13l5 5L20 7"/>'),
    phone: s('<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>'),
    mail: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>'),
    chat: s('<path d="M4 5h16v11H10l-5 4v-4H4z"/>'),
    save: s('<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>'),
    send: s('<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>'),
    open: s('<path d="M12 16V5M7 9l5-5 5 5M4 20h16"/>')
  };
})();

window.LOGO = `<svg viewBox="0 0 160 160" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(20 20)"><path d="M78 26H45A17 17 0 0 0 45 60H75A17 17 0 0 1 75 94H28" stroke="var(--logo-s,#fff)" stroke-width="18"/><circle cx="106" cy="26" r="9.5" fill="var(--logo-dot,#FFC53D)"/></g></svg>`;

window.ART = (() => {
  const w = d => `<svg class="art" viewBox="0 0 200 200" aria-hidden="true">${d}</svg>`;
  const rows = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  return {
    /* کاشێر و پسووڵە */
    market: w(`
      <path d="M66 14h72v84H66z" fill="#fff"/><path d="M112 14h26v84h-26z" fill="#F3EBD3"/>
      <g fill="#0F3D3A"><path d="M76 28h36v6H76zM76 42h24v5H76zM76 55h30v5H76zM118 42h12v5h-12zM118 55h12v5h-12zM76 72h54v8H76z"/></g>
      <path d="M44 92h118l16 62H28z" fill="#0F3D3A"/><path d="M128 92h34l16 62h-38z" fill="#0A2C2A"/>
      <path d="M58 90h88v10H58z" fill="#06201E"/>
      ${rows(3, r => rows(4, c => `<rect x="${52 - r * 3 + c * 18}" y="${108 + r * 14}" width="13" height="9" rx="2" fill="${r == 2 && c == 3 ? '#F0825F' : '#DCE8E3'}"/>`))}
      <rect x="136" y="110" width="26" height="22" rx="3" fill="#9AD8BE"/>
      <rect x="18" y="154" width="170" height="36" rx="5" fill="#17524D"/><path d="M140 154h43a5 5 0 0 1 5 5v26a5 5 0 0 1-5 5h-43z" fill="#0F3D3A"/>
      <rect x="84" y="167" width="38" height="8" rx="4" fill="#FFC53D"/>`),
    /* تۆماری نمرە و ئامادەبوون */
    school: w(`
      <rect x="40" y="26" width="136" height="164" rx="8" fill="#092B29"/>
      <rect x="28" y="18" width="136" height="164" rx="8" fill="#fff"/><path d="M28 48V26a8 8 0 0 1 8-8h120a8 8 0 0 1 8 8v22z" fill="#9AD8BE"/>
      <path d="M42 30h58v7H42z" fill="#0F3D3A"/>
      ${rows(4, i => `<circle cx="50" cy="${68 + i * 30}" r="9" fill="${['#F0825F', '#C9BDF5', '#FFC53D', '#9AD8BE'][i]}"/><rect x="68" y="${64 + i * 30}" width="${[44, 34, 50, 38][i]}" height="8" rx="4" fill="#C6D8D2"/>${i == 2 ? `<path d="M136 ${62 + i * 30}l12 12M148 ${62 + i * 30}l-12 12" stroke="#D9502E" stroke-width="5" stroke-linecap="round"/>` : `<path d="M134 ${69 + i * 30}l6 6 12-13" fill="none" stroke="#0F3D3A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}`)}
      <g transform="rotate(38 168 150)"><path d="M160 96h16v66h-16z" fill="#FFC53D"/><path d="M168 96h8v66h-8z" fill="#E0A41E"/><path d="M160 162h16l-8 18z" fill="#F7E3BC"/><path d="M165 173h6l-3 7z" fill="#092B29"/><path d="M160 88h16v10h-16z" fill="#F0825F"/></g>`),
    /* خانوو و باڵەخانە */
    estate: w(`
      <circle cx="154" cy="42" r="20" fill="#FFE0A3"/>
      <path d="M74 34h58v156H74z" fill="#fff"/><path d="M112 34h20v156h-20z" fill="#F6D9CE"/>
      ${rows(6, r => rows(2, c => `<rect x="${82 + c * 14}" y="${46 + r * 20}" width="9" height="12" fill="${(r + c) % 3 ? '#4A1B10' : '#FFC53D'}"/>`))}
      <path d="M118 46h8v10h-8zM118 66h8v10h-8zM118 86h8v10h-8z" fill="#4A1B10"/>
      <path d="M126 96h52v94h-52z" fill="#0F3D3A"/><path d="M162 96h16v94h-16z" fill="#0A2C2A"/>
      ${rows(4, r => rows(2, c => `<rect x="${134 + c * 14}" y="${108 + r * 19}" width="9" height="11" fill="${(r + c) % 2 ? '#FFC53D' : '#9AD8BE'}"/>`))}
      <path d="M14 134l42-34 42 34v56H14z" fill="#FFF3E2"/><path d="M70 111.3l28 22.700v56H70z" fill="#F3D9BE"/>
      <path d="M8 138l48-40 48 40" fill="none" stroke="#4A1B10" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 152h22v38H46z" fill="#D9502E"/><circle cx="62" cy="172" r="2.5" fill="#FFF3E2"/><path d="M24 148h14v14H24zM76 148h14v14H76z" fill="#4A1B10"/>
      <path d="M0 188h200v12H0z" fill="#4A1B10"/>`),
    /* نووسینی تێکەڵ کە دەبێتە دەقێکی ڕێک */
    idea: w(`
      <path d="M20 22h96a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10H56L34 104V86H20A10 10 0 0 1 10 76V32a10 10 0 0 1 10-10z" fill="#fff"/>
      <path d="M26 58c8-26 16-22 14-4s12 14 14-4 14-12 10 6 14 12 16-6 14-8 10 6 8 8 18-4" fill="none" stroke="#5B47A8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M86 106h92a8 8 0 0 1 8 8v64a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8v-64a8 8 0 0 1 8-8z" fill="#231A4D"/>
      <g fill="#C9BDF5"><rect x="92" y="122" width="52" height="7" rx="3.5"/><rect x="92" y="138" width="78" height="7" rx="3.5"/><rect x="92" y="154" width="70" height="7" rx="3.5"/></g><rect x="92" y="169" width="34" height="8" rx="4" fill="#FFC53D"/>
      <path d="M160 26a26 26 0 0 1 13 48.5V84h-26v-9.5A26 26 0 0 1 160 26z" fill="#FFC53D"/><path d="M160 26a26 26 0 0 1 13 48.5V84h-10V60z" fill="#F0AE1F"/>
      <path d="M149 88h22v5h-22zM152 96h16v5h-16z" fill="#231A4D"/><path d="M152 56l8 7 8-7M160 63v20" fill="none" stroke="#231A4D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`),
    /* جزدان، پارە و دراو */
    wallet: w(`
      <g transform="rotate(-9 90 60)"><rect x="42" y="34" width="112" height="66" rx="5" fill="#0F6B4F"/><circle cx="98" cy="66" r="17" fill="#9AD8BE"/><path d="M52 44h14v7H52zM130 44h14v7h-14z" fill="#9AD8BE"/></g>
      <g transform="rotate(5 90 70)"><rect x="40" y="50" width="116" height="66" rx="5" fill="#F0825F"/><circle cx="98" cy="78" r="15" fill="#FFD9C9"/><path d="M50 60h14v7H50zM132 60h14v7h-14z" fill="#FFD9C9"/></g>
      <rect x="22" y="86" width="152" height="102" rx="12" fill="#0B3A2C"/><path d="M22 150h152v26a12 12 0 0 1-12 12H34a12 12 0 0 1-12-12z" fill="#072A20"/>
      <path d="M32 98h132" stroke="#5FB294" stroke-width="3" stroke-dasharray="7 6"/>
      <path d="M130 120h56v36h-56a18 18 0 0 1 0-36z" fill="#17624B"/><circle cx="134" cy="138" r="8" fill="#FFC53D"/>
      <ellipse cx="44" cy="186" rx="28" ry="9" fill="#C98A10"/><ellipse cx="44" cy="180" rx="28" ry="9" fill="#FFC53D"/><ellipse cx="44" cy="172" rx="28" ry="9" fill="#C98A10"/><ellipse cx="44" cy="166" rx="28" ry="9" fill="#FFD774"/>`),
    /* بۆ پڕۆژەی نوێ: پەنجەرەیەک بە پیتی یەکەمی ناوەکەیەوە */
    none: letter => w(`
      <rect x="44" y="44" width="136" height="140" rx="12" fill="var(--ink)" opacity=".22"/>
      <rect x="28" y="28" width="136" height="140" rx="12" fill="var(--ink)"/><path d="M28 54h136" stroke="var(--panel)" stroke-width="4"/>
      <g fill="var(--panel)"><circle cx="43" cy="41" r="4"/><circle cx="57" cy="41" r="4"/><circle cx="71" cy="41" r="4"/></g>
      <text x="96" y="116" text-anchor="middle" dominant-baseline="central" font-size="70" font-weight="700" fill="var(--panel)" direction="ltr">${letter}</text>`)
  };
})();
