/* What the pages do beyond links: search, light and dark, the phone's menu, copying a command, and marking
   where you are. Without it every guide can still be read. Kept to what older browsers know, as in docs.css. */
(function () {
  'use strict';

  const root = document.documentElement;
  const main = document.getElementById('main');
  const one = (selector, from) => (from || document).querySelector(selector);
  const all = (selector, from) => Array.from((from || document).querySelectorAll(selector));

  /* An address that doesn't exist: one page for both languages (404.html), in English until here. Its words and
     its search follow the address. */
  const lost = all('[data-lost]');
  const lang = lost.length && location.pathname.indexOf('/id/') === 0 ? 'id' : root.lang;
  lost.forEach((el) => { el.hidden = el.dataset.lost !== lang; });

  /** An icon from the sheet in the page (icons.html). */
  function icon(name) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.appendChild(document.createElementNS(NS, 'use')).setAttribute('href', '#i-' + name);
    return svg;
  }
  function make(tag, className, children) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    (children || []).forEach((c) => el.append(c));
    return el;
  }


  /* --- Light and dark ---
     What this person picked, or what their device is set to. base.html does the same before the first
     paint, with the same key. */

  const box = one('.theme');
  const themeButton = one('[data-theme-button]');
  const themeMenu = one('.menu', box);
  const choices = all('[data-theme-choice]');
  const device = window.matchMedia('(prefers-color-scheme: dark)');
  const THEME_ICON = { system: 'monitor', light: 'sun', dark: 'moon' };

  function choice() {
    try {
      const saved = localStorage.getItem('theme');
      return saved === 'light' || saved === 'dark' ? saved : 'system';
    } catch (e) {
      return 'system';
    }
  }
  let picked = choice();
  function showTheme() {
    const next = picked === 'dark' || (picked === 'system' && device.matches) ? 'dark' : 'light';
    if (root.getAttribute('data-theme') !== next) {
      root.setAttribute('data-theme-switching', '');
      root.setAttribute('data-theme', next);
      void getComputedStyle(document.body).opacity; // applies the new colours before fades are back
      requestAnimationFrame(() => root.removeAttribute('data-theme-switching'));
    }
    one('use', themeButton).setAttribute('href', '#i-' + THEME_ICON[picked]);
    choices.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.themeChoice === picked)));
  }
  function openThemes(open) {
    themeMenu.hidden = !open;
    themeButton.setAttribute('aria-expanded', String(open));
    if (open) one('[aria-checked="true"]', themeMenu).focus({ preventScroll: true });
  }
  box.hidden = false;
  showTheme();
  if (device.addEventListener) device.addEventListener('change', showTheme);
  // Picked in another tab: this one follows.
  window.addEventListener('storage', (e) => {
    if (e.key === 'theme' || e.key === null) { picked = choice(); showTheme(); }
  });
  themeButton.addEventListener('click', () => openThemes(themeMenu.hidden));
  choices.forEach((b) => b.addEventListener('click', () => {
    picked = b.dataset.themeChoice;
    try { localStorage.setItem('theme', picked); } catch (e) { /* not remembered, but it works for this page */ }
    showTheme();
    openThemes(false);
    themeButton.focus({ preventScroll: true });
  }));
  document.addEventListener('click', (e) => { if (!themeMenu.hidden && !box.contains(e.target)) openThemes(false); });
  box.addEventListener('keydown', (e) => {
    if (themeMenu.hidden) return;
    if (e.key === 'Tab') openThemes(false);
    else if (e.key === 'Escape') { openThemes(false); themeButton.focus(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const at = choices.indexOf(document.activeElement);
      choices[(at + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length].focus();
    }
  });


  /* --- What opens over the page: the search, and the phone's menu --- */

  function open(dialog) {
    if (dialog.hasAttribute('open')) return;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute('open', '');
    root.classList.add('locked');
  }
  function close(dialog) {
    if (dialog.close) dialog.close();
    else dialog.removeAttribute('open');
    root.classList.remove('locked');
  }
  const menu = document.getElementById('menu');
  const search = document.getElementById('search');
  [menu, search].forEach((dialog) => {
    dialog.addEventListener('close', () => root.classList.remove('locked')); // also with Esc
    // The dialog is the whole window, so a click on itself is one beside its panel.
    dialog.addEventListener('click', (e) => { if (e.target === dialog) close(dialog); });
    all('[data-close]', dialog).forEach((b) => b.addEventListener('click', () => close(dialog)));
  });
  one('[data-open-menu]').addEventListener('click', () => {
    open(menu);
    const current = one('[aria-current]', menu);
    if (current) current.scrollIntoView({ block: 'center' });
  });


  /* --- Search ---
     It finds a part of a guide, not just the guide: a heading with the text under it, so a result opens at
     the right place. Every word has to be in that part or in its guide's title. A word counts from its start
     ("jadwal" finds "jadwalnya"), and in Indonesian also after a prefix ("putar" finds "memutar"). The text
     is written by hooks.py. */

  const MAX_HITS = 12;
  /** Words of a question that say nothing about what is looked for. */
  const FILLER = new Set(('cara bagaimana gimana apa apakah itu kenapa mengapa kapan yang di ke dari dan atau untuk dengan kalau jika ' +
    'saya aku kamu how to do does is are what why when the a an of in on for and or i my').split(' '));
  const PREFIX = lang === 'id' ? '(?:di|ter|ber|be|ke|se|pe|per|pem|pen|peng|me|mem|men|meng|menge|memper|diper)?' : '';
  const START = '(^|[^\\p{L}\\p{N}])';

  const input = one('input', search);
  const list = document.getElementById('hits');
  const none = one('.search-none', search);
  let guides = null;
  let active = 0;

  // Made from text, like the others here: a browser too old for \p{L} then only loses the search, not the menu.
  const BETWEEN = () => new RegExp("[^\\p{L}\\p{N}'-]+", 'u');
  const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function wordsOf(query) {
    const words = Array.from(new Set(query.toLowerCase().replace(/’/g, "'").split(BETWEEN()).filter(Boolean)));
    const telling = words.filter((w) => !FILLER.has(w));
    return telling.length ? telling : words;
  }
  const finder = (word) => new RegExp(START + PREFIX + escape(word), 'iu');

  /** The text from a little before the first word found, so what was looked for is in sight. */
  function excerpt(text, finders) {
    const found = finders.map((f) => text.search(f)).filter((i) => i >= 0);
    const at = found.length ? Math.min.apply(null, found) : -1;
    return at < 60 ? text : '…' + text.slice(text.indexOf(' ', at - 40));
  }

  function find(query) {
    const words = wordsOf(query);
    // Nothing typed yet: every guide, to start from.
    if (!words.length) return guides.map((g) => ({ guide: g, hash: '', title: g.title, path: [g.group, g.title] }));

    const finders = words.map(finder);
    /** The words next to each other, as typed: a part that has them so is most likely the one meant. */
    const phrase = words.length > 1 ? new RegExp(START + words.map((w) => PREFIX + escape(w)).join('\\p{L}*\\s+'), 'iu') : null;
    const hits = [];
    guides.forEach((guide) => guide.parts.forEach((part) => {
      const title = part.title || guide.title;
      let score = 0;
      let own = false;
      for (const f of finders) {
        const here = f.test(title) ? 10 : f.test(part.text) ? 3 : 0;
        if (here) own = true;
        else if (!f.test(guide.title)) return;
        score += here;
      }
      if (!own) return;
      if (words.indexOf(title.toLowerCase()) >= 0) score += 4;
      if (!part.hash) score += 2;
      if (phrase && (phrase.test(title) || phrase.test(part.text))) score += 8;
      const named = finders.every((f) => f.test(guide.title + ' ' + title));
      hits.push({
        score, guide, title, order: hits.length, hash: part.hash ? '#' + part.hash : '',
        path: [guide.group, guide.title].concat(part.hash ? [title] : []),
        text: named ? '' : excerpt(part.text, finders),
      });
    }));
    return hits.sort((a, b) => b.score - a.score || a.order - b.order).slice(0, MAX_HITS);
  }

  /** The text as nodes, with the words that were found marked. */
  function marked(text, words) {
    if (!words.length) return [text];
    const finds = new RegExp(START + '(' + PREFIX + '(?:' + words.map(escape).join('|') + '))', 'giu');
    const out = [];
    let from = 0;
    let m;
    while ((m = finds.exec(text))) {
      const at = m.index + m[1].length;
      out.push(text.slice(from, at), make('mark', '', [m[2]]));
      from = at + m[2].length;
    }
    out.push(text.slice(from));
    return out;
  }

  function select(at) {
    const items = all('li', list);
    active = at;
    items.forEach((li, i) => li.setAttribute('aria-selected', String(i === at)));
    if (items[at]) input.setAttribute('aria-activedescendant', items[at].id);
    else input.removeAttribute('aria-activedescendant');
  }
  function showHits() {
    if (!guides) return;
    const words = wordsOf(input.value);
    const hits = find(input.value);
    list.textContent = '';
    hits.forEach((hit, i) => {
      const path = make('div', 'search-path');
      hit.path.forEach((step, n) => {
        if (n) path.append(icon('chevron-right'));
        path.append(make('span', n === 1 ? 'guide' : '', marked(step, words)));
      });
      const about = make('div', '', [make('b', '', [hit.title]), path]);
      if (hit.text) about.append(make('div', 'search-words', marked(hit.text, words)));
      const link = make('a', '', [icon(hit.guide.icon), about]);
      link.href = search.dataset.base + '/' + hit.guide.url + hit.hash;
      link.tabIndex = -1;
      link.addEventListener('click', (e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) close(search); });
      const li = make('li', '', [link]);
      li.id = 'hit-' + i;
      li.setAttribute('role', 'option');
      li.addEventListener('pointermove', () => { if (active !== i) select(i); });
      list.append(li);
    });
    none.hidden = hits.length > 0;
    none.textContent = search.dataset.none;
    list.parentNode.scrollTop = 0;
    select(0);
  }
  function openSearch() {
    input.value = '';
    open(search);
    input.focus({ preventScroll: true });
    if (guides) return showHits();
    fetch(search.dataset.index.replace(/\w+\.json/, lang + '.json'))
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((found) => { guides = found; showHits(); })
      .catch(() => { none.hidden = false; none.textContent = search.dataset.failed; });
  }

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  all('[data-open-search]').forEach((b) => {
    one('kbd', b).textContent = isMac ? '⌘K' : 'Ctrl K';
    b.setAttribute('aria-keyshortcuts', isMac ? 'Meta+K' : 'Control+K');
    b.addEventListener('click', openSearch);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'k' || !(isMac ? e.metaKey : e.ctrlKey) || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (menu.hasAttribute('open')) close(menu);
    openSearch();
  });
  input.addEventListener('input', showHits);
  input.addEventListener('keydown', (e) => {
    const items = all('li', list);
    if (!items.length || e.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      select((active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length);
      items[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      one('a', items[active]).click();
    }
  });
  // Scrolling the results on a phone puts the keyboard away, which would cover the last ones.
  list.parentNode.addEventListener('touchmove', () => input.blur(), { passive: true });


  /* --- Copying a command --- */

  const copyButton = document.getElementById('copy').content;
  all('.highlight').forEach((block) => {
    const button = document.importNode(copyButton, true).firstElementChild;
    const say = button.getAttribute('aria-label');
    let timer;
    button.addEventListener('click', () => {
      const code = one('pre', block);
      const done = () => {
        button.classList.add('done');
        button.setAttribute('aria-label', button.dataset.copied);
        clearTimeout(timer);
        timer = setTimeout(() => { button.classList.remove('done'); button.setAttribute('aria-label', say); }, 2000);
      };
      // The browser may say no, or be too old: then the command is selected, ready to copy by hand.
      const byHand = () => window.getSelection().selectAllChildren(code);
      if (navigator.clipboard) navigator.clipboard.writeText(code.textContent.trim()).then(done, byHand);
      else byHand();
    });
    block.append(button);
  });


  /* --- "On this page": the heading being read --- */

  /** On a wide screen the panel scrolls, on a phone the page. */
  const panelScrolls = () => getComputedStyle(main).overflowY === 'auto';
  const links = all('.toc a');
  const headings = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  /** A heading just clicked stays marked while the page jumps to it, even one too low to reach the top. */
  let heldUntil = 0;
  function mark(at) {
    links.forEach((a, i) => (i === at ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    // A long list scrolls by itself, so the marked one stays in sight.
    const aside = links[at].closest('aside');
    const top = links[at].getBoundingClientRect().top - aside.getBoundingClientRect().top;
    if (top < 40 || top > aside.clientHeight - 60) aside.scrollTop += top - aside.clientHeight / 2;
  }
  function follow() {
    if (!links.length || Date.now() < heldUntil) return;
    // At the very end it is the last one, which may never get up to the top.
    const atEnd = main.scrollTop > 0 && main.scrollTop + main.clientHeight >= main.scrollHeight - 2;
    let at = 0;
    headings.forEach((h, i) => { if (h && h.getBoundingClientRect().top <= 120) at = i; });
    mark(atEnd ? links.length - 1 : at);
  }
  links.forEach((a, i) => a.addEventListener('click', () => { heldUntil = Date.now() + 300; mark(i); }));
  main.addEventListener('scroll', follow, { passive: true });
  follow();


  /* --- Coming and going ---
     A browser puts the page back where it was when you return to it, but not a panel inside it. */

  const current = one('.side [aria-current]');
  if (current) {
    const nav = current.closest('nav');
    const at = current.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (at > nav.clientHeight - 60) nav.scrollTop = at - nav.clientHeight / 2;
  }

  const KEY = 'scroll:' + location.pathname;
  window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem(KEY, String(main.scrollTop)); } catch (e) { /* storage blocked */ }
  });
  const arrived = (performance.getEntriesByType('navigation')[0] || {}).type;
  if (panelScrolls() && (arrived === 'back_forward' || arrived === 'reload')) {
    let top = 0;
    try { top = Number(sessionStorage.getItem(KEY)) || 0; } catch (e) { /* storage blocked */ }
    main.scrollTop = top;
    const reached = main.scrollTop;
    follow();
    // Once more when the pictures are in and the page has its full height, unless someone scrolled by then.
    window.addEventListener('load', () => { if (main.scrollTop === reached) { main.scrollTop = top; follow(); } });
  }

  // The keys that scroll a page work on the panel too, without a click in it first.
  document.addEventListener('keydown', (e) => {
    if (document.activeElement !== document.body || !panelScrolls()) return;
    if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(e.key) >= 0) main.focus({ preventScroll: true });
  });
})();
