/* Sorvix projects: بەشی هاوبەش (هەردوو وەشانی کڕیار و خاوەن) */
window.App = (() => {
  const KEY = 'sorvix-projects';
  const COLORS = ['yellow', 'teal', 'coral', 'lilac', 'mint', 'sky'];
  const $ = s => document.querySelector(s);
  const native = window.SorvixNative || null;       // تەنها لە ئەپی Android هەیە
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = { owner: null, dirty: null, COLORS, $, esc };
  const st = { lang: 'ku', theme: 'system', data: null, q: '', msg: { name: '', project: '', text: '' } };
  app.st = st;

  /* ---------- نووسین ---------- */
  const t = app.t = (k, vars) => {
    let s = TEXT[st.lang][k] ?? k;
    for (const v in vars || {}) s = s.replace('{' + v + '}', () => vars[v]);
    return s;
  };
  const num = n => st.lang === 'ku' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
  // ئەگەر زمانێک بەتاڵ بوو، زمانەکەی تر پیشان بدە
  const get = app.get = (p, f) => {
    const a = p[st.lang][f], b = p[st.lang === 'ku' ? 'en' : 'ku'][f];
    return (Array.isArray(a) ? a.length : a) ? a : b;
  };
  // ئاراستەی نووسین بەپێی ئەو زمانەی کە دەقەکە لێوەی هاتووە
  const dir = (p, f) => { const a = p[st.lang][f], own = Array.isArray(a) ? a.length : a; return `class="u" dir="${(st.lang === 'ku') === !!own ? 'rtl' : 'ltr'}"`; };
  // پیتە لێکچووەکان یەک دەخات، بۆ ئەوەی گەڕان وردتر بێت
  const fold = s => String(s).toLowerCase().normalize('NFKC')
    .replace(/[\u064B-\u0652\u0640\u200B-\u200F]/g, '')
    .replace(/[يىێ]/g, 'ی').replace(/ك/g, 'ک').replace(/[ةەھ]/g, 'ه').replace(/ڵ/g, 'ل').replace(/ڕ/g, 'ر').replace(/[ۆؤ]/g, 'و').replace(/[أإآ]/g, 'ا')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/\s+/g, ' ').trim();

  /* ---------- هەڵگرتن ---------- */
  const key = () => KEY + (app.owner ? '-owner' : '');
  // هەر داتایەک لە فایلەوە بێت، پێش بەکارهێنان پاک دەکرێتەوە
  const str = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';
  const clean = d => {
    if (!d || typeof d !== 'object' || !Array.isArray(d.projects)) return null;
    const side = x => ({
      name: str(x?.name, 80), what: str(x?.what, 600), purpose: str(x?.purpose, 1200),
      features: (Array.isArray(x?.features) ? x.features : []).map(f => str(f, 300)).filter(Boolean).slice(0, 100)
    });
    const seen = new Set(), projects = [];
    for (const p of d.projects.slice(0, 500)) {
      const x = { ku: side(p?.ku), en: side(p?.en) };
      if (!x.ku.name && !x.en.name) continue;
      if (p.draft === true && !app.owner) continue;     // پڕۆژەی تەواونەکراو هەرگیز لای کڕیار دەرناکەوێت
      let id = typeof p.id === 'string' && /^[a-z0-9]{1,30}$/.test(p.id) && !seen.has(p.id) ? p.id : newId(seen);
      seen.add(id);
      projects.push({ id, color: COLORS.includes(p.color) ? p.color : 'sky', art: ['market', 'school', 'estate', 'idea', 'wallet'].includes(p.art) ? p.art : 'none', ...(p.draft === true && { draft: true }), ...x });
    }
    const c = d.contact || {};
    return {
      updated: Number.isFinite(d.updated) ? d.updated : 0, base: Number.isFinite(d.base) ? d.base : 0,
      contact: { phone: phoneOk(c.phone) ? str(c.phone, 30) : '', whatsapp: phoneOk(c.whatsapp) ? str(c.whatsapp, 30) : '', email: mailOk(c.email) ? str(c.email, 120) : '' },
      projects
    };
  };
  const newId = app.newId = taken => { let id; do id = 'p' + Math.random().toString(36).slice(2, 9); while (taken.has(id)); return id; };
  const load = () => {
    const mine = clean(SORVIX_DATA);
    let s = {};
    try { s = JSON.parse(localStorage.getItem(key())) || {}; } catch { }
    if (TEXT[s.lang]) st.lang = s.lang;
    if (['light', 'dark', 'system'].includes(s.theme)) st.theme = s.theme;
    const kept = clean(s.data);
    // خاوەن: گۆڕانکارییەکانی خۆی هەمیشە دەمێنن. کڕیار: ئەگەر ئەپەکە نوێ کرابێتەوە، زانیارییە نوێیەکە بەکاردێت.
    st.data = kept && (app.owner || kept.base === mine.updated || kept.updated > mine.updated) ? kept : mine;
    st.changed = st.data === kept;
    st.feed = Number.isFinite(s.feed) ? s.feed : 0;
  };
  const keep = app.keep = changed => {
    if (changed) { st.changed = true; st.data.updated = Date.now(); }
    try { localStorage.setItem(key(), JSON.stringify({ lang: st.lang, theme: st.theme, data: st.changed ? st.data : null, feed: st.feed })); return true; }
    catch { toast(t('noStore')); return false; }
  };

  /* ---------- ژمارە و ئیمەیڵ ---------- */
  const digits = v => String(v ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  const phoneOk = app.phoneOk = v => { const s = digits(v).trim(); return /^\+?[\d\s()\-]+$/.test(s) && /^\d{7,15}$/.test(s.replace(/\D/g, '')); };
  const mailOk = app.mailOk = v => /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/.test(String(v ?? '').trim());
  app.latin = digits;
  const dial = v => digits(v).trim().replace(/(?!^\+)\D/g, '');
  const intl = v => { let s = dial(v); if (s[0] === '+') return s.slice(1); if (s.startsWith('00')) return s.slice(2); return s[0] === '0' ? '964' + s.slice(1) : s; };

  /* ---------- ڕووکار و زمان ---------- */
  const paint = () => {
    const root = document.documentElement;
    const phone = native ? native.isDark() : root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = st.theme === 'system' ? phone : st.theme === 'dark';
    document.body.classList.toggle('dark', dark);
    root.lang = st.lang === 'ku' ? 'ckb' : 'en';
    root.dir = st.lang === 'ku' ? 'rtl' : 'ltr';
    if (native) native.setBars('#0F3D3A', dark ? '#081F1E' : '#FFFFFF', !dark);
  };
  app.paint = paint;

  /* ---------- ئاگادارکردنەوە و پرسیار ---------- */
  let timer;
  const toast = app.toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => e.classList.remove('on'), 2800); };
  const ask = app.ask = ({ title, body, yes, no, bad }) => new Promise(done => {
    const d = $('#ask');
    d.innerHTML = `<h2 id="ask-h">${esc(title)}</h2><p>${esc(body)}</p><div class="btns"><button class="btn go ${bad ? 'bad' : ''}" id="ask-yes">${esc(yes)}</button><button class="btn" id="ask-no" autofocus>${esc(no || t('cancel'))}</button></div>`;
    d.setAttribute('aria-labelledby', 'ask-h');
    d.returnValue = '';
    $('#ask-yes').onclick = () => d.close('yes');
    $('#ask-no').onclick = () => d.close('');
    d.onclick = e => { if (e.target === d) d.close(''); };
    d.onclose = () => done(d.returnValue === 'yes');
    d.showModal();
  });

  /* ---------- ڕۆیشتن لە شاشەیەک بۆ شاشەیەک ---------- */
  const stack = [];
  let quiet = false, replacing = false;
  const now = () => location.hash.slice(1) || 'projects';
  const go = app.go = (h, replace) => {
    if (h === now()) return draw(true);
    if (replace) { replacing = true; location.replace('#' + h); } else location.hash = h;
  };
  app.back = () => {                                   // دوگمەی گەڕانەوەی Android یش ئەمە بەکاردەهێنێت
    if ($('#ask').open) { $('#ask').close(''); return true; }
    if (stack.length > 1) { history.back(); return true; }
    if (now() !== 'projects') { go('projects', true); return true; }
    return false;
  };
  addEventListener('hashchange', async () => {
    if (quiet) { quiet = false; return; }
    const h = now(), cur = stack[stack.length - 1];
    if (app.dirty && app.dirty() && h !== cur) {        // گۆڕانکاریی هەڵنەگیراو هەیە
      const wasBack = h === stack[stack.length - 2];
      replacing = false; quiet = true;
      if (wasBack) history.forward(); else history.back();
      if (!await ask({ title: t('leaveQ'), body: t('leaveBody'), yes: t('leaveYes'), no: t('stay'), bad: true })) return;
      app.dirty = null;
      if (wasBack) history.back(); else location.hash = h;
      return;
    }
    if (replacing) { stack[Math.max(0, stack.length - 1)] = h; replacing = false; }
    else if (stack.length > 1 && h === stack[stack.length - 2]) stack.pop();
    else if (h !== cur) stack.push(h);
    draw(true);
  });

  /* ---------- شاشەکان ---------- */
  const art = p => p.art === 'none' ? ART.none(esc([...get(p, 'name')][0].toUpperCase())) : ART[p.art];
  const top = (title, back, extra = '') => `<div class="top">${back ? `<button class="icon-btn back" id="go-back" aria-label="${t('back')}">${ICON.back}</button>` : `<span class="logo">${LOGO}</span>`}<h1 class="n">${esc(title)}</h1>${extra}</div>`;
  const blank = (h, p, btn = '') => `<div class="blank"><h2>${h}</h2><p>${p}</p>${btn}</div>`;

  const list = () => {
    const q = fold(st.q), all = st.data.projects;
    const words = q.split(' ').filter(Boolean);
    const hit = all.filter(p => {
      const s = fold(['ku', 'en'].map(l => [p[l].name, p[l].what, p[l].purpose, ...p[l].features].join(' ')).join(' '));
      return words.every(w => s.includes(w));
    });
    $('#list').innerHTML = !all.length ? blank(t('noneTitle'), t(app.owner ? 'noneOwner' : 'noneClient'), app.owner ? `<a class="btn go" href="#new">${ICON.plus}${t('add')}</a>` : '')
      : !hit.length ? blank(`${t('noMatch')} «${esc(st.q.trim())}»`, t('noMatchHint'), `<button class="btn" id="clear2">${t('clear')}</button>`)
        : `<div class="shelf">${hit.map(p => `<a class="poster ${p.color}" href="#p-${p.id}"><div class="say"><h2 class="n">${esc(get(p, 'name'))}</h2><p ${dir(p, 'what')}>${esc(get(p, 'what'))}</p>${app.owner && (p.draft || !get(p, 'features').length) ? `<span class="todo">${t(p.draft ? 'draftTag' : 'missingFeatures')}</span>` : ''}</div>${art(p)}</a>`).join('')}</div>`;
    const x = $('#clear'); if (x) x.hidden = !st.q;
  };

  const screens = {
    projects: () => {
      const any = st.data.projects.length;
      return {
        tab: 'projects',
        bar: top(t('projects'), false, app.owner ? `<span class="tag">${t('ownerEdition')}</span><a class="icon-btn add" href="#new" aria-label="${t('add')}">${ICON.plus}</a>` : '')
          + (any ? `<div class="find">${ICON.search}<input id="q" type="search" enterkeyhint="search" autocomplete="off" value="${esc(st.q)}" placeholder="${t('search')}" aria-label="${t('search')}"><button class="icon-btn" id="clear" aria-label="${t('clear')}">${ICON.plus}</button></div>` : ''),
        html: (app.owner ? app.owner.sendBar() : '') + '<div id="list"></div>',
        ready: () => {
          list();
          if (app.owner) app.owner.bindSend();
          const q = $('#q'), wipe = () => { st.q = ''; q.value = ''; list(); q.focus(); };
          if (q) { q.oninput = () => { st.q = q.value; list(); }; q.onkeydown = e => { if (e.key === 'Enter') q.blur(); }; $('#clear').onclick = wipe; }
          $('#list').onclick = e => { if (e.target.id === 'clear2') wipe(); };
        }
      };
    },

    project: p => {
      if (!p) return { tab: 'projects', bar: top(t('projects'), true), html: blank(t('gone'), '', `<a class="btn go" href="#projects">${t('toList')}</a>`) };
      const f = get(p, 'features'), use = get(p, 'purpose');
      const todo = `<p class="empty-note">${t('missing')}. <a href="#edit-${p.id}">${t('write')}</a></p>`;
      return {
        tab: 'projects', bar: top(get(p, 'name'), true),
        html: `<article>${p.draft && app.owner ? `<p class="flag">${t('draftTag')}</p>` : ''}<div class="lead poster ${p.color}"><div class="say"><h2 class="n">${esc(get(p, 'name'))}</h2></div>${art(p)}</div>
          <section class="part"><h3>${t('what')}</h3><p ${dir(p, 'what')}>${esc(get(p, 'what'))}</p></section>
          ${use || app.owner ? `<section class="part"><h3>${t('purpose')}</h3>${use ? `<p ${dir(p, 'purpose')}>${esc(use)}</p>` : todo}</section>` : ''}
          ${f.length || app.owner ? `<section class="part"><h3>${t('features')}</h3>${f.length ? `<ul class="feats">${f.map(x => `<li>${ICON.tick}<span ${dir(p, 'features')}>${esc(x)}</span></li>`).join('')}</ul>` : todo}</section>` : ''}
          <div class="btns two"><button class="btn go" id="about-this">${ICON.contact}${t('askAbout')}</button>${app.owner ? app.owner.actions(p) : ''}</div></article>`,
        ready: () => {
          $('#about-this').onclick = () => { st.msg.project = p.id; go('contact'); };
          if (app.owner) app.owner.bindActions(p);
        }
      };
    },

    contact: () => {
      const c = st.data.contact, m = st.msg;
      if (!c.phone && !c.whatsapp && !c.email) return { tab: 'contact', bar: top(t('contact')), html: blank(t('noContact'), t(app.owner ? 'noContactOwner' : 'noContactClient'), app.owner ? `<a class="btn go" href="#my-contact">${t('ownerContact')}</a>` : '') };
      if (!st.data.projects.some(p => p.id === m.project)) m.project = '';
      const send = [c.whatsapp && ['whatsapp', 'contact', 'byWhatsapp'], c.phone && ['sms', 'chat', 'bySms'], c.email && ['mail', 'mail', 'byEmail']].filter(Boolean);
      const line = (href, icon, label, v) => `<li><a href="${esc(href)}" data-out="1" target="_blank" rel="noopener">${ICON[icon]}<span><b>${t(label)}</b><span class="ltr">${esc(v)}</span></span></a></li>`;
      return {
        tab: 'contact', bar: top(t('contact')),
        html: `<form class="form" id="msg-form" novalidate><p class="intro">${t('contactLead')}</p>
          <div class="field"><label for="msg-name">${t('name')} <small>(${t('optional')})</small></label><input id="msg-name" maxlength="80" autocomplete="name" value="${esc(m.name)}"></div>
          <div class="field"><label for="msg-project">${t('about')}</label><select id="msg-project"><option value="">${t('general')}</option>${st.data.projects.map(p => `<option value="${p.id}" ${p.id === m.project ? 'selected' : ''}>${esc(get(p, 'name'))}</option>`).join('')}</select></div>
          <div class="field" id="f-text"><label for="msg-text">${t('message')}</label><textarea id="msg-text" maxlength="1500" placeholder="${t('messagePh')}" aria-describedby="e-text">${esc(m.text)}</textarea><div class="err" id="e-text" role="alert"></div></div>
          <div class="btns" style="margin-top:0">${send.map(([k, i, l], n) => `<a class="btn ${n ? '' : 'go'}" data-send="${k}" href="#contact" target="_blank" rel="noopener">${ICON[i]}${t(l)}</a>`).join('')}</div>
          <section class="set"><h2>${t('direct')}</h2><ul class="lines">
            ${c.phone ? line('tel:' + dial(c.phone), 'phone', 'call', c.phone) : ''}${c.whatsapp ? line('https://wa.me/' + intl(c.whatsapp), 'contact', 'whatsapp', c.whatsapp) : ''}${c.email ? line('mailto:' + c.email, 'mail', 'email', c.email) : ''}</ul>
          <p class="hint">${t('offlineNote')}</p></section></form>`,
        ready: () => {
          const sync = () => {
            m.name = $('#msg-name').value; m.project = $('#msg-project').value; m.text = $('#msg-text').value;
            const p = st.data.projects.find(x => x.id === m.project);
            const text = [m.name.trim() && `${t('msgName')}: ${m.name.trim()}`, p && `${t('msgProject')}: ${get(p, 'name')}`, (m.name.trim() || p) && ' ', m.text.trim()].filter(Boolean).join('\n').replace('\n \n', '\n\n');
            const e = encodeURIComponent(text);
            const url = { whatsapp: `https://wa.me/${intl(c.whatsapp)}?text=${e}`, sms: `sms:${dial(c.phone)}?&body=${e}`, mail: `mailto:${c.email}?subject=${encodeURIComponent(t('msgSubject') + (p ? ': ' + get(p, 'name') : ''))}&body=${e}` };
            document.querySelectorAll('[data-send]').forEach(a => a.href = url[a.dataset.send]);
            if (m.text.trim()) wrong('text', '');
          };
          $('#msg-form').oninput = sync; $('#msg-form').onsubmit = e => e.preventDefault(); sync();
          $('#msg-form').onclick = e => {
            const a = e.target.closest('a[data-send],a[data-out]'); if (!a) return;
            if (a.dataset.send && !m.text.trim()) { e.preventDefault(); wrong('text', t('needMessage')); $('#msg-text').focus(); return; }
            if (native) { e.preventDefault(); if (!native.open(a.href)) return toast(t('noApp')); }
            if (a.dataset.send) toast(t('opened'));
          };
        }
      };
    },

    options: () => {
      const pick = (id, val, opts) => `<div class="pick" id="${id}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === val}">${l}</button>`).join('')}</div>`;
      return {
        tab: 'options', bar: top(t('settings')),
        html: `<div class="options">${app.owner ? `<section><h2>${t('ownerContact')}</h2><p class="hint">${t('ownerContactHint')}</p><a class="btn" href="#my-contact">${ICON.edit}${t('edit')}</a></section>
          <section><h2>${t('ghTitle')}</h2><p class="hint">${t('ghHint')}</p><a class="btn" href="#github">${ICON.send}${t('ghOpen')}</a></section>` : ''}
          <section><h2>${t('language')}</h2>${pick('lang', st.lang, [['ku', t('kurdish')], ['en', t('english')]])}</section>
          <section><h2>${t('theme')}</h2>${pick('theme', st.theme, [['light', t('light')], ['dark', t('dark')], ['system', t('system')]])}</section>
          <section><h2>${t('backup')}</h2><p class="hint">${t('backupHint')}</p><div class="btns two"><button class="btn" id="save">${ICON.save}${t('save')}</button><button class="btn" id="restore">${ICON.open}${t('restore')}</button></div></section>
          <p class="ver">Sorvix ${t('version')} ${num(SORVIX_VERSION)}${app.owner ? ' (' + t('ownerEdition') + ')' : ''}</p></div>`,
        ready: () => {
          const on = id => $('#' + id).onclick = e => { const b = e.target.closest('button'); if (!b) return; st[id] = b.dataset.v; keep(); paint(); draw(); document.querySelector(`#${id} [data-v="${st[id]}"]`).focus({ preventScroll: true }); };
          on('lang'); on('theme');
          $('#save').onclick = backup;
          $('#restore').onclick = () => { const f = $('#restore-file'); f.value = ''; f.click(); };
        }
      };
    }
  };
  const wrong = app.wrong = (id, m) => { $('#e-' + id).textContent = m; $('#f-' + id).classList.toggle('wrong', !!m); };
  Object.assign(app, { top, blank, native, KEY, num });

  const draw = app.draw = moved => {
    const h = now(), byId = id => st.data.projects.find(p => p.id === id);
    app.dirty = null;
    const s = (app.owner && app.owner.screen(h, byId))
      || (h.startsWith('p-') ? screens.project(byId(h.slice(2))) : h === 'contact' ? screens.contact() : h === 'options' ? screens.options() : screens.projects());
    $('#bar').innerHTML = s.bar;
    $('#view').innerHTML = s.html;
    $('#tabs').innerHTML = [['projects', 'projects', 'projects'], ['contact', 'contact', 'contact'], ['options', 'settings', 'settings']].map(([r, i, l]) => `<a href="#${r}" ${s.tab === r ? 'aria-current="page"' : ''}>${ICON[i]}<span>${t(l)}</span></a>`).join('');
    const b = $('#go-back'); if (b) b.onclick = () => app.back();
    if (s.ready) s.ready();
    if (moved) { scrollTo(0, 0); $('#view').focus({ preventScroll: true }); }
  };

  /* ---------- باکئەپ ---------- */
  const backup = async () => {
    const d = new Date(), two = n => String(n).padStart(2, '0');
    const name = `Sorvix-projects-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.json`;
    const { base, ...data } = st.data;
    const text = JSON.stringify({ app: KEY, format: 1, savedAt: d.toISOString(), data }, null, 2);
    if (native) return native.save(name, text);        // ئەنجامەکە دەگەڕێتەوە بۆ App.saveDone
    try {
      const dl = window.claude?.use ? await window.claude.use('downloads') : null;
      if (dl) { await dl.save({ filename: name, data: text }); return toast(t('saved')); }
      const file = new File([text], name, { type: 'application/json' });
      if (/iP(hone|ad|od)/.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return toast(t('saved')); }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 20000);
      toast(t('saved'));
    } catch { toast(t('saveFail')); }
  };
  app.saveDone = ok => toast(t(ok ? 'saved' : 'saveFail'));
  const restore = async file => {
    if (!file) return;
    if (file.size > 5e6) return toast(t('bigFile'));
    let data = null;
    try { const j = JSON.parse(await file.text()); if (j.app === KEY) data = clean(j.data); } catch { }
    if (!data) return toast(t('badFile'));
    if (!await ask({ title: t('restoreQ'), body: t('restoreBody', { n: num(data.projects.length) }), yes: t('restoreYes'), bad: true })) return;
    st.data = data; st.q = '';
    st.changed = true; st.data.base = SORVIX_DATA.updated;
    if (keep()) toast(t('restored'));
    draw();
  };

  /* ---------- وەرگرتنی زانیاری نوێ (تەنها کڕیار) ----------
     کاتێک ئینتەرنێت هەبێت سەیری فایلی projects.json دەکات. بەبێ ئینتەرنێت هیچ ناگۆڕێت. */
  let looked = 0;
  const pull = async () => {
    const url = window.SORVIX_FEED || (/^https?:$/.test(location.protocol) && !window.claude ? 'projects.json' : '');
    if (app.owner || !url || Date.now() - looked < 30000) return;
    looked = Date.now();
    try {
      const r = await fetch(url + '?t=' + looked, { cache: 'no-store' });
      if (!r.ok) return;
      const j = await r.json(), data = j.app === KEY && clean(j.data);
      if (!data || data.updated === st.feed || data.updated <= SORVIX_DATA.updated) return;
      st.data = data; st.data.base = SORVIX_DATA.updated; st.changed = true; st.feed = data.updated;
      keep();
      const e = document.activeElement;                // ئەگەر کڕیار خەریکی نووسینە، شاشەکەی تێک مەدە
      if (e && e.id === 'q') list(); else if (!e || !/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) draw();
      toast(t('fresh'));
    } catch { looked = 0; }
  };

  /* ---------- دەستپێکردن ---------- */
  app.start = () => {
    load(); paint();
    $('#restore-file').onchange = e => restore(e.target.files[0]);
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', paint);
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const first = saved => {
      if (saved?.msg) Object.assign(st.msg, saved.msg);
      stack.push(now()); draw();
      if (saved?.form && app.owner) app.owner.refill(saved.form);
      pull();
      addEventListener('online', pull);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) pull(); });
    };
    const hot = window.claude?.hot;                    // تەنها لە پێشبینینی Claude: دەقی نەنێردراو لەدەست نەچێت
    if (hot?.ready) { hot.snapshot(() => ({ msg: st.msg, form: app.owner?.form() || null })); hot.ready(first); } else first();
    if (!native && !window.claude && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
  };
  return app;
})();
