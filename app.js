/* =====================================================================
   Wizardly Books — App Controller
   Features:
   - Covers Grid & 3D Clothbound Spines Bookshelf
   - Illustrated Chapter Reader (Paged + Scroll, Drop Caps, 4 Themes)
   - Live Reading Timer, Daily Streak (≥5m/day), Goal Pills & Journal
   - Web Audio Cozy Soundscapes (Rain, Fireplace, Night Train) + Read Aloud
   - Offline Saving Toggle & Client-Side EPUB / TXT / MD / JSON Importer
   ===================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'wizardly_books_state_v1';
  const WORDS_PER_MIN = 220;

  // ---------- Delicate Storybook SVG Chapter Vignettes ----------
  const SPOT_SVGS = {
    lantern: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lg1" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stop-color="#3C4E78" stop-opacity="0.72"/>
            <stop offset="72%" stop-color="#5C709A" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#F7F2E7" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="lg2" cx="50%" cy="56%" r="32%">
            <stop offset="0%" stop-color="#FFD46E" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#F09A3E" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="70" cy="54" rx="54" ry="44" fill="url(#lg1)"/>
        <circle cx="48" cy="28" r="2.2" fill="#F9E08C"/>
        <circle cx="88" cy="24" r="2.6" fill="#F9E08C"/>
        <circle cx="66" cy="20" r="1.5" fill="#FFF3CA"/>
        <circle cx="96" cy="40" r="1.8" fill="#F9E08C"/>
        <circle cx="38" cy="44" r="1.5" fill="#FFF3CA"/>
        <path d="M36 74c2-18 14-31 34-31s32 13 34 31c0 12-11 21-34 21S36 86 36 74z" fill="#C9A36B" stroke="#4D3520" stroke-width="1.6"/>
        <path d="M40 72c5-11 16-18 30-18s25 7 30 18c-3 10-14 16-30 16S43 82 40 72z" fill="#9E3A34" stroke="#4D241E" stroke-width="1.2"/>
        <ellipse cx="70" cy="64" rx="22" ry="18" fill="url(#lg2)"/>
        <rect x="61" y="54" width="18" height="20" rx="3" fill="#FFF1BD" stroke="#6B471C" stroke-width="1.6"/>
        <path d="M58 54h24l-4-6H62l-4 6z" fill="#5A4027" stroke="#3D2B19" stroke-width="1.2"/>
        <path d="M59 74h22" stroke="#5A4027" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M64 48c0-5 12-5 12 0" stroke="#5A4027" stroke-width="1.4"/>
        <path d="M32 95h76" stroke="#8C7B66" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    letter: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="58" rx="48" ry="34" fill="#E8DCC3" fill-opacity="0.65"/>
        <rect x="30" y="34" width="80" height="50" rx="4" transform="rotate(-4 70 59)" fill="#FAF3E2" stroke="#5E4934" stroke-width="1.7"/>
        <path d="M32 39l38 25 38-29" stroke="#7A6146" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="70" cy="61" r="10" fill="#9E2A2B" stroke="#5D1618" stroke-width="1.4"/>
        <path d="M70 55l1.6 3.7 3.9.3-3 2.6.9 3.9-3.4-2.1-3.4 2.1.9-3.9-3-2.6 3.9-.3z" fill="#F2D48A"/>
        <path d="M92 22c10 4 15 15 12 24" stroke="#8C7552" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="2 3"/>
        <path d="M36 93h68" stroke="#8C7B66" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    castle: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="56" rx="52" ry="40" fill="#465A7E" fill-opacity="0.22"/>
        <circle cx="92" cy="30" r="10" fill="#F6DF96" fill-opacity="0.9"/>
        <path d="M24 88h92" stroke="#5A4B3C" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M40 88V58h12v30M88 88V62h12v26M56 88V44h28v44" fill="#B8A991" stroke="#473A2D" stroke-width="1.5"/>
        <path d="M38 58l8-15 8 15zM86 62l8-14 8 14zM53 44l17-24 17 24z" fill="#48536B" stroke="#302820" stroke-width="1.4"/>
        <rect x="66" y="54" width="8" height="12" rx="4" fill="#FFD97D"/>
        <rect x="44" y="66" width="4" height="7" rx="2" fill="#FFD97D"/>
        <rect x="92" y="70" width="4" height="7" rx="2" fill="#FFD97D"/>
        <rect x="65" y="74" width="10" height="14" rx="5" fill="#4A3828"/>
      </svg>`,
    owl: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="58" rx="48" ry="38" fill="#89B9D4" fill-opacity="0.25"/>
        <rect x="38" y="80" width="64" height="9" rx="2" fill="#6E302C" stroke="#3D1C19" stroke-width="1.4"/>
        <rect x="44" y="71" width="52" height="9" rx="2" fill="#2A584D" stroke="#1B3932" stroke-width="1.4"/>
        <ellipse cx="70" cy="52" rx="18" ry="22" fill="#FAF6EC" stroke="#4E4235" stroke-width="1.5"/>
        <path d="M54 44c4-7 28-7 32 0" fill="#DDD2BE" stroke="#6E5F4E" stroke-width="1"/>
        <circle cx="63" cy="41" r="4" fill="#3B2F23"/><circle cx="62" cy="40" r="1.2" fill="#FFF"/>
        <circle cx="77" cy="41" r="4" fill="#3B2F23"/><circle cx="76" cy="40" r="1.2" fill="#FFF"/>
        <path d="M68 44l2 4 2-4z" fill="#C98A3A"/>
        <path d="M52 50c-8 6-6 18 2 18M88 50c8 6 6 18-2 18" stroke="#4E4235" stroke-width="1.5" fill="#E8DEC8"/>
      </svg>`,
    moon: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="54" rx="48" ry="42" fill="#514272" fill-opacity="0.24"/>
        <circle cx="70" cy="54" r="28" fill="#F8E2A1" stroke="#8C6E3C" stroke-width="1.2"/>
        <circle cx="80" cy="46" r="22" fill="#EFE7D6"/>
        <path d="M40 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#D4A64A"/>
        <circle cx="96" cy="70" r="2.2" fill="#D4A64A"/>
        <circle cx="48" cy="76" r="1.8" fill="#9A78C4"/>
        <path d="M26 88c16-10 34-6 46 0s28-10 42-2" stroke="#685A7A" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    flame: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="60" rx="44" ry="38" fill="#DF8F49" fill-opacity="0.24"/>
        <path d="M70 20c8 16 24 24 24 44 0 16-11 28-24 28S46 80 46 64c0-10 5-18 10-24-1 8 2 12 6 12 2-12 4-22 8-32z" fill="#D95D39" stroke="#6C2616" stroke-width="1.6"/>
        <path d="M70 42c6 10 13 16 13 28 0 9-6 16-13 16s-13-7-13-16c0-9 5-18 13-28z" fill="#F9CE65"/>
        <circle cx="46" cy="34" r="2" fill="#E39D4A"/>
        <circle cx="96" cy="30" r="2.2" fill="#D95D39"/>
        <circle cx="88" cy="20" r="1.5" fill="#F9CE65"/>
      </svg>`,
    key: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="56" rx="48" ry="34" fill="#3C8073" fill-opacity="0.18"/>
        <circle cx="46" cy="56" r="16" stroke="#8C672A" stroke-width="3.2" fill="#F2E2B6"/>
        <circle cx="46" cy="56" r="8" stroke="#8C672A" stroke-width="2" fill="none"/>
        <path d="M62 56h48M96 56v12M106 56v9" stroke="#8C672A" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="104" cy="36" r="2.4" fill="#4BA894"/>
        <circle cx="34" cy="32" r="2" fill="#C9A34E"/>
      </svg>`,
    star: `
      <svg viewBox="0 0 140 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="56" rx="46" ry="42" fill="#9A723A" fill-opacity="0.22"/>
        <circle cx="70" cy="56" r="32" stroke="#9E7630" stroke-width="1.6" stroke-dasharray="3 3"/>
        <circle cx="70" cy="56" r="24" stroke="#8E6826" stroke-width="1.4"/>
        <path d="M70 18l7 29 29 9-29 9-7 29-7-29-29-9 29-9z" fill="#E8C773" stroke="#6E4E1B" stroke-width="1.4"/>
        <circle cx="70" cy="56" r="6" fill="#FFF7DF" stroke="#6E4E1B" stroke-width="1.3"/>
      </svg>`
  };

  // ---------- Default State ----------
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // ---------- IndexedDB for Large Imported Books & Custom Covers ----------
  const IDB_NAME = 'wizardly_books_idb';
  const IDB_VERSION = 1;
  let idbPromise = null;
  let customBooksMem = [];
  let bookOverridesMem = {};

  function openIDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('books')) db.createObjectStore('books', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return idbPromise;
  }

  async function idbPutBook(book) {
    try {
      const db = await openIDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('books', 'readwrite');
        tx.objectStore('books').put(book);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch { /* fallback stays in memory */ }
  }

  async function idbDeleteBook(id) {
    try {
      const db = await openIDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('books', 'readwrite');
        tx.objectStore('books').delete(id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  }

  async function idbGetAllBooks() {
    try {
      const db = await openIDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction('books', 'readonly');
        const req = tx.objectStore('books').getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function idbSaveOverrides(overrides) {
    try {
      const db = await openIDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('meta', 'readwrite');
        tx.objectStore('meta').put({ key: 'overrides', value: overrides });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  }

  async function idbLoadOverrides() {
    try {
      const db = await openIDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction('meta', 'readonly');
        const req = tx.objectStore('meta').get('overrides');
        req.onsuccess = () => resolve((req.result && req.result.value) || {});
        req.onerror = () => reject(req.error);
      });
    } catch {
      return {};
    }
  }

  function defaultState() {
    return {
      profileName: 'Toby Lark',
      activeBookId: 'vol-1',
      selectedSpineId: 'vol-1',
      viewMode: 'covers', // 'covers' | 'spines'
      hideDemoBooks: false,
      dailyGoalMin: 15,
      streakDays: 1,
      lastStreakDate: todayKey(),
      readingSecondsToday: 0,
      lastReadDate: todayKey(),
      readerTheme: 'parchment',
      readerFontSize: 19,
      readerMode: 'paged', // 'paged' | 'scroll'
      offlineIds: ['vol-1'],
      progress: {}, // { [bookId]: { chapterIdx, pageIdx, completedChapters: [] } }
      bookmarks: [],
      journal: []
    };
  }

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      // Migrate legacy localStorage customBooks cleanly
      if (Array.isArray(parsed.customBooks) && parsed.customBooks.length) {
        customBooksMem = parsed.customBooks;
        delete parsed.customBooks;
      }
      const merged = { ...defaultState(), ...parsed };
      if (merged.lastReadDate !== todayKey()) {
        const yesterday = new Date(Date.now() - 86400000);
        const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
        if (merged.lastStreakDate !== yKey && merged.lastStreakDate !== todayKey()) {
          merged.streakDays = 0;
        }
        merged.readingSecondsToday = 0;
        merged.lastReadDate = todayKey();
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      const lean = { ...state };
      delete lean.customBooks;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lean));
    } catch {
      showToast('Storage almost full — try removing unused data.');
    }
  }

  // ---------- Helpers ----------
  function applyOverride(book) {
    const ov = bookOverridesMem[book.id];
    if (!ov) return book;
    return { ...book, ...ov };
  }

  function allBooks() {
    const demo = state.hideDemoBooks ? [] : (window.WIZARDLY_DEFAULT_BOOKS || []).map(applyOverride);
    const custom = [...customBooksMem].sort((a, b) => (a.number || 0) - (b.number || 0)).map(applyOverride);
    return [...demo, ...custom];
  }

  function getBook(id) {
    const list = allBooks();
    return list.find((b) => b.id === id) || list[0] || (window.WIZARDLY_DEFAULT_BOOKS || [])[0];
  }

  function countWords(text) {
    return (text || '').trim().split(/\s+/).filter(Boolean).length;
  }

  function chapterWords(ch) {
    return ch.paragraphs.reduce((acc, p) => acc + countWords(p), 0);
  }

  function bookWords(book) {
    return book.chapters.reduce((acc, ch) => acc + chapterWords(ch), 0);
  }

  function formatDuration(words) {
    const mins = Math.max(1, Math.round(words / WORDS_PER_MIN));
    if (mins < 60) return `${mins} MIN`;
    return `${Math.floor(mins / 60)}H ${mins % 60}M`;
  }

  function romanize(num) {
    const map = [
      [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
      [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
    ];
    let n = num, out = '';
    for (const [v, s] of map) {
      while (n >= v) { out += s; n -= v; }
    }
    return out || String(num);
  }

  function getProgress(bookId) {
    if (!state.progress[bookId]) {
      state.progress[bookId] = { chapterIdx: 0, pageIdx: 0, completedChapters: [], wordsRead: 0 };
    }
    return state.progress[bookId];
  }

  function calcBookCompletion(book) {
    const pr = state.progress[book.id];
    if (!pr || !book.chapters.length) return 0;
    const total = bookWords(book) || 1;
    let done = 0;
    book.chapters.forEach((ch, idx) => {
      const w = chapterWords(ch);
      if ((pr.completedChapters || []).includes(idx)) {
        done += w;
      } else if (idx === pr.chapterIdx) {
        const pages = paginateChapter(ch);
        const frac = pages.length > 1 ? Math.min(0.95, pr.pageIdx / pages.length) : 0.15;
        if (pr.pageIdx > 0 || pr.started) done += Math.round(w * frac);
      }
    });
    return Math.min(100, Math.round((done / total) * 100));
  }

  function calcBookWordsRead(book) {
    const pr = state.progress[book.id];
    if (!pr) return 0;
    let done = 0;
    book.chapters.forEach((ch, idx) => {
      const w = chapterWords(ch);
      if ((pr.completedChapters || []).includes(idx)) done += w;
      else if (idx === pr.chapterIdx && pr.started) {
        const pages = paginateChapter(ch);
        const frac = pages.length > 0 ? Math.min(0.95, (pr.pageIdx + 1) / pages.length) : 0;
        done += Math.round(w * frac);
      }
    });
    return done;
  }

  // Split chapter paragraphs into balanced screen-friendly pages
  function paginateChapter(chapter) {
    const fontScale = state.readerFontSize / 19;
    const targetChars = Math.round(980 / (fontScale * fontScale * 0.72 + 0.28));
    const pages = [];
    let current = [];
    let len = 0;
    chapter.paragraphs.forEach((p) => {
      if (current.length > 0 && len + p.length > targetChars) {
        pages.push(current);
        current = [];
        len = 0;
      }
      current.push(p);
      len += p.length;
    });
    if (current.length) pages.push(current);
    return pages.length ? pages : [['']];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // ---------- Render Jacket Cover HTML ----------
  function renderJacketHTML(book, size = 'normal') {
    const t = book.coverTheme || {};
    const style = [
      t.topColor ? `--top-tint:${t.topColor}` : '',
      t.titleColor ? `--title-color:${t.titleColor}` : '',
      t.accentColor ? `--accent-color:${t.accentColor}` : '',
      t.subColor ? `--sub-color:${t.subColor}` : ''
    ].filter(Boolean).join(';');

    const lazyAttr = book.cover && !String(book.cover).startsWith('data:') ? ' loading="lazy"' : '';
    const imgOrBg = book.cover
      ? `<img src="${book.cover}" alt="${escapeHtml(book.shortTitle)} cover art"${lazyAttr} />`
      : `<div style="position:absolute;inset:0;background:linear-gradient(160deg, ${book.spineColor || '#4A2B26'} 0%, #1F1915 100%)"></div>`;

    const short = book.shortTitle.toUpperCase();
    const isCustomArt = Boolean(book.customCover);
    return `
      <div class="book-jacket ${size === 'mini' ? 'size-mini' : ''} ${isCustomArt ? 'has-custom-cover' : ''}" style="${style}">
        ${imgOrBg}
        <div class="jacket-overlay">
          <div class="jacket-author">${escapeHtml(book.author || 'Briarwell')}</div>
          <div class="jacket-series">${book.custom ? 'IMPORTED' : 'BRIARWELL'}</div>
          <div class="jacket-title">${escapeHtml(short)}</div>
        </div>
      </div>
    `;
  }

  // ---------- Render Library ----------
  function renderLibrary() {
    const books = allBooks();

    // Avatar initials
    const initials = (state.profileName || 'TL')
      .split(/\s+/)
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    document.getElementById('avatar-initials').textContent = initials || 'WB';
    document.getElementById('pill-streak-val').textContent = `${state.streakDays}d`;

    // Toggle buttons
    document.getElementById('toggle-covers').classList.toggle('active', state.viewMode === 'covers');
    document.getElementById('toggle-covers').setAttribute('aria-selected', String(state.viewMode === 'covers'));
    document.getElementById('toggle-spines').classList.toggle('active', state.viewMode === 'spines');
    document.getElementById('toggle-spines').setAttribute('aria-selected', String(state.viewMode === 'spines'));
    document.getElementById('covers-grid').classList.toggle('hidden', state.viewMode !== 'covers');
    document.getElementById('spines-panel').classList.toggle('hidden', state.viewMode !== 'spines');

    // Empty library state (when demo series hidden and no custom books yet)
    if (!books.length) {
      document.getElementById('continue-card').classList.add('hidden');
      document.getElementById('journey-label').textContent = 'SERIES JOURNEY · 0 OF 0 FINISHED';
      document.getElementById('journey-summary').textContent = '0.0% · 0 words · ';
      document.getElementById('journey-segments').innerHTML = '';
      document.getElementById('covers-grid').classList.remove('hidden');
      document.getElementById('spines-panel').classList.add('hidden');
      document.getElementById('covers-grid').innerHTML = `
        <div class="empty-library-card">
          <h3>Your Shelf Is Ready</h3>
          <p>Import your <strong>.epub</strong>, <strong>.txt</strong>, <strong>.md</strong>, or <strong>.json</strong> books to fill your library, or turn the demo series back on.</p>
          <button type="button" class="cta-crimson cta-inline" id="btn-empty-import">＋ Import Books</button>
        </div>
      `;
      const btnEmpty = document.getElementById('btn-empty-import');
      if (btnEmpty) btnEmpty.addEventListener('click', () => openModal('import-modal'));
      return;
    }

    document.getElementById('continue-card').classList.remove('hidden');
    if (!books.some((b) => b.id === state.activeBookId)) {
      state.activeBookId = books[0].id;
    }
    const activeBook = getBook(state.activeBookId);
    const activeProg = getProgress(activeBook.id);
    const activeCh = activeBook.chapters[activeProg.chapterIdx] || activeBook.chapters[0];
    const activePct = calcBookCompletion(activeBook);
    const activeWords = bookWords(activeBook);
    const activeMinsLeft = Math.max(
      1,
      Math.round(
        (chapterWords(activeCh) * (1 - activeProg.pageIdx / Math.max(1, paginateChapter(activeCh).length))) /
          WORDS_PER_MIN
      )
    );

    // Hero continue reading card
    document.getElementById('hero-cover-wrap').innerHTML = renderJacketHTML(activeBook, 'mini');
    document.getElementById('hero-kicker').textContent = `CONTINUE READING · BOOK ${activeBook.number}`;
    document.getElementById('hero-title').textContent = activeBook.shortTitle.toUpperCase();
    document.getElementById('hero-spot-wrap').innerHTML = SPOT_SVGS[activeCh.spot || activeBook.spotSvg || 'lantern'];
    document.getElementById('hero-chapter-line').textContent =
      `Chapter ${activeCh.number} · ${activeCh.title} · ${activeMinsLeft} min left`;
    document.getElementById('hero-progress-fill').style.width = `${Math.max(activePct > 0 ? 4 : 0, activePct)}%`;
    document.getElementById('hero-pct').textContent = `${activePct}% complete`;
    document.getElementById('hero-counts').textContent =
      `${activeBook.chapters.length} ch · ${activeWords.toLocaleString()} words`;
    document.getElementById('btn-resume-label').textContent = activeProg.started ? 'Resume Reading' : 'Start Reading';

    // Series Journey
    let finishedCount = 0;
    let totalReadWords = 0;
    books.forEach((b) => {
      if (calcBookCompletion(b) >= 100) finishedCount++;
      totalReadWords += calcBookWordsRead(b);
    });
    const seriesTotalWords = books.reduce((s, b) => s + bookWords(b), 0) || 1;
    const seriesPct = ((totalReadWords / seriesTotalWords) * 100).toFixed(1);
    document.getElementById('journey-label').textContent =
      `SERIES JOURNEY · ${finishedCount} OF ${books.length} FINISHED`;
    document.getElementById('journey-summary').textContent =
      `${seriesPct}% · ${totalReadWords.toLocaleString()} words · `;

    const segWrap = document.getElementById('journey-segments');
    segWrap.style.gridTemplateColumns = `repeat(${Math.min(books.length, 10)}, 1fr)`;
    segWrap.innerHTML = books
      .map((b) => {
        const pct = calcBookCompletion(b);
        return `<div class="journey-seg" title="${escapeHtml(b.shortTitle)}: ${pct}%"><div class="journey-seg-fill" style="width:${pct}%"></div></div>`;
      })
      .join('');

    // Covers Grid
    document.getElementById('covers-grid').innerHTML = books
      .map((b) => {
        const pct = calcBookCompletion(b);
        const isOffline = state.offlineIds.includes(b.id);
        const dur = b.estDuration || formatDuration(bookWords(b));
        const statusLabel = pct >= 100 ? 'Finished' : pct > 0 ? `${pct}% read` : 'Unread';
        return `
          <article class="volume-card" data-open-book="${b.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(b.shortTitle)}">
            <div style="position:relative">
              ${renderJacketHTML(b)}
              <button class="vol-edit-btn" data-edit-book="${b.id}" title="Edit title, cover & spine" aria-label="Edit book">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                </svg>
              </button>
              ${b.custom ? `<button class="vol-delete-btn" data-delete-book="${b.id}" title="Remove imported book" aria-label="Remove book">×</button>` : ''}
            </div>
            <div class="vol-card-kicker">BOOK ${b.number} · ${b.chapters.length} CH · ${dur}</div>
            <h3 class="vol-card-title">${escapeHtml(b.shortTitle)}</h3>
            <div class="vol-card-bottom">
              <span class="vol-status-text ${pct > 0 ? 'started' : ''}">${statusLabel}</span>
              <button class="save-pill ${isOffline ? 'offline' : ''}" data-save-book="${b.id}" type="button">
                ${isOffline ? '✓ Offline' : '↓ Save'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    // Spines Shelf
    renderSpinesShelf(books);
  }

  function renderSpinesShelf(books) {
    if (!books.length) return;
    if (!books.some((b) => b.id === state.selectedSpineId)) {
      state.selectedSpineId = books[0].id;
    }
    const row = document.getElementById('spines-row');
    row.innerHTML = books
      .map((b) => {
        const sel = b.id === state.selectedSpineId;
        const h = b.spineHeight || 232;
        const w = b.spineWidth || 44;
        return `
          <button
            class="spine-btn ${sel ? 'selected' : ''}"
            data-select-spine="${b.id}"
            style="background:${b.spineColor};height:${h}px;flex-grow:${(w / 44).toFixed(2)};"
            role="option"
            aria-selected="${sel}"
            aria-label="Volume ${b.number}: ${escapeHtml(b.shortTitle)}"
          >
            <span class="spine-roman">${escapeHtml(b.roman || romanize(b.number))}</span>
            <span class="spine-vertical-title">${escapeHtml(b.spineTitle || b.shortTitle)}</span>
          </button>
        `;
      })
      .join('');

    const selBook = getBook(state.selectedSpineId);
    document.getElementById('spine-detail-cover').innerHTML = renderJacketHTML(selBook, 'mini');
    document.getElementById('spine-detail-kicker').textContent =
      `BOOK ${selBook.number} · ${selBook.yearLabel || 'CUSTOM EDITION'}`;
    document.getElementById('spine-detail-title').textContent = selBook.title;
    document.getElementById('spine-detail-desc').textContent = selBook.description;
  }

  // ---------- Reader Engine ----------
  let readingTimer = null;

  function openBook(bookId, chapterIdx = null, pageIdx = null) {
    state.activeBookId = bookId;
    const book = getBook(bookId);
    const pr = getProgress(bookId);
    pr.started = true;
    if (chapterIdx !== null) pr.chapterIdx = Math.max(0, Math.min(chapterIdx, book.chapters.length - 1));
    if (pageIdx !== null) pr.pageIdx = Math.max(0, pageIdx);
    saveState();

    document.getElementById('library-view').classList.remove('active');
    document.getElementById('reader-view').classList.add('active');
    document.getElementById('reader-view').classList.remove('hidden');
    applyReaderTheme();
    renderReaderPage();
    startReadingTimer();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeReader() {
    stopReadingTimer();
    stopTTS();
    document.getElementById('reader-view').classList.remove('active');
    document.getElementById('reader-view').classList.add('hidden');
    document.getElementById('library-view').classList.add('active');
    renderLibrary();
  }

  function applyReaderTheme() {
    const view = document.getElementById('reader-view');
    view.classList.remove('reader-theme-parchment', 'reader-theme-sepia', 'reader-theme-paper', 'reader-theme-night');
    view.classList.add(`reader-theme-${state.readerTheme}`);
    document.documentElement.style.setProperty('--reader-font-size', `${state.readerFontSize}px`);
    document.getElementById('font-size-readout').textContent = `${state.readerFontSize} px`;

    document.querySelectorAll('.theme-swatch').forEach((el) => {
      el.classList.toggle('active', el.dataset.theme === state.readerTheme);
    });
    document.querySelectorAll('.mode-pill').forEach((el) => {
      el.classList.toggle('active', el.dataset.mode === state.readerMode);
    });
  }

  function renderReaderPage() {
    const book = getBook(state.activeBookId);
    const pr = getProgress(book.id);
    const chIdx = Math.max(0, Math.min(pr.chapterIdx, book.chapters.length - 1));
    const ch = book.chapters[chIdx];
    const pages = paginateChapter(ch);
    const pIdx = Math.max(0, Math.min(pr.pageIdx, pages.length - 1));
    pr.chapterIdx = chIdx;
    pr.pageIdx = pIdx;

    // Header
    document.getElementById('reader-top-label').textContent =
      `CHAPTER ${ch.roman || romanize(ch.number)} · ${ch.title.toUpperCase()}`;

    // Chapter heading (always shown on page 0 or in scroll mode)
    const showHead = state.readerMode === 'scroll' || pIdx === 0;
    document.getElementById('reader-chapter-head').classList.toggle('hidden', !showHead);
    if (showHead) {
      document.getElementById('reader-spot-art').innerHTML = SPOT_SVGS[ch.spot || book.spotSvg || 'lantern'];
      document.getElementById('reader-chapter-num').textContent = `CHAPTER ${ch.roman || romanize(ch.number)}`;
      document.getElementById('reader-chapter-title').textContent = ch.title;
    }

    // Body content
    const bodyEl = document.getElementById('reader-body');
    const paras = state.readerMode === 'scroll' ? ch.paragraphs : pages[pIdx];
    bodyEl.innerHTML = paras
      .map((p, i) => {
        const isOpening = (state.readerMode === 'scroll' || pIdx === 0) && i === 0;
        return `<p class="${isOpening ? 'first-para' : ''}">${escapeHtml(p)}</p>`;
      })
      .join('');

    // End of chapter / book controls
    const isLastPage = state.readerMode === 'scroll' || pIdx === pages.length - 1;
    const endBox = document.getElementById('reader-chapter-end');
    endBox.classList.toggle('hidden', !isLastPage);
    if (isLastPage) {
      if (!pr.completedChapters.includes(chIdx)) {
        pr.completedChapters.push(chIdx);
      }
      const hasNext = chIdx < book.chapters.length - 1;
      document.getElementById('btn-next-chapter').classList.toggle('hidden', !hasNext);
      document.getElementById('btn-finish-book').classList.toggle('hidden', hasNext);
    }

    // Tap zones & nav buttons
    document.getElementById('tap-prev').classList.toggle('hidden', state.readerMode === 'scroll');
    document.getElementById('tap-next').classList.toggle('hidden', state.readerMode === 'scroll');
    document.getElementById('btn-prev-page').disabled = chIdx === 0 && pIdx === 0;
    document.getElementById('btn-next-page').disabled =
      chIdx === book.chapters.length - 1 && pIdx === pages.length - 1;

    // Bookmark button state
    const bmKey = `${book.id}:${chIdx}:${pIdx}`;
    const isBm = state.bookmarks.some((b) => b.key === bmKey);
    document.getElementById('btn-reader-bookmark').classList.toggle('bookmarked', isBm);

    // Footer metadata
    const totalChWords = chapterWords(ch);
    const remainingRatio = state.readerMode === 'scroll' ? 0 : (pages.length - pIdx) / pages.length;
    const minsLeft = Math.max(1, Math.round((totalChWords * remainingRatio) / WORDS_PER_MIN));
    const overallPct = calcBookCompletion(book);
    document.getElementById('reader-time-left').textContent = `${minsLeft} min left in chapter`;
    document.getElementById('reader-page-info').textContent =
      state.readerMode === 'scroll' ? `Chapter ${chIdx + 1} of ${book.chapters.length}` : `Page ${pIdx + 1} of ${pages.length}`;
    document.getElementById('reader-pct').textContent = `${overallPct}%`;
    document.getElementById('reader-progress-fill').style.width = `${Math.max(4, overallPct)}%`;

    updateTimerBadge();
    saveState();
  }

  function stepPage(delta) {
    const book = getBook(state.activeBookId);
    const pr = getProgress(book.id);
    const pages = paginateChapter(book.chapters[pr.chapterIdx]);

    if (delta > 0) {
      if (pr.pageIdx < pages.length - 1) {
        pr.pageIdx++;
      } else if (pr.chapterIdx < book.chapters.length - 1) {
        if (!pr.completedChapters.includes(pr.chapterIdx)) pr.completedChapters.push(pr.chapterIdx);
        pr.chapterIdx++;
        pr.pageIdx = 0;
      } else {
        showToast('You finished this volume!');
        return;
      }
    } else {
      if (pr.pageIdx > 0) {
        pr.pageIdx--;
      } else if (pr.chapterIdx > 0) {
        pr.chapterIdx--;
        const prevPages = paginateChapter(book.chapters[pr.chapterIdx]);
        pr.pageIdx = prevPages.length - 1;
      }
    }
    stopTTS();
    renderReaderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startReadingTimer() {
    stopReadingTimer();
    readingTimer = setInterval(() => {
      state.readingSecondsToday++;
      const mins = Math.floor(state.readingSecondsToday / 60);
      if (mins >= 5 && state.lastStreakDate !== todayKey()) {
        state.streakDays = (state.streakDays || 0) + 1;
        state.lastStreakDate = todayKey();
        showToast(`🔥 ${state.streakDays}-day reading streak counted!`);
      } else if (mins >= 5 && state.streakDays === 0) {
        state.streakDays = 1;
        state.lastStreakDate = todayKey();
      }
      updateTimerBadge();
      if (state.readingSecondsToday % 10 === 0) saveState();
    }, 1000);
  }

  function stopReadingTimer() {
    if (readingTimer) {
      clearInterval(readingTimer);
      readingTimer = null;
    }
  }

  function updateTimerBadge() {
    const s = state.readingSecondsToday;
    const mm = Math.floor(s / 60);
    const ss = String(s % 60).padStart(2, '0');
    document.getElementById('live-timer-badge').textContent = `${mm}:${ss} read today`;
  }

  // ---------- Stats & Journal Modal ----------
  function renderStatsModal() {
    const books = allBooks();
    let finishedVols = 0;
    let totalChs = 0;
    let readChs = 0;
    let totalWords = 0;
    let readWords = 0;

    books.forEach((b) => {
      totalChs += b.chapters.length;
      const pr = state.progress[b.id];
      if (pr) readChs += (pr.completedChapters || []).length;
      if (calcBookCompletion(b) >= 100) finishedVols++;
      totalWords += bookWords(b);
      readWords += calcBookWordsRead(b);
    });

    document.getElementById('kpi-volumes').textContent = `${finishedVols} / ${books.length}`;
    document.getElementById('kpi-chapters').textContent = `${readChs} / ${totalChs}`;
    document.getElementById('kpi-words').textContent = readWords.toLocaleString();
    document.getElementById('kpi-words-sub').textContent = `WORDS OF ${totalWords.toLocaleString()}`;
    document.getElementById('kpi-streak-num').textContent =
      `${state.streakDays} ${state.streakDays === 1 ? 'DAY' : 'DAYS'}`;

    const minsToday = Math.floor(state.readingSecondsToday / 60);
    const streakPct = Math.min(100, Math.round((minsToday / 5) * 100));
    const counted = minsToday >= 5;
    const banner = document.getElementById('streak-banner');
    banner.classList.toggle('counted', counted);
    document.getElementById('streak-banner-text').textContent = counted
      ? "Today's streak counted!"
      : `${minsToday} / 5 min toward today's streak`;
    document.getElementById('streak-banner-pct').textContent = `${streakPct}%`;
    document.getElementById('streak-bar-fill').style.width = `${streakPct}%`;

    const goalPct = Math.min(100, Math.round((minsToday / state.dailyGoalMin) * 100));
    document.getElementById('goal-readout').textContent = `${minsToday} / ${state.dailyGoalMin} MIN`;
    document.getElementById('goal-bar-fill').style.width = `${goalPct}%`;
    document.querySelectorAll('.goal-pill').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.goal) === state.dailyGoalMin);
    });

    document.getElementById('volume-progress-list').innerHTML = books
      .map((b) => {
        const pct = calcBookCompletion(b);
        return `
          <div class="vp-row" data-stats-open="${b.id}">
            <div class="vp-top">
              <span>${b.number}. ${escapeHtml(b.shortTitle)}</span>
              <span class="vp-pct">${pct}%</span>
            </div>
            <div class="vp-track"><div class="vp-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join('');

    const jList = document.getElementById('journal-list');
    if (!state.journal.length) {
      jList.innerHTML = '<div class="journal-empty">No journal entries yet — save a favorite quote or reading thought above.</div>';
    } else {
      jList.innerHTML = state.journal
        .slice(0, 12)
        .map(
          (entry) => `
            <div class="journal-entry">
              <div>${escapeHtml(entry.text)}</div>
              <div class="journal-entry-meta">
                <span>${escapeHtml(entry.bookTitle || 'General')}</span>
                <span>${escapeHtml(entry.date)}</span>
              </div>
            </div>`
        )
        .join('');
    }
  }

  // ---------- ToC & Bookmarks Modal ----------
  function renderTocModal() {
    const book = getBook(state.activeBookId);
    const pr = getProgress(book.id);
    document.getElementById('toc-title').textContent = book.shortTitle.toUpperCase();
    document.getElementById('toc-list').innerHTML = book.chapters
      .map((ch, idx) => {
        const cur = idx === pr.chapterIdx;
        const done = (pr.completedChapters || []).includes(idx);
        return `
          <button class="toc-item ${cur ? 'current' : ''}" data-jump-chapter="${idx}">
            <span class="toc-item-title">${ch.roman || romanize(ch.number)}. ${escapeHtml(ch.title)}</span>
            <span class="toc-item-meta">${done ? '✓ Read' : `${Math.max(1, Math.round(chapterWords(ch) / WORDS_PER_MIN))}m`}</span>
          </button>
        `;
      })
      .join('');

    const bms = state.bookmarks.filter((b) => b.bookId === book.id);
    document.getElementById('toc-bookmarks').innerHTML = bms.length
      ? bms
          .map(
            (b) => `
              <button class="toc-item" data-jump-bm="${b.id}">
                <span class="toc-item-title">${escapeHtml(b.label)}</span>
                <span class="toc-item-meta">Page ${b.pageIdx + 1}</span>
              </button>`
          )
          .join('')
      : '<div class="journal-empty">Tap the bookmark ribbon while reading to save a spot.</div>';
  }

  // ---------- Procedural Cozy Web Audio Soundscapes ----------
  let audioCtx = null;
  let activeSoundNode = null;
  let masterGain = null;
  let currentSound = 'off';

  function stopSound() {
    if (activeSoundNode) {
      try { activeSoundNode.stop(); } catch {}
      try { activeSoundNode.disconnect(); } catch {}
      activeSoundNode = null;
    }
    currentSound = 'off';
    document.getElementById('audio-active-dot').classList.add('hidden');
  }

  function startSound(type) {
    stopSound();
    if (type === 'off') return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return showToast('Audio not supported in this browser.');
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const bufferSize = audioCtx.sampleRate * 3;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    // Pinkish filtered noise base for warm natural ambience
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      let sample = (b0 + b1 + b2 + white * 0.02) * 0.45;
      if (type === 'fire' && Math.random() < 0.0007) {
        sample += (Math.random() - 0.5) * 0.9; // gentle crackle
      }
      if (type === 'train') {
        const beat = Math.sin((i / audioCtx.sampleRate) * Math.PI * 2.2) > 0.72 ? 1.35 : 0.75;
        sample *= beat;
      }
      data[i] = sample;
    }

    const src = audioCtx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = type === 'rain' ? 'bandpass' : 'lowpass';
    filter.frequency.value = type === 'rain' ? 950 : type === 'fire' ? 420 : 190;
    filter.Q.value = type === 'rain' ? 0.6 : 0.9;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = (Number(document.getElementById('sound-volume').value) / 100) * 0.45;

    src.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(audioCtx.destination);
    src.start();
    activeSoundNode = src;
    currentSound = type;
    document.getElementById('audio-active-dot').classList.remove('hidden');
  }

  // ---------- Read Aloud (Web Speech API) ----------
  let ttsActive = false;
  function stopTTS() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    ttsActive = false;
    const btn = document.getElementById('btn-tts-toggle');
    if (btn) btn.textContent = '▶ Listen';
    const st = document.getElementById('tts-status');
    if (st) st.textContent = 'Listen to this chapter hands-free';
  }

  function toggleTTS() {
    if (!('speechSynthesis' in window)) {
      return showToast('Read-aloud is not supported in this browser.');
    }
    if (ttsActive) {
      stopTTS();
      return;
    }
    const book = getBook(state.activeBookId);
    const ch = book.chapters[getProgress(book.id).chapterIdx];
    const utter = new SpeechSynthesisUtterance(`${ch.title}. ${ch.paragraphs.join(' ')}`);
    utter.rate = 0.94;
    utter.onend = stopTTS;
    utter.onerror = stopTTS;
    window.speechSynthesis.speak(utter);
    ttsActive = true;
    document.getElementById('btn-tts-toggle').textContent = '■ Stop';
    document.getElementById('tts-status').textContent = `Reading "${ch.title}"…`;
  }

  // ---------- Client-side Book Importer (.txt, .md, .json, .epub) ----------
  const CUSTOM_SPINE_COLORS = ['#6E2E37', '#2B4E42', '#2E3B58', '#6B4926', '#463759', '#314933'];

  function splitTextIntoChapters(rawText, fallbackTitle) {
    const clean = rawText.replace(/\r\n/g, '\n').trim();
    const lines = clean.split('\n');
    const chapters = [];
    let curTitle = 'Chapter 1';
    let curParas = [];

    const flush = () => {
      const joined = curParas.filter((p) => p.trim().length > 0);
      if (joined.length) {
        chapters.push({
          id: `ch-${chapters.length + 1}`,
          number: chapters.length + 1,
          roman: romanize(chapters.length + 1),
          title: curTitle,
          spot: ['lantern', 'letter', 'castle', 'owl', 'moon', 'key', 'star'][chapters.length % 7],
          paragraphs: joined
        });
      }
      curParas = [];
    };

    const headingRe = /^(chapter\s+[\w\d-]+[:.\-\s]*.*|#{1,2}\s+.+)$/i;
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      if (headingRe.test(trimmed) && trimmed.length < 100 && (curParas.length > 0 || chapters.length > 0)) {
        flush();
        curTitle = trimmed.replace(/^#+\s*/, '');
      } else if (headingRe.test(trimmed) && curParas.length === 0 && chapters.length === 0) {
        curTitle = trimmed.replace(/^#+\s*/, '');
      } else {
        curParas.push(trimmed);
      }
    }
    flush();

    if (!chapters.length) {
      chapters.push({
        id: 'ch-1',
        number: 1,
        roman: 'I',
        title: fallbackTitle,
        spot: 'star',
        paragraphs: [clean || 'Empty chapter.']
      });
    }
    return chapters;
  }

  // Detect image MIME type from magic bytes (more reliable than filename extension)
  function detectImageMime(bytes, fallbackName = '') {
    if (bytes && bytes.length >= 4) {
      if (bytes[0] === 0xFF && bytes[1] === 0xD8) return 'image/jpeg';
      if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return 'image/png';
      if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return 'image/gif';
      if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) return 'image/webp';
    }
    if (/\.png$/i.test(fallbackName)) return 'image/png';
    if (/\.webp$/i.test(fallbackName)) return 'image/webp';
    if (/\.gif$/i.test(fallbackName)) return 'image/gif';
    return 'image/jpeg';
  }

  function bytesToDataUrl(bytes, mime) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(new Blob([bytes], { type: mime }));
    });
  }

  // Resize any cover image blob/file cleanly so it stays crisp and fast on phones
  function resizeImageToDataUrl(blobOrFile, maxW = 520, maxH = 780) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(blobOrFile);
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(1, maxW / (img.naturalWidth || img.width || maxW), maxH / (img.naturalHeight || img.height || maxH));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
          canvas.height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/jpeg', 0.84));
        } catch {
          URL.revokeObjectURL(url);
          const fr = new FileReader();
          fr.onload = () => resolve(typeof fr.result === 'string' ? fr.result : null);
          fr.onerror = () => resolve(null);
          fr.readAsDataURL(blobOrFile);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        // Fallback: store raw data URL directly if canvas decode fails (e.g. CMYK / progressive edge cases)
        const fr = new FileReader();
        fr.onload = () => resolve(typeof fr.result === 'string' ? fr.result : null);
        fr.onerror = () => resolve(null);
        fr.readAsDataURL(blobOrFile);
      };
      img.src = url;
    });
  }

  // Minimal zero-dependency ZIP/EPUB extractor using DecompressionStream (supports text + cover images)
  async function extractZipEntries(arrayBuffer) {
    const view = new DataView(arrayBuffer);
    const bytes = new Uint8Array(arrayBuffer);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('Invalid EPUB archive.');
    const totalEntries = view.getUint16(eocd + 10, true);
    let cdOffset = view.getUint32(eocd + 16, true);
    const decoder = new TextDecoder();
    const files = {};
    const binaries = {};

    for (let i = 0; i < totalEntries; i++) {
      if (cdOffset + 46 > bytes.length) break;
      if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localOff = view.getUint32(cdOffset + 42, true);
      const name = decoder.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen)).replace(/\\/g, '/');
      cdOffset += 46 + nameLen + extraLen + commentLen;

      if (name.endsWith('/')) continue;
      const isText = /\.(xml|opf|xhtml|html|htm|ncx|svg)$/i.test(name);
      const isImg = /\.(jpe?g|png|webp|gif)$/i.test(name);
      if (!isText && !isImg) continue;
      if (localOff + 30 > bytes.length) continue;

      const lNameLen = view.getUint16(localOff + 26, true);
      const lExtraLen = view.getUint16(localOff + 28, true);
      const dataStart = localOff + 30 + lNameLen + lExtraLen;
      const raw = bytes.subarray(dataStart, dataStart + compSize);

      let decodedBytes = null;
      try {
        if (method === 0) {
          decodedBytes = raw;
        } else if (method === 8 && typeof DecompressionStream !== 'undefined') {
          const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
          decodedBytes = new Uint8Array(await new Response(stream).arrayBuffer());
        }
      } catch {
        continue; // Skip single unreadable entry instead of failing entire book
      }
      if (!decodedBytes) continue;
      if (isText) files[name] = decoder.decode(decodedBytes);
      else binaries[name] = decodedBytes;
    }
    return { files, binaries };
  }

  function resolveZipPath(baseDir, href) {
    let cleanHref = (href || '').split('#')[0].split('?')[0].replace(/\\/g, '/');
    try { cleanHref = decodeURIComponent(cleanHref); } catch {}
    const parts = (baseDir + cleanHref).split('/');
    const out = [];
    for (const p of parts) {
      if (!p || p === '.') continue;
      if (p === '..') out.pop();
      else out.push(p);
    }
    return out.join('/');
  }

  function findZipKey(map, target) {
    if (!target) return null;
    if (map[target]) return target;
    const lower = target.toLowerCase();
    const keys = Object.keys(map);
    const exactCI = keys.find((k) => k.toLowerCase() === lower);
    if (exactCI) return exactCI;
    let decodedLower = lower;
    try { decodedLower = decodeURIComponent(lower); } catch {}
    const decMatch = keys.find((k) => {
      try { return decodeURIComponent(k).toLowerCase() === decodedLower; } catch { return false; }
    });
    if (decMatch) return decMatch;
    const base = target.split('/').pop().toLowerCase();
    return keys.find((k) => k.split('/').pop().toLowerCase() === base) || null;
  }

  function extractImageHrefFromXhtml(xhtmlText, xhtmlPath) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(xhtmlText, 'text/html');
      const dir = xhtmlPath.includes('/') ? xhtmlPath.slice(0, xhtmlPath.lastIndexOf('/') + 1) : '';
      const img = doc.querySelector('img[src]');
      if (img) return resolveZipPath(dir, img.getAttribute('src'));
      const svgImg = doc.querySelector('image');
      if (svgImg) {
        const href = svgImg.getAttribute('href') || svgImg.getAttribute('xlink:href') || svgImg.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
        if (href) return resolveZipPath(dir, href);
      }
      const match = xhtmlText.match(/(?:src|href)=["']([^"']+\.(?:jpe?g|png|webp|gif))["']/i);
      if (match) return resolveZipPath(dir, match[1]);
    } catch {}
    return null;
  }

  async function parseEpubFile(file) {
    const buf = await file.arrayBuffer();
    const { files, binaries } = await extractZipEntries(buf);
    const opfPath = Object.keys(files).find((k) => k.toLowerCase().endsWith('.opf'));
    const parser = new DOMParser();
    let title = file.name.replace(/\.epub$/i, '');
    let author = 'Imported Author';
    let spinePaths = [];
    let coverDataUrl = null;
    let coverKey = null;

    if (opfPath) {
      const opfDir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
      const doc = parser.parseFromString(files[opfPath], 'application/xml');
      const tEl = doc.getElementsByTagNameNS('*', 'title')[0];
      const aEl = doc.getElementsByTagNameNS('*', 'creator')[0];
      if (tEl && tEl.textContent.trim()) title = tEl.textContent.trim();
      if (aEl && aEl.textContent.trim()) author = aEl.textContent.trim();

      const items = Array.from(doc.getElementsByTagNameNS('*', 'item'));
      const manifest = {};
      const manifestMedia = {};
      const coverCandidates = [];

      // EPUB 2 <meta name="cover" content="id">
      const metaCover = Array.from(doc.getElementsByTagNameNS('*', 'meta')).find(
        (m) => (m.getAttribute('name') || '').toLowerCase() === 'cover'
      );
      const coverId = metaCover ? metaCover.getAttribute('content') : null;

      items.forEach((it) => {
        const id = it.getAttribute('id') || '';
        const href = it.getAttribute('href') || '';
        const media = (it.getAttribute('media-type') || '').toLowerCase();
        const props = (it.getAttribute('properties') || '').toLowerCase();
        const full = resolveZipPath(opfDir, href);
        manifest[id] = full;
        manifestMedia[id] = media;

        if (props.includes('cover-image')) coverCandidates.unshift(full);
        if (coverId && id === coverId) coverCandidates.push(full);
        if (media.startsWith('image/') && /cover/i.test(id + ' ' + href)) coverCandidates.push(full);
      });

      // EPUB 2 <guide><reference type="cover" href="...">
      Array.from(doc.getElementsByTagNameNS('*', 'reference')).forEach((ref) => {
        if ((ref.getAttribute('type') || '').toLowerCase().includes('cover')) {
          const refPath = resolveZipPath(opfDir, ref.getAttribute('href') || '');
          coverCandidates.push(refPath);
        }
      });

      // Also build spine list
      spinePaths = Array.from(doc.getElementsByTagNameNS('*', 'itemref'))
        .map((r) => findZipKey(files, manifest[r.getAttribute('idref')]))
        .filter(Boolean);

      // Check the very first spine page too (many EPUBs put the cover inside page 1)
      if (spinePaths[0] && /cover|title/i.test(spinePaths[0])) {
        coverCandidates.push(spinePaths[0]);
      }

      // Resolve candidates (direct image OR XHTML/SVG wrapper pointing to image)
      for (const cand of coverCandidates) {
        const bKey = findZipKey(binaries, cand);
        if (bKey) { coverKey = bKey; break; }
        const fKey = findZipKey(files, cand);
        if (fKey) {
          const nested = extractImageHrefFromXhtml(files[fKey], fKey);
          const nestedKey = findZipKey(binaries, nested);
          if (nestedKey) { coverKey = nestedKey; break; }
        }
      }

      // Fallback 1: check first spine page even if not named "cover"
      if (!coverKey && spinePaths[0]) {
        const nested = extractImageHrefFromXhtml(files[spinePaths[0]], spinePaths[0]);
        const nestedKey = findZipKey(binaries, nested);
        if (nestedKey) coverKey = nestedKey;
      }
    } else {
      spinePaths = Object.keys(files).filter((k) => /\.(xhtml|html|htm)$/i.test(k)).sort();
    }

    // Fallback 2: any image entry whose name contains "cover"
    if (!coverKey) {
      coverKey = Object.keys(binaries).find((k) => /cover/i.test(k)) || null;
    }

    // Fallback 3: largest image in the archive (> 12 KB) — catches unnamed cover artwork (e.g. Image0001.jpg)
    if (!coverKey) {
      let bestKey = null;
      let bestSize = 12000;
      for (const [k, data] of Object.entries(binaries)) {
        if (data && data.length > bestSize) {
          bestSize = data.length;
          bestKey = k;
        }
      }
      coverKey = bestKey;
    }

    if (coverKey && binaries[coverKey]) {
      const mime = detectImageMime(binaries[coverKey], coverKey);
      const blob = new Blob([binaries[coverKey]], { type: mime });
      coverDataUrl = await resizeImageToDataUrl(blob);
      if (!coverDataUrl) coverDataUrl = await bytesToDataUrl(binaries[coverKey], mime);
    }

    const chapters = [];
    spinePaths.forEach((p) => {
      const doc = parser.parseFromString(files[p], 'text/html');
      const paras = Array.from(doc.querySelectorAll('p'))
        .map((el) => el.textContent.trim())
        .filter((t) => t.length > 0);
      if (paras.length < 2) return;
      const h = doc.querySelector('h1, h2, h3');
      const chTitle = (h && h.textContent.trim()) || `Chapter ${chapters.length + 1}`;
      chapters.push({
        id: `epub-ch-${chapters.length + 1}`,
        number: chapters.length + 1,
        roman: romanize(chapters.length + 1),
        title: chTitle.slice(0, 80),
        spot: ['lantern', 'letter', 'castle', 'owl', 'moon', 'key', 'star'][chapters.length % 7],
        paragraphs: paras
      });
    });
    if (!chapters.length) throw new Error('No readable text chapters found inside this EPUB.');
    return { title, author, chapters, coverDataUrl };
  }

  async function handleBatchImport(fileList) {
    const files = Array.from(fileList || []).sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
    );
    if (!files.length) return;

    const status = document.getElementById('import-status');
    status.classList.remove('hidden', 'error');
    let added = 0;
    let coversFound = 0;
    let firstAddedId = null;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      status.textContent = `Importing ${i + 1} of ${files.length}: "${file.name}"…`;
      try {
        const ext = file.name.split('.').pop().toLowerCase();
        let title = file.name.replace(/\.[^.]+$/, '');
        let author = 'Personal Library';
        let chapters = [];
        let coverDataUrl = null;

        if (ext === 'epub') {
          const parsed = await parseEpubFile(file);
          title = parsed.title;
          author = parsed.author;
          chapters = parsed.chapters;
          coverDataUrl = parsed.coverDataUrl;
        } else if (ext === 'json') {
          const parsed = JSON.parse(await file.text());
          title = parsed.title || title;
          author = parsed.author || author;
          chapters = parsed.chapters || splitTextIntoChapters(JSON.stringify(parsed), title);
        } else {
          const txt = await file.text();
          chapters = splitTextIntoChapters(txt, title);
        }

        const existingCount = allBooks().length;
        const num = existingCount + 1;
        const color = CUSTOM_SPINE_COLORS[customBooksMem.length % CUSTOM_SPINE_COLORS.length];
        const book = {
          id: `custom-${Date.now()}-${i}`,
          number: num,
          roman: romanize(num),
          shortTitle: title.slice(0, 34),
          title,
          spineTitle: title.slice(0, 18).toUpperCase(),
          yearLabel: 'IMPORTED EDITION',
          author,
          cover: coverDataUrl,
          customCover: Boolean(coverDataUrl),
          spotSvg: 'star',
          coverTheme: { topColor: 'rgba(20,16,12,0.45)', titleColor: '#F6E0A0', accentColor: '#FFF', subColor: '#EFE4CC' },
          spineColor: color,
          spineHeight: 222 + (num % 3) * 12,
          spineWidth: 44 + (num % 3) * 4,
          custom: true,
          description: `Imported locally from ${file.name} (${chapters.length} chapter${chapters.length === 1 ? '' : 's'}).`,
          chapters
        };

        if (coverDataUrl) coversFound++;
        customBooksMem.push(book);
        await idbPutBook(book);
        state.offlineIds.push(book.id);
        if (!firstAddedId) firstAddedId = book.id;
        added++;
      } catch (err) {
        status.classList.add('error');
        status.textContent = `Could not import "${file.name}": ${err.message || 'Unsupported format.'}`;
        return;
      }
    }

    if (firstAddedId) {
      state.activeBookId = firstAddedId;
      state.selectedSpineId = firstAddedId;
    }
    saveState();
    renderLibrary();
    status.textContent = `✓ Added ${added} book${added === 1 ? '' : 's'} (${coversFound}/${added} cover${coversFound === 1 ? '' : 's'} extracted).`;
    showToast(`Imported ${added} book${added === 1 ? '' : 's'} ✓`);
  }

  // ---------- Edit Book Details & Cover Upload ----------
  let editingBookId = null;
  let editingCoverTemp = undefined; // undefined = unchanged, null = cleared, string = new dataUrl

  function refreshEditCoverPreview(book) {
    const previewBook = {
      ...book,
      cover: editingCoverTemp === undefined ? book.cover : editingCoverTemp,
      customCover: editingCoverTemp === undefined ? book.customCover : Boolean(editingCoverTemp),
      spineColor: document.getElementById('edit-spine-color').value || book.spineColor
    };
    document.getElementById('edit-cover-preview').innerHTML = renderJacketHTML(previewBook, 'mini');
    document.getElementById('btn-clear-cover').classList.toggle('hidden', !previewBook.cover);
  }

  function openEditBook(bookId) {
    const book = getBook(bookId);
    if (!book) return;
    editingBookId = book.id;
    editingCoverTemp = undefined;

    document.getElementById('edit-short-title').value = book.shortTitle || '';
    document.getElementById('edit-full-title').value = book.title || '';
    document.getElementById('edit-author').value = book.author || '';
    document.getElementById('edit-number').value = book.number || 1;
    document.getElementById('edit-spine-title').value = book.spineTitle || '';
    document.getElementById('edit-spine-color').value = book.spineColor || '#7A2024';
    document.querySelectorAll('.color-dot').forEach((d) => {
      d.classList.toggle('active', d.dataset.color.toLowerCase() === (book.spineColor || '').toLowerCase());
    });
    document.getElementById('btn-edit-delete').classList.toggle('hidden', !book.custom);
    refreshEditCoverPreview(book);
    document.getElementById('edit-book-modal').classList.remove('hidden');
  }

  // ---------- Modal Helpers ----------
  function openModal(id) {
    if (id === 'stats-modal') renderStatsModal();
    if (id === 'toc-modal') renderTocModal();
    if (id === 'import-modal') {
      document.getElementById('profile-name-input').value = state.profileName || '';
      document.getElementById('chk-hide-demo').checked = Boolean(state.hideDemoBooks);
      document.getElementById('import-status').classList.add('hidden');
    }
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  async function removeCustomBook(id) {
    customBooksMem = customBooksMem.filter((b) => b.id !== id);
    await idbDeleteBook(id);
    delete bookOverridesMem[id];
    await idbSaveOverrides(bookOverridesMem);
    state.offlineIds = state.offlineIds.filter((x) => x !== id);
    const remaining = allBooks();
    if (state.activeBookId === id) state.activeBookId = remaining[0] ? remaining[0].id : 'vol-1';
    if (state.selectedSpineId === id) state.selectedSpineId = remaining[0] ? remaining[0].id : 'vol-1';
    saveState();
    renderLibrary();
    showToast('Removed imported book.');
  }

  // ---------- Wire Event Listeners ----------
  function initEvents() {
    // Home actions
    document.getElementById('btn-resume').addEventListener('click', () => openBook(state.activeBookId));
    document.getElementById('btn-stats-pill').addEventListener('click', () => openModal('stats-modal'));
    document.getElementById('btn-view-stats').addEventListener('click', () => openModal('stats-modal'));
    document.getElementById('btn-audio-home').addEventListener('click', () => openModal('reader-settings-modal'));
    document.getElementById('btn-import-pill').addEventListener('click', () => openModal('import-modal'));
    document.getElementById('btn-more').addEventListener('click', () => openModal('import-modal'));
    document.getElementById('btn-profile').addEventListener('click', () => openModal('import-modal'));

    // Covers vs Spines toggle
    document.getElementById('toggle-covers').addEventListener('click', () => {
      state.viewMode = 'covers';
      saveState();
      renderLibrary();
    });
    document.getElementById('toggle-spines').addEventListener('click', () => {
      state.viewMode = 'spines';
      saveState();
      renderLibrary();
    });

    // Delegated click inside covers grid
    document.getElementById('covers-grid').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-book]');
      if (editBtn) {
        e.stopPropagation();
        openEditBook(editBtn.dataset.editBook);
        return;
      }
      const delBtn = e.target.closest('[data-delete-book]');
      if (delBtn) {
        e.stopPropagation();
        if (confirm('Remove this imported book from your library?')) {
          removeCustomBook(delBtn.dataset.deleteBook);
        }
        return;
      }
      const saveBtn = e.target.closest('[data-save-book]');
      if (saveBtn) {
        e.stopPropagation();
        const id = saveBtn.dataset.saveBook;
        if (state.offlineIds.includes(id)) {
          state.offlineIds = state.offlineIds.filter((x) => x !== id);
          showToast('Removed from offline shelf.');
        } else {
          state.offlineIds.push(id);
          showToast('Saved for offline reading ✓');
        }
        saveState();
        renderLibrary();
        return;
      }
      const card = e.target.closest('[data-open-book]');
      if (card) openBook(card.dataset.openBook);
    });

    // Spines selection
    document.getElementById('spines-row').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-spine]');
      if (!btn) return;
      state.selectedSpineId = btn.dataset.selectSpine;
      saveState();
      renderSpinesShelf(allBooks());
    });

    document.getElementById('btn-open-selected').addEventListener('click', () => {
      openBook(state.selectedSpineId);
    });
    document.getElementById('btn-edit-selected').addEventListener('click', () => {
      openEditBook(state.selectedSpineId);
    });

    // Reader controls
    document.getElementById('btn-reader-back').addEventListener('click', closeReader);
    document.getElementById('btn-reader-menu').addEventListener('click', () => openModal('reader-settings-modal'));
    document.getElementById('btn-reader-toc').addEventListener('click', () => openModal('toc-modal'));
    document.getElementById('tap-prev').addEventListener('click', () => stepPage(-1));
    document.getElementById('tap-next').addEventListener('click', () => stepPage(1));
    document.getElementById('btn-prev-page').addEventListener('click', () => stepPage(-1));
    document.getElementById('btn-next-page').addEventListener('click', () => stepPage(1));
    document.getElementById('btn-next-chapter').addEventListener('click', () => {
      const pr = getProgress(state.activeBookId);
      const book = getBook(state.activeBookId);
      if (pr.chapterIdx < book.chapters.length - 1) {
        pr.chapterIdx++;
        pr.pageIdx = 0;
        renderReaderPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    document.getElementById('btn-finish-book').addEventListener('click', closeReader);

    // Bookmark toggle
    document.getElementById('btn-reader-bookmark').addEventListener('click', () => {
      const book = getBook(state.activeBookId);
      const pr = getProgress(book.id);
      const ch = book.chapters[pr.chapterIdx];
      const key = `${book.id}:${pr.chapterIdx}:${pr.pageIdx}`;
      const existing = state.bookmarks.findIndex((b) => b.key === key);
      if (existing >= 0) {
        state.bookmarks.splice(existing, 1);
        showToast('Bookmark removed');
      } else {
        state.bookmarks.unshift({
          id: `bm-${Date.now()}`,
          key,
          bookId: book.id,
          chapterIdx: pr.chapterIdx,
          pageIdx: pr.pageIdx,
          label: `Ch. ${ch.number}: ${ch.title}`
        });
        showToast('Page bookmarked ✓');
      }
      saveState();
      renderReaderPage();
    });

    // Keyboard pagination
    window.addEventListener('keydown', (e) => {
      if (!document.getElementById('reader-view').classList.contains('active')) return;
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' || e.key === ' ') stepPage(1);
      if (e.key === 'ArrowLeft') stepPage(-1);
      if (e.key === 'Escape') closeReader();
    });

    // Swipe pagination on mobile
    let touchX = null;
    document.getElementById('reader-stage').addEventListener('touchstart', (e) => {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    document.getElementById('reader-stage').addEventListener('touchend', (e) => {
      if (touchX === null || state.readerMode === 'scroll') return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 56) stepPage(dx < 0 ? 1 : -1);
    }, { passive: true });

    // Modal backdrop & close buttons
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.classList.add('hidden');
      });
    });

    // Stats goals
    document.querySelectorAll('.goal-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.dailyGoalMin = Number(btn.dataset.goal);
        saveState();
        renderStatsModal();
      });
    });

    document.getElementById('volume-progress-list').addEventListener('click', (e) => {
      const row = e.target.closest('[data-stats-open]');
      if (!row) return;
      closeModal('stats-modal');
      openBook(row.dataset.statsOpen);
    });

    document.getElementById('btn-log-minute').addEventListener('click', () => {
      state.readingSecondsToday += 60;
      const mins = Math.floor(state.readingSecondsToday / 60);
      if (mins >= 5 && state.streakDays === 0) {
        state.streakDays = 1;
        state.lastStreakDate = todayKey();
      }
      saveState();
      renderStatsModal();
      renderLibrary();
      updateTimerBadge();
    });

    document.getElementById('journal-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('journal-input');
      const text = input.value.trim();
      if (!text) return;
      const b = getBook(state.activeBookId);
      state.journal.unshift({
        id: `j-${Date.now()}`,
        text,
        bookTitle: b.shortTitle,
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
      });
      input.value = '';
      saveState();
      renderStatsModal();
    });

    // Typography & Themes
    document.querySelectorAll('.theme-swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readerTheme = btn.dataset.theme;
        saveState();
        applyReaderTheme();
      });
    });
    document.querySelectorAll('.mode-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readerMode = btn.dataset.mode;
        saveState();
        applyReaderTheme();
        if (document.getElementById('reader-view').classList.contains('active')) renderReaderPage();
      });
    });
    document.getElementById('btn-font-dec').addEventListener('click', () => {
      state.readerFontSize = Math.max(15, state.readerFontSize - 1);
      saveState();
      applyReaderTheme();
      if (document.getElementById('reader-view').classList.contains('active')) renderReaderPage();
    });
    document.getElementById('btn-font-inc').addEventListener('click', () => {
      state.readerFontSize = Math.min(25, state.readerFontSize + 1);
      saveState();
      applyReaderTheme();
      if (document.getElementById('reader-view').classList.contains('active')) renderReaderPage();
    });

    // Soundscape
    document.querySelectorAll('.sound-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sound-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        startSound(btn.dataset.sound);
      });
    });
    document.getElementById('sound-volume').addEventListener('input', (e) => {
      if (masterGain) masterGain.gain.value = (Number(e.target.value) / 100) * 0.45;
    });
    document.getElementById('btn-tts-toggle').addEventListener('click', toggleTTS);

    // ToC navigation
    document.getElementById('toc-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-chapter]');
      if (!btn) return;
      closeModal('toc-modal');
      openBook(state.activeBookId, Number(btn.dataset.jumpChapter), 0);
    });
    document.getElementById('toc-bookmarks').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-bm]');
      if (!btn) return;
      const bm = state.bookmarks.find((b) => b.id === btn.dataset.jumpBm);
      if (bm) {
        closeModal('toc-modal');
        openBook(bm.bookId, bm.chapterIdx, bm.pageIdx);
      }
    });

    // Batch multi-file importer
    const fileInput = document.getElementById('import-file-input');
    const dz = document.getElementById('import-dropzone');
    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length) handleBatchImport(e.target.files);
      fileInput.value = '';
    });
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files.length) handleBatchImport(e.dataTransfer.files);
    });

    // Hide demo series switch
    document.getElementById('chk-hide-demo').addEventListener('change', (e) => {
      state.hideDemoBooks = e.target.checked;
      saveState();
      renderLibrary();
      showToast(state.hideDemoBooks ? 'Showing only your imported books.' : 'Demo series shown.');
    });

    // Edit book modal handlers
    document.getElementById('edit-cover-input').addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f || !editingBookId) return;
      const dataUrl = await resizeImageToDataUrl(f);
      if (dataUrl) {
        editingCoverTemp = dataUrl;
        refreshEditCoverPreview(getBook(editingBookId));
      }
      e.target.value = '';
    });

    document.getElementById('btn-clear-cover').addEventListener('click', () => {
      if (!editingBookId) return;
      editingCoverTemp = null;
      refreshEditCoverPreview(getBook(editingBookId));
    });

    document.querySelectorAll('.color-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const col = dot.dataset.color;
        document.getElementById('edit-spine-color').value = col;
        document.querySelectorAll('.color-dot').forEach((d) => d.classList.toggle('active', d === dot));
        if (editingBookId) refreshEditCoverPreview(getBook(editingBookId));
      });
    });

    document.getElementById('edit-spine-color').addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase();
      document.querySelectorAll('.color-dot').forEach((d) => d.classList.toggle('active', d.dataset.color.toLowerCase() === val));
      if (editingBookId) refreshEditCoverPreview(getBook(editingBookId));
    });

    document.getElementById('edit-book-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!editingBookId) return;
      const book = getBook(editingBookId);
      const num = Math.max(1, Number(document.getElementById('edit-number').value) || book.number || 1);
      const patch = {
        shortTitle: document.getElementById('edit-short-title').value.trim() || book.shortTitle,
        title: document.getElementById('edit-full-title').value.trim() || book.title,
        author: document.getElementById('edit-author').value.trim() || book.author,
        number: num,
        roman: romanize(num),
        spineTitle: (document.getElementById('edit-spine-title').value.trim() || book.shortTitle).toUpperCase(),
        spineColor: document.getElementById('edit-spine-color').value || book.spineColor
      };
      if (editingCoverTemp !== undefined) {
        patch.cover = editingCoverTemp;
        patch.customCover = Boolean(editingCoverTemp);
      }

      if (book.custom) {
        const idx = customBooksMem.findIndex((b) => b.id === book.id);
        if (idx >= 0) {
          customBooksMem[idx] = { ...customBooksMem[idx], ...patch };
          await idbPutBook(customBooksMem[idx]);
        }
      } else {
        bookOverridesMem[book.id] = { ...(bookOverridesMem[book.id] || {}), ...patch };
        await idbSaveOverrides(bookOverridesMem);
      }

      closeModal('edit-book-modal');
      renderLibrary();
      showToast('Book details saved ✓');
    });

    document.getElementById('btn-edit-delete').addEventListener('click', async () => {
      if (!editingBookId) return;
      if (!confirm('Remove this imported book from your library?')) return;
      const id = editingBookId;
      closeModal('edit-book-modal');
      await removeCustomBook(id);
    });

    // Profile update & reset
    document.getElementById('btn-save-profile').addEventListener('click', () => {
      const name = document.getElementById('profile-name-input').value.trim();
      if (name) {
        state.profileName = name;
        saveState();
        renderLibrary();
        showToast(`Welcome, ${name}!`);
      }
    });
    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      if (!confirm('Reset all reading progress, streaks, bookmarks, and notes?')) return;
      const keepHide = state.hideDemoBooks;
      state = defaultState();
      state.hideDemoBooks = keepHide;
      saveState();
      closeModal('import-modal');
      renderLibrary();
      showToast('Progress reset.');
    });
  }

  // ---------- Bootstrap ----------
  initEvents();
  renderLibrary();
  applyReaderTheme();

  // Load large imported books & cover overrides from IndexedDB asynchronously
  (async () => {
    try {
      const legacy = [...customBooksMem];
      const storedBooks = await idbGetAllBooks();
      if (legacy.length) {
        for (const b of legacy) {
          if (!storedBooks.some((sb) => sb.id === b.id)) {
            await idbPutBook(b);
            storedBooks.push(b);
          }
        }
        saveState(); // clear legacy copy from localStorage
      }
      customBooksMem = storedBooks;
      bookOverridesMem = await idbLoadOverrides();
      renderLibrary();
    } catch {}
  })();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
