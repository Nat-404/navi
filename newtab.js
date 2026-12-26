/* ═══════════════════════════════════════════
   LumiList — New Tab Script
   ═══════════════════════════════════════════ */

// ── Spotify config — set your Client ID in config.local.js (see config.example.js) ──
const SPOTIFY_CLIENT_ID = globalThis.NAVI_CONFIG?.spotifyClientId || '';
const SPOTIFY_SCOPES = 'user-read-currently-playing user-read-playback-state user-modify-playback-state';

// ── Wallpaper library ──
const WALLPAPERS = {
  Nature: [
    { id:'n1',  url:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85', label:'Alpine Peak' },
    { id:'n2',  url:'https://images.unsplash.com/photo-1475113548492-d5eb45c59386?w=1920&q=85', label:'Deep Forest' },
    { id:'n3',  url:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1920&q=85', label:'Desert Dunes' },
    { id:'n4',  url:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1920&q=85', label:'Ocean Wave' },
    { id:'n5',  url:'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1920&q=85', label:'Wildflowers' },
    { id:'n6',  url:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=85', label:'Aerial Lake' },
    { id:'n7',  url:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=85', label:'Forest Path' },
    { id:'n8',  url:'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=85', label:'Foggy Hills' },
    { id:'n9',  url:'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1920&q=85', label:'Waterfall' },
    { id:'n10', url:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1920&q=85', label:'Autumn Forest' },
    { id:'n11', url:'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1920&q=85', label:'Mountain Lake' },
    { id:'n12', url:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=85', label:'Sunset Valley' },
  ],
  Space: [
    { id:'s1', url:'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=85', label:'Milky Way' },
    { id:'s2', url:'https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?w=1920&q=85', label:'Aurora' },
    { id:'s3', url:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=85', label:'Galaxy' },
    { id:'s4', url:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=85', label:'Earth from Space' },
    { id:'s5', url:'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920&q=85', label:'Northern Lights' },
    { id:'s6', url:'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=1920&q=85', label:'Star Trails' },
    { id:'s7', url:'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=1920&q=85', label:'Nebula' },
    { id:'s8', url:'https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=1920&q=85', label:'Moon Surface' },
  ],
  City: [
    { id:'c1', url:'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=85', label:'City Skyline' },
    { id:'c2', url:'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&q=85', label:'Tokyo Lights' },
    { id:'c3', url:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=85', label:'NYC Night' },
    { id:'c4', url:'https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=1920&q=85', label:'Paris Sunset' },
    { id:'c5', url:'https://images.unsplash.com/photo-1514565131-fce0801e6139?w=1920&q=85', label:'Night Bridge' },
    { id:'c6', url:'https://images.unsplash.com/photo-1502175353174-a7a70e73b362?w=1920&q=85', label:'Urban Fog' },
    { id:'c7', url:'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1920&q=85', label:'City Rain' },
    { id:'c8', url:'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1920&q=85', label:'Hong Kong' },
  ],
  Abstract: [
    { id:'a1', url:'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&q=85', label:'Gradient Flow' },
    { id:'a2', url:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=85', label:'Color Waves' },
    { id:'a3', url:'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?w=1920&q=85', label:'Neon Smoke' },
    { id:'a4', url:'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=1920&q=85', label:'Dark Matter' },
    { id:'a5', url:'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1920&q=85', label:'Liquid Metal' },
    { id:'a6', url:'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1920&q=85', label:'Purple Haze' },
    { id:'a7', url:'https://images.unsplash.com/photo-1507908708918-778587c9e563?w=1920&q=85', label:'Crystal Blue' },
    { id:'a8', url:'https://images.unsplash.com/photo-1488628176578-4ffd5fdbc900?w=1920&q=85', label:'Geometric Dark' },
  ],
  Minimal: [
    { id:'m1', url:'https://images.unsplash.com/photo-1528460033278-a6ba57020470?w=1920&q=85', label:'Snow White' },
    { id:'m2', url:'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1920&q=85', label:'Morning Mist' },
    { id:'m3', url:'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=1920&q=85', label:'Grey Mountains' },
    { id:'m4', url:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85', label:'Sand Shore' },
    { id:'m5', url:'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1920&q=85', label:'Calm Lake' },
    { id:'m6', url:'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=1920&q=85', label:'Concrete Gray' },
    { id:'m7', url:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=85', label:'Snowy Peak' },
    { id:'m8', url:'https://images.unsplash.com/photo-1506260408121-e353d10b87c7?w=1920&q=85', label:'Dark Valley' },
  ],
};

// ── State ──
let state = {
  pages: [],
  activePageId: null,
  wallpaper: WALLPAPERS.Nature[0].url,
  showClock: true,
  hasImportedBookmarks: false,
  todos: [],
  todoCollapsed: false,
  spotifyToken: null,
  spotifyTokenExpiry: 0,
  spotifyCollapsed: false,
};

let editingLink = null;
let editingBoard = null;
let ctxTarget = null;
let activeWpCategory = 'Nature';

// ── Storage ──
function save() {
  const { wallpaper, ...rest } = state;
  chrome.storage.local.set({ lumilist_state: rest, lumilist_wp: wallpaper });
}

// Returns true if this is the very first run (state was empty)
async function load() {
  return new Promise(resolve => {
    chrome.storage.local.get(['lumilist_state', 'lumilist_wp'], res => {
      if (res.lumilist_state) {
        state = { ...state, ...res.lumilist_state };
        if (res.lumilist_wp) state.wallpaper = res.lumilist_wp;
        resolve(false);
      } else {
        initDefaultState();
        resolve(true); // first run
      }
    });
  });
}

function initDefaultState() {
  const pageId = uid();
  state = {
    pages: [{
      id: pageId,
      name: 'Home',
      boards: [{ id: uid(), name: 'Quick links', links: [] }],
    }],
    activePageId: pageId,
    wallpaper: WALLPAPERS.Nature[0].url,
    showClock: true,
    todos: [],
    todoCollapsed: false,
  };
}

// ── Auto-import Chrome bookmarks (first run only) ──
function autoImportBookmarks() {
  return new Promise(resolve => {
    chrome.bookmarks.getTree(tree => {
      const page = getActivePage();
      const colors = ['#6C63FF','#FF6584','#43D9AD','#FF9F43','#54A0FF'];
      let imported = 0;

      function walk(nodes, boardId) {
        nodes.forEach(node => {
          if (node.url) {
            page.boards.find(b => b.id === boardId)?.links.push({
              id: uid(), title: node.title || node.url, url: node.url,
            });
            imported++;
          } else if (node.children) {
            if (node.title && !['0','1','2'].includes(node.id)) {
              const existing = page.boards.find(b => b.name === node.title);
              const bid = existing ? existing.id : uid();
              if (!existing) {
                const i = page.boards.length;
                const cols = Math.max(1, Math.floor((window.innerWidth - 48) / 280));
                page.boards.push({
                  id: bid, name: node.title, links: [],
                  x: 24 + (i % cols) * 280,
                  y: 24 + Math.floor(i / cols) * 240,
                });
              }
              walk(node.children, bid);
            } else {
              walk(node.children, boardId || page.boards[0]?.id);
            }
          }
        });
      }

      walk(tree, page.boards[0]?.id);
      state.hasImportedBookmarks = true;
      save();
      resolve(imported);
    });
  });
}

function uid() { return Math.random().toString(36).slice(2, 10); }

// ── Getters ──
function getActivePage() { return state.pages.find(p => p.id === state.activePageId) || state.pages[0]; }
function getBoard(boardId) { return getActivePage()?.boards.find(b => b.id === boardId); }
function getFaviconUrl(url) {
  try { return `https://www.google.com/s2/favicons?sz=32&domain_url=${encodeURIComponent(new URL(url).origin)}`; }
  catch { return ''; }
}


// ── Render ──
function render() { renderBackground(); renderPages(); renderBoards(); renderClock(); renderTodo(); renderSpotifyWidget(); }

function renderBackground() {
  document.getElementById('bg-layer').style.backgroundImage =
    state.wallpaper ? `url('${CSS.escape ? state.wallpaper : state.wallpaper}')` : '';
  document.getElementById('bg-layer').style.backgroundImage =
    state.wallpaper ? `url("${state.wallpaper.replace(/"/g, '\\"')}")` : '';
}

function renderClock() {
  document.getElementById('clock-widget').style.display = state.showClock ? '' : 'none';
}

function renderPages() {
  const list = document.getElementById('pages-list');
  list.innerHTML = '';
  state.pages.forEach(page => {
    const btn = document.createElement('button');
    btn.className = 'page-tab' + (page.id === state.activePageId ? ' active' : '');
    btn.textContent = page.name;
    btn.dataset.pageId = page.id;
    btn.addEventListener('click', () => {
      state.activePageId = page.id; save(); renderPages(); renderBoards();
    });
    btn.addEventListener('dblclick', () => {
      const name = prompt('Rename page:', page.name);
      if (name !== null) { page.name = name.trim() || page.name; save(); renderPages(); }
    });
    btn.addEventListener('contextmenu', e => showCtxMenu(e, { type: 'page', pageId: page.id }));
    list.appendChild(btn);
  });
}

function updateColWidth() {
  const gap = 6;
  const outerPad = 24;
  const totalCols = 5; // 4 board columns + 1 todo
  const colW = Math.floor((window.innerWidth - 2 * outerPad - (totalCols - 1) * gap) / totalCols);
  document.documentElement.style.setProperty('--col-w', colW + 'px');
}

function renderBoards() {
  const container = document.getElementById('boards-container');
  container.innerHTML = '';
  const page = getActivePage();
  if (!page) return;

  if (page.boards.length === 0) {
    container.innerHTML = `<div class="empty-state"><strong>No boards yet</strong>Click "+ Board" in the top bar to get started.</div>`;
    return;
  }

  const numCols = 4; // 4 board columns + 1 todo column = 5 equal columns

  // Assign col=0 to any board that doesn't have one yet
  let dirty = false;
  page.boards.forEach(board => {
    if (board.col === undefined) { board.col = 0; dirty = true; }
  });
  if (dirty) save();

  // Group boards by column (clamped to available cols), preserving page.boards order within each col
  const columns = Array.from({ length: numCols }, () => []);
  page.boards.forEach(board => {
    columns[Math.min(board.col, numCols - 1)].push(board);
  });

  columns.forEach((colBoards, colIdx) => {
    const colEl = document.createElement('div');
    colEl.className = 'board-column';
    colEl.dataset.colIdx = colIdx;
    colBoards.forEach(board => colEl.appendChild(buildBoardEl(board)));

    // Permanent drop zone at the bottom of every column
    const endZone = document.createElement('div');
    endZone.className = 'col-end-zone';
    colEl.appendChild(endZone);

    setupColumnDrop(colEl, colIdx);
    container.appendChild(colEl);
  });
}

function buildBoardEl(board) {
  const el = document.createElement('div');
  el.className = 'board';
  el.dataset.boardId = board.id;

  if (board.userHeight) {
    el.style.height = board.userHeight + 'px';
    el.classList.add('has-height');
  }

  el.innerHTML = `
    <div class="board-header">
      <span class="board-title">${escHtml(board.name)}</span>
      <button class="board-menu-btn" title="Options">⋯</button>
    </div>
    <div class="board-links"></div>
    <button class="board-add-btn">＋ Add link</button>
    <div class="board-resize-handle" title="Drag to resize"></div>
  `;

  const linksEl = el.querySelector('.board-links');
  board.links.forEach(link => linksEl.appendChild(buildLinkEl(link, board.id)));

  el.querySelector('.board-add-btn').addEventListener('click', () => openAddLinkModal(board.id));
  el.querySelector('.board-menu-btn').addEventListener('click', e => {
    e.stopPropagation();
    showCtxMenu(e, { type: 'board', pageId: state.activePageId, boardId: board.id });
  });

  setupBoardResize(el, board);
  setupBoardDragOrder(el, board);
  return el;
}

// ── Board reorder drag ──
function setupBoardDragOrder(el, board) {
  const header = el.querySelector('.board-header');
  header.draggable = true;

  header.addEventListener('dragstart', e => {
    if (e.target.closest('.board-menu-btn')) { e.preventDefault(); return; }
    e.dataTransfer.setData('application/navi-board', board.id);
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => el.classList.add('board-dragging'), 0);
  });

  header.addEventListener('dragend', () => {
    el.classList.remove('board-dragging');
    clearBoardDropIndicators();
  });

  el.addEventListener('dragover', e => {
    if (!e.dataTransfer.types.includes('application/navi-board')) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    // Only update if target changed, to avoid flicker
    const rect = el.getBoundingClientRect();
    const above = e.clientY < rect.top + rect.height / 2;
    const already = above ? el.classList.contains('drop-above') : el.classList.contains('drop-below');
    if (!already) {
      clearBoardDropIndicators();
      el.classList.add(above ? 'drop-above' : 'drop-below');
    }
  });

  el.addEventListener('dragleave', e => {
    // Only clear when truly leaving the board (not entering a child element)
    if (e.relatedTarget && el.contains(e.relatedTarget)) return;
    el.classList.remove('drop-above', 'drop-below');
  });

  el.addEventListener('drop', e => {
    e.stopPropagation(); // prevent column drop handler from also firing
    const srcId = e.dataTransfer.getData('application/navi-board');
    el.classList.remove('drop-above', 'drop-below');
    if (!srcId || srcId === board.id) return;
    e.preventDefault();

    const page = getActivePage();
    const srcIdx = page.boards.findIndex(b => b.id === srcId);
    if (srcIdx === -1) return;

    const mid = el.getBoundingClientRect().top + el.offsetHeight / 2;
    const insertBefore = e.clientY < mid;

    // Move to destination column
    page.boards[srcIdx].col = board.col;

    const [moved] = page.boards.splice(srcIdx, 1);
    const newDst = page.boards.findIndex(b => b.id === board.id);
    page.boards.splice(insertBefore ? newDst : newDst + 1, 0, moved);

    save();
    renderBoards();
  });
}

function clearBoardDropIndicators() {
  document.querySelectorAll('.board.drop-above, .board.drop-below')
    .forEach(b => b.classList.remove('drop-above', 'drop-below'));
}

// Drop target for the column end-zone (append to end of column)
function setupColumnDrop(colEl, colIdx) {
  const isBoard = el => !!el.closest('.board');

  colEl.addEventListener('dragover', e => {
    if (!e.dataTransfer.types.includes('application/navi-board')) return;
    e.preventDefault();
    if (isBoard(e.target)) {
      colEl.classList.remove('col-drop-target');
    } else {
      clearBoardDropIndicators();
      colEl.classList.add('col-drop-target');
    }
  });

  colEl.addEventListener('dragleave', e => {
    if (!colEl.contains(e.relatedTarget)) colEl.classList.remove('col-drop-target');
  });

  colEl.addEventListener('drop', e => {
    colEl.classList.remove('col-drop-target');
    if (isBoard(e.target)) return; // board's own drop handler takes it
    const srcId = e.dataTransfer.getData('application/navi-board');
    if (!srcId) return;
    e.preventDefault();

    const page = getActivePage();
    const srcIdx = page.boards.findIndex(b => b.id === srcId);
    if (srcIdx === -1) return;

    // Find the last board already in this column to insert just after it
    const lastInCol = [...page.boards]
      .map((b, i) => ({ b, i }))
      .filter(({ b }) => b.id !== srcId && b.col === colIdx)
      .at(-1);

    const [moved] = page.boards.splice(srcIdx, 1);
    moved.col = colIdx;

    if (lastInCol) {
      // Re-find index after splice
      const afterIdx = page.boards.findIndex(b => b.id === lastInCol.b.id);
      page.boards.splice(afterIdx + 1, 0, moved);
    } else {
      page.boards.push(moved);
    }

    save();
    renderBoards();
  });
}

function setupBoardResize(el, board) {
  const handle = el.querySelector('.board-resize-handle');
  handle.addEventListener('mousedown', e => {
    e.preventDefault();
    e.stopPropagation();
    const startY = e.clientY;
    const startH = el.offsetHeight;
    document.body.style.cursor = 'ns-resize';

    function onMove(ev) {
      const newH = Math.max(100, startH + (ev.clientY - startY));
      board.userHeight = newH;
      el.style.height = newH + 'px';
      el.classList.add('has-height');
    }

    function onUp() {
      document.body.style.cursor = '';
      save();
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });
}


function buildLinkEl(link, boardId) {
  const el = document.createElement('a');
  el.className = 'link-item';
  el.href = link.url;
  el.target = '_self';
  el.dataset.linkId = link.id;
  el.draggable = true;
  const favicon = link.url ? getFaviconUrl(link.url) : '';
  el.innerHTML = `
    <span class="link-drag-handle">⠿</span>
    ${favicon ? `<img class="link-favicon" src="${favicon}" alt="" onerror="this.style.display='none'" />` : ''}
    <span class="link-name">${escHtml(link.title || link.url)}</span>
  `;
  el.addEventListener('contextmenu', e => {
    e.preventDefault();
    showCtxMenu(e, { type: 'link', pageId: state.activePageId, boardId, linkId: link.id });
  });
  el.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ boardId, linkId: link.id }));
    el.classList.add('dragging');
  });
  el.addEventListener('dragend', () => el.classList.remove('dragging'));
  return el;
}

// ── Clock ──
function updateClock() {
  const now = new Date();
  document.getElementById('clock-time').textContent =
    `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('clock-date').textContent =
    `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}

// ── Modals ──
function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function closeAllModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
  document.getElementById('search-overlay').classList.add('hidden');
}

// ── Link modal ──
function openAddLinkModal(boardId, link = null) {
  editingLink = link ? { boardId, linkId: link.id } : { boardId, linkId: null };
  document.getElementById('modal-link-title').textContent = link ? 'Edit link' : 'Add a link';
  document.getElementById('link-title-input').value = link?.title || '';
  document.getElementById('link-url-input').value = link?.url || '';
  const sel = document.getElementById('link-board-select');
  sel.innerHTML = '';
  getActivePage().boards.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b.id; opt.textContent = b.name;
    if (b.id === boardId) opt.selected = true;
    sel.appendChild(opt);
  });
  openModal('modal-link');
  document.getElementById('link-title-input').focus();
}

function saveLink() {
  const title = document.getElementById('link-title-input').value.trim();
  const url = document.getElementById('link-url-input').value.trim();
  const boardId = document.getElementById('link-board-select').value;
  if (!url) return;
  const page = getActivePage();
  if (editingLink.linkId) {
    page.boards.forEach(b => {
      const idx = b.links.findIndex(l => l.id === editingLink.linkId);
      if (idx !== -1) {
        if (b.id !== boardId) {
          const [link] = b.links.splice(idx, 1);
          link.title = title || url; link.url = url;
          page.boards.find(bb => bb.id === boardId)?.links.push(link);
        } else { b.links[idx].title = title || url; b.links[idx].url = url; }
      }
    });
  } else {
    page.boards.find(b => b.id === boardId)?.links.push({ id: uid(), title: title || url, url });
  }
  save(); renderBoards(); closeModal('modal-link'); editingLink = null;
}

// ── Board modal (create only) ──
function openBoardModal() {
  editingBoard = null;
  document.getElementById('modal-board-title').textContent = 'New board';
  document.getElementById('board-name-input').value = '';
  openModal('modal-board');
  document.getElementById('board-name-input').focus();
}

function saveBoard() {
  const name = document.getElementById('board-name-input').value.trim() || 'Board';
  const page = getActivePage();
  // Place new board near top-left with slight offset from existing ones
  // x and y will be set in renderBoards
  page.boards.push({ id: uid(), name, links: [] });
  save(); renderBoards(); closeModal('modal-board');
}

// ── Wallpaper modal ──
function openWallpaperModal() {
  renderWpCategories();
  renderWpGrid(activeWpCategory);
  document.getElementById('custom-wallpaper-input').value = '';
  document.getElementById('wallpaper-file-input').value = '';
  openModal('modal-wallpaper');
}

function renderWpCategories() {
  const cont = document.getElementById('wallpaper-categories');
  cont.innerHTML = '';
  Object.keys(WALLPAPERS).forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'wp-cat-btn' + (cat === activeWpCategory ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => { activeWpCategory = cat; renderWpCategories(); renderWpGrid(cat); });
    cont.appendChild(btn);
  });
}

function renderWpGrid(category) {
  const grid = document.getElementById('wallpaper-grid');
  grid.innerHTML = '';
  (WALLPAPERS[category] || []).forEach(w => {
    const div = document.createElement('div');
    div.className = 'wallpaper-thumb' + (state.wallpaper === w.url ? ' active' : '');
    div.style.backgroundImage = `url('${w.url}')`;
    div.title = w.label;
    div.addEventListener('click', () => applyWallpaper(w.url));
    grid.appendChild(div);
  });
}

function applyWallpaper(url) {
  state.wallpaper = url;
  renderBackground(); save();
  document.querySelectorAll('.wallpaper-thumb').forEach(t => {
    t.classList.toggle('active', t.style.backgroundImage.includes(url));
  });
}

// ── Search overlay ──
function openSearch() {
  document.getElementById('search-overlay').classList.remove('hidden');
  document.getElementById('search-overlay-input').value = '';
  renderSearchResults('');
  document.getElementById('search-overlay-input').focus();
}

function renderSearchResults(q) {
  const container = document.getElementById('search-results');
  container.innerHTML = '';
  q = q.toLowerCase().trim();
  const results = [];
  state.pages.forEach(page => {
    page.boards.forEach(board => {
      board.links.forEach(link => {
        if (!q || link.title.toLowerCase().includes(q) || link.url.toLowerCase().includes(q)) {
          results.push({ link, boardName: board.name });
        }
      });
    });
  });
  if (results.length === 0) {
    container.innerHTML = `<div class="search-empty">${q ? 'No results found.' : 'Start typing to search your links…'}</div>`;
    return;
  }
  results.slice(0, 30).forEach(({ link, boardName }) => {
    const a = document.createElement('a');
    a.className = 'search-result-item';
    a.href = link.url; a.target = '_self';
    const favicon = getFaviconUrl(link.url);
    a.innerHTML = `
      ${favicon ? `<img class="link-favicon" src="${favicon}" alt="" onerror="this.style.display='none'" />` : ''}
      <div class="search-result-info">
        <span class="search-result-title">${escHtml(link.title || link.url)}</span>
        <span class="search-result-url">${escHtml(link.url)}</span>
      </div>
      <span class="search-result-board">${escHtml(boardName)}</span>
    `;
    a.addEventListener('click', () => document.getElementById('search-overlay').classList.add('hidden'));
    container.appendChild(a);
  });
}

// ── Settings ──
function openSettings() {
  document.getElementById('setting-clock').checked = state.showClock;
  openModal('modal-settings');
}

// ── Incognito ──
function openIncognito() {
  chrome.windows.create({ incognito: true }, () => {
    if (chrome.runtime.lastError) {
      alert('Enable LumiList in Incognito mode first:\nChrome → Extensions → LumiList → Allow in Incognito.');
    }
  });
}

// ── Page management ──
function addPage() {
  const name = prompt('Page name:', 'New page');
  if (!name) return;
  const page = { id: uid(), name: name.trim() || 'Page', boards: [] };
  state.pages.push(page);
  state.activePageId = page.id;
  save(); render();
}

function deletePage(pageId) {
  if (state.pages.length <= 1) { alert('You need at least one page.'); return; }
  if (!confirm('Delete this page and all its boards?')) return;
  state.pages = state.pages.filter(p => p.id !== pageId);
  if (state.activePageId === pageId) state.activePageId = state.pages[0].id;
  save(); render();
}

// ── Import Chrome bookmarks ──
function importBookmarks() {
  chrome.bookmarks.getTree(tree => {
    const page = getActivePage();
    let imported = 0;
    const colors = ['#6C63FF','#FF6584','#43D9AD','#FF9F43','#54A0FF'];
    function walk(nodes, boardId) {
      nodes.forEach(node => {
        if (node.url) {
          page.boards.find(b => b.id === boardId)?.links.push({ id: uid(), title: node.title || node.url, url: node.url });
          imported++;
        } else if (node.children) {
          if (node.title && !['0','1','2'].includes(node.id)) {
            const existing = page.boards.find(b => b.name === node.title);
            const bid = existing ? existing.id : uid();
            if (!existing) {
              const i = page.boards.length;
              const cols = Math.max(1, Math.floor((window.innerWidth - 48) / 280));
              page.boards.push({ id: bid, name: node.title, links: [],
                x: 24 + (i % cols) * 280, y: 24 + Math.floor(i / cols) * 240 });
            }
            walk(node.children, bid);
          } else {
            walk(node.children, boardId || page.boards[0]?.id);
          }
        }
      });
    }
    walk(tree, page.boards[0]?.id);
    save(); renderBoards(); closeModal('modal-settings');
    alert(`Imported ${imported} bookmarks.`);
  });
}

// ── Context menu ──
function showCtxMenu(e, target) {
  e.preventDefault();
  ctxTarget = target;
  const menu = document.getElementById('context-menu');
  const renameItem = document.getElementById('ctx-rename');
  const editItem   = document.getElementById('ctx-edit');

  if (target.type === 'board') {
    renameItem.classList.remove('hidden'); // "Rename"
    editItem.classList.add('hidden');       // no "Edit" for boards
  } else if (target.type === 'link') {
    renameItem.classList.add('hidden');
    editItem.classList.remove('hidden');    // "Edit" for links
    editItem.textContent = 'Edit';
  } else if (target.type === 'page') {
    renameItem.classList.remove('hidden');
    editItem.classList.add('hidden');
  }

  menu.classList.remove('hidden');
  menu.style.left = Math.min(e.clientX, window.innerWidth - 160) + 'px';
  menu.style.top  = Math.min(e.clientY, window.innerHeight - 90) + 'px';
}

function hideCtxMenu() {
  document.getElementById('context-menu').classList.add('hidden');
  ctxTarget = null;
}

// ── To-do widget ──
function renderTodo() {
  const widget = document.getElementById('todo-widget');
  widget.classList.toggle('collapsed', !!state.todoCollapsed);
  document.getElementById('todo-collapse-btn').textContent = state.todoCollapsed ? '+' : '−';
  renderTodoList();
}

function renderTodoList() {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';

  state.todos.forEach(todo => {
    const item = document.createElement('div');
    item.className = 'todo-item' + (todo.done ? ' done' : '');
    item.dataset.id = todo.id;

    item.innerHTML = `
      <div class="todo-checkbox" title="${todo.done ? 'Mark undone' : 'Mark done'}">
        <svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2.5" width="10" height="10">
          <polyline points="2 6 5 9 10 3"/>
        </svg>
      </div>
      <span class="todo-text">${escHtml(todo.text)}</span>
      <button class="todo-delete-btn" title="Delete">✕</button>
    `;

    item.querySelector('.todo-checkbox').addEventListener('click', () => {
      todo.done = !todo.done;
      save();
      renderTodoList();
      updateTodoBadge();
    });

    item.querySelector('.todo-delete-btn').addEventListener('click', () => {
      state.todos = state.todos.filter(t => t.id !== todo.id);
      save();
      renderTodoList();
      updateTodoBadge();
    });

    list.appendChild(item);
  });

  updateTodoBadge();
}

function updateTodoBadge() {
  const remaining = state.todos.filter(t => !t.done).length;
  const badge = document.getElementById('todo-count-badge');
  badge.textContent = remaining;
  badge.classList.toggle('visible', remaining > 0);
}

function addTodo() {
  const input = document.getElementById('todo-input');
  const text = input.value.trim();
  if (!text) return;
  state.todos.push({ id: uid(), text, done: false });
  input.value = '';
  save();
  renderTodoList();
}


// ── Link drag & drop between boards ──
function setupLinkDragDrop() {
  const container = document.getElementById('boards-container');
  container.addEventListener('dragover', e => {
    if (!e.dataTransfer.types.includes('text/plain')) return; // board drag — ignore
    e.preventDefault();
    e.target.closest('.board-links')?.classList.add('drag-over');
  });
  container.addEventListener('dragleave', e => e.target.closest('.board-links')?.classList.remove('drag-over'));
  container.addEventListener('drop', e => {
    const targetBoard = e.target.closest('.board');
    if (!targetBoard) return;
    targetBoard.querySelector('.board-links')?.classList.remove('drag-over');
    const data = JSON.parse(e.dataTransfer.getData('text/plain') || '{}');
    if (!data.boardId || !data.linkId) return;
    e.preventDefault();
    const destBoardId = targetBoard.dataset.boardId;
    if (data.boardId === destBoardId) return;
    const page = getActivePage();
    const srcBoard = page.boards.find(b => b.id === data.boardId);
    const dstBoard = page.boards.find(b => b.id === destBoardId);
    if (!srcBoard || !dstBoard) return;
    const idx = srcBoard.links.findIndex(l => l.id === data.linkId);
    if (idx === -1) return;
    const [link] = srcBoard.links.splice(idx, 1);
    dstBoard.links.push(link);
    save(); renderBoards();
  });
}

// ── Util ──
function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// Remove duplicate links within boards (keeps first occurrence)
function dedupLinks() {
  let removedCount = 0;
  state.pages.forEach(page => {
    page.boards.forEach(board => {
      const seen = new Set();
      const originalLength = board.links.length;
      board.links = board.links.filter(link => {
        const key = link.url.toLowerCase() + '|' + (link.title || '').toLowerCase();
        if (seen.has(key)) {
          removedCount++;
          return false; // duplicate, remove it
        }
        seen.add(key);
        return true; // keep first occurrence
      });
    });
  });
  
  if (removedCount > 0) {
    save();
    renderBoards();
    alert(`Removed ${removedCount} duplicate link(s).`);
  } else {
    alert('No duplicates found.');
  }
}

// ── Spotify ──

function spotifyBase64url(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

async function spotifyLogin() {
  if (!SPOTIFY_CLIENT_ID) {
    alert('Copie config.example.js en config.local.js et mets-y ton Client ID Spotify.');
    return;
  }
  console.log('[Spotify] spotifyLogin appelé');
  console.log('[Spotify] chrome.identity disponible :', typeof chrome !== 'undefined' && !!chrome.identity);
  if (!chrome.identity || !chrome.identity.launchWebAuthFlow) {
    alert('chrome.identity non disponible.\nRecharge l\'extension dans chrome://extensions puis réessaie.');
    return;
  }
  const verifier = spotifyBase64url(crypto.getRandomValues(new Uint8Array(64)));
  const challenge = spotifyBase64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  const redirectUrl = chrome.identity.getRedirectURL();

  console.log('[Spotify] Redirect URI utilisée :', redirectUrl);

  const authUrl = new URL('https://accounts.spotify.com/authorize');
  authUrl.searchParams.set('client_id', SPOTIFY_CLIENT_ID);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('redirect_uri', redirectUrl);
  authUrl.searchParams.set('scope', SPOTIFY_SCOPES);
  authUrl.searchParams.set('code_challenge_method', 'S256');
  authUrl.searchParams.set('code_challenge', challenge);

  chrome.identity.launchWebAuthFlow({ url: authUrl.toString(), interactive: true }, async (responseUrl) => {
    if (chrome.runtime.lastError) {
      console.error('[Spotify] Auth error:', chrome.runtime.lastError.message);
      alert('Erreur Spotify : ' + chrome.runtime.lastError.message + '\n\nRedirect URI utilisée : ' + redirectUrl + '\n\nVérifie que cette URI est bien dans ton app Spotify Dashboard.');
      return;
    }
    if (!responseUrl) { console.warn('[Spotify] Pas de responseUrl'); return; }

    const code = new URL(responseUrl).searchParams.get('code');
    if (!code) { console.warn('[Spotify] Pas de code dans la réponse:', responseUrl); return; }

    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUrl,
        client_id: SPOTIFY_CLIENT_ID,
        code_verifier: verifier,
      }),
    });
    const data = await res.json();
    console.log('[Spotify] Token response:', data);
    if (data.access_token) {
      state.spotifyToken = data.access_token;
      state.spotifyTokenExpiry = Date.now() + (data.expires_in - 60) * 1000;
      save();
      renderSpotifyWidget(); // hide auth button immediately
      fetchAndRenderSpotify();
      startSpotifyPolling();
    } else {
      alert('Spotify : échec du token — ' + JSON.stringify(data));
    }
  });
}

let _spotifyData = null;
let _spotifyFetchedAt = 0;  // Date.now() when last fetch completed

async function spotifyApiFetch(path, method = 'GET') {
  if (!state.spotifyToken || Date.now() > state.spotifyTokenExpiry) {
    state.spotifyToken = null; save(); _spotifyData = null; renderSpotifyWidget(); return null;
  }
  const res = await fetch('https://api.spotify.com/v1' + path, {
    method,
    headers: { Authorization: 'Bearer ' + state.spotifyToken },
  });
  if (res.status === 401) { state.spotifyToken = null; save(); _spotifyData = null; renderSpotifyWidget(); return null; }
  if (res.status === 204 || res.status === 202) return {};
  if (!res.ok) return null;
  return res.json().catch(() => null);
}

async function fetchAndRenderSpotify() {
  if (!state.spotifyToken) { renderSpotifyWidget(); return; }
  const [track, queue] = await Promise.all([
    spotifyApiFetch('/me/player/currently-playing'),
    spotifyApiFetch('/me/player/queue'),
  ]);
  _spotifyData = { track, queue };
  _spotifyFetchedAt = Date.now();
  renderSpotifyWidget();
}

function renderSpotifyWidget() {
  const authView   = document.getElementById('spotify-auth-view');
  const playerView = document.getElementById('spotify-player-view');
  const idleView   = document.getElementById('spotify-idle-view');
  const widget     = document.getElementById('spotify-widget');

  widget.classList.toggle('collapsed', !!state.spotifyCollapsed);
  document.getElementById('spotify-collapse-btn').textContent = state.spotifyCollapsed ? '+' : '−';

  if (!state.spotifyToken) {
    authView.hidden = false; playerView.hidden = true; idleView.hidden = true; return;
  }

  const data = _spotifyData?.track;
  if (!data || !data.item) {
    authView.hidden = true; playerView.hidden = true; idleView.hidden = false; return;
  }

  authView.hidden = true; idleView.hidden = true; playerView.hidden = false;

  const item   = data.item;
  const art    = item.album?.images?.[0]?.url || '';
  const name   = item.name || '—';
  const artist = item.artists?.map(a => a.name).join(', ') || '—';
  const pct    = data.progress_ms && item.duration_ms ? (data.progress_ms / item.duration_ms * 100).toFixed(1) : 0;
  const fmtMs  = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; };

  document.getElementById('spotify-art').src = art;
  document.getElementById('spotify-track-name').textContent = name;
  document.getElementById('spotify-artist-name').textContent = artist;
  document.getElementById('spotify-progress-fill').style.width = pct + '%';
  document.getElementById('spotify-elapsed').textContent  = fmtMs(data.progress_ms || 0);
  document.getElementById('spotify-duration').textContent = fmtMs(item.duration_ms || 0);

  document.getElementById('spotify-pause-icon').hidden = !data.is_playing;
  document.getElementById('spotify-play-icon').hidden  = !!data.is_playing;

  // Queue — next 3 tracks
  const queueList = document.getElementById('spotify-queue-list');
  const upcoming  = _spotifyData?.queue?.queue?.slice(0, 3) || [];
  if (upcoming.length === 0) {
    document.getElementById('spotify-queue').hidden = true;
    return;
  }
  document.getElementById('spotify-queue').hidden = false;
  queueList.innerHTML = upcoming.map((t, i) => {
    const thumb  = t.album?.images?.[2]?.url || t.album?.images?.[0]?.url || '';
    const tName  = escHtml(t.name || '—');
    const tArtist = escHtml(t.artists?.map(a => a.name).join(', ') || '—');
    return `<div class="spotify-queue-item">
      <span class="spotify-queue-num">${i + 1}</span>
      <img class="spotify-queue-thumb" src="${escHtml(thumb)}" alt="" />
      <div class="spotify-queue-info">
        <span class="spotify-queue-track">${tName}</span>
        <span class="spotify-queue-artist">${tArtist}</span>
      </div>
    </div>`;
  }).join('');
}

async function spotifyPlayPause() {
  const isPlaying = _spotifyData?.track?.is_playing;
  await spotifyApiFetch(isPlaying ? '/me/player/pause' : '/me/player/play', 'PUT');
  setTimeout(fetchAndRenderSpotify, 300);
}

async function spotifyNext() {
  await spotifyApiFetch('/me/player/next', 'POST');
  setTimeout(fetchAndRenderSpotify, 600);
}

async function spotifyPrev() {
  await spotifyApiFetch('/me/player/previous', 'POST');
  setTimeout(fetchAndRenderSpotify, 600);
}

let _spotifyPollInterval = null;
function startSpotifyPolling() {
  if (_spotifyPollInterval) clearInterval(_spotifyPollInterval);
  if (!state.spotifyToken) return;
  _spotifyPollInterval = setInterval(fetchAndRenderSpotify, 5000);
}

// Tick every second to update elapsed time locally between API fetches
setInterval(() => {
  const data = _spotifyData?.track;
  if (!data?.item || !data.is_playing) return;
  const elapsed = document.getElementById('spotify-elapsed');
  const fill    = document.getElementById('spotify-progress-fill');
  if (!elapsed) return;
  const fmtMs = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; };
  const progressMs = (data.progress_ms || 0) + (Date.now() - _spotifyFetchedAt);
  const capped     = Math.min(progressMs, data.item.duration_ms || progressMs);
  elapsed.textContent = fmtMs(capped);
  if (data.item.duration_ms) fill.style.width = (capped / data.item.duration_ms * 100).toFixed(1) + '%';
}, 1000);

// ── News ticker ──
async function fetchNews() {
  try {
    const res = await fetch('https://feeds.bbci.co.uk/news/world/rss.xml');
    const text = await res.text();
    const xml = new DOMParser().parseFromString(text, 'application/xml');
    const items = Array.from(xml.querySelectorAll('item')).slice(0, 18);
    return items.map(item => ({
      title: item.querySelector('title')?.textContent?.trim() || '',
      url:   item.querySelector('link')?.nextSibling?.nodeValue?.trim()
             || item.querySelector('guid')?.textContent?.trim()
             || '#',
    })).filter(i => i.title);
  } catch (e) {
    return [];
  }
}

function buildTicker(items) {
  const inner = document.getElementById('news-ticker-inner');
  if (!inner) return;
  inner.innerHTML = '';

  if (!items.length) {
    const span = document.createElement('span');
    span.className = 'ticker-item';
    span.textContent = 'Actualités indisponibles';
    inner.appendChild(span);
    return;
  }

  // Build one set of nodes, then duplicate for seamless loop
  function makeSet() {
    const frag = document.createDocumentFragment();
    items.forEach((item, i) => {
      if (i > 0) {
        const sep = document.createElement('span');
        sep.className = 'ticker-sep';
        sep.textContent = '◆';
        frag.appendChild(sep);
      }
      const a = document.createElement('a');
      a.className = 'ticker-item';
      a.href = item.url;
      a.target = '_self';
      a.textContent = item.title;
      frag.appendChild(a);
    });
    // trailing separator before the loop restarts
    const sep = document.createElement('span');
    sep.className = 'ticker-sep';
    sep.textContent = '◆';
    frag.appendChild(sep);
    return frag;
  }

  inner.appendChild(makeSet());
  inner.appendChild(makeSet()); // duplicate → enables seamless -50% loop

  // Adjust speed proportionally to total text length (~0.12s per char)
  const totalChars = items.reduce((n, i) => n + i.title.length, 0);
  inner.style.animationDuration = Math.max(30, totalChars * 0.12) + 's';
}

async function startNewsRefresh() {
  buildTicker(await fetchNews());
  setInterval(async () => buildTicker(await fetchNews()), 15 * 60 * 1000);
}

// ── Privacy blur ──
let blurActive = false;

function toggleBlur() {
  blurActive = !blurActive;
  document.getElementById('boards-container').classList.toggle('privacy-blur', blurActive);
  document.getElementById('todo-widget').classList.toggle('privacy-blur-item', blurActive);
  document.getElementById('spotify-widget').classList.toggle('privacy-blur-item', blurActive);
  document.getElementById('btn-blur').classList.toggle('active', blurActive);
}

// ── Event wiring ──
function wireEvents() {
  // Nav
  document.getElementById('btn-new-page').addEventListener('click', addPage);
  document.getElementById('btn-new-board-nav').addEventListener('click', openBoardModal);

  // Bottom-left
  document.getElementById('btn-wallpaper').addEventListener('click', openWallpaperModal);

  // Bottom-right FABs
  document.getElementById('btn-blur').addEventListener('click', toggleBlur);
  document.getElementById('btn-incognito').addEventListener('click', openIncognito);
  document.getElementById('btn-search').addEventListener('click', openSearch);
  document.getElementById('btn-settings').addEventListener('click', openSettings);

  // Search overlay
  document.getElementById('search-overlay-input').addEventListener('input', e => renderSearchResults(e.target.value));
  document.getElementById('search-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('search-overlay'))
      document.getElementById('search-overlay').classList.add('hidden');
  });

  // Link modal
  document.getElementById('btn-save-link').addEventListener('click', saveLink);
  document.getElementById('link-url-input').addEventListener('keydown', e => { if (e.key === 'Enter') saveLink(); });

  // Board modal
  document.getElementById('btn-save-board').addEventListener('click', saveBoard);
  document.getElementById('board-name-input').addEventListener('keydown', e => { if (e.key === 'Enter') saveBoard(); });

  // Wallpaper – URL
  document.getElementById('btn-apply-custom-wallpaper').addEventListener('click', () => {
    const url = document.getElementById('custom-wallpaper-input').value.trim();
    if (url) applyWallpaper(url);
  });
  // Wallpaper – local file upload
  document.getElementById('wallpaper-file-input').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      applyWallpaper(ev.target.result);
      closeAllModals();
    };
    reader.readAsDataURL(file);
  });

  // Settings
  document.getElementById('setting-clock').addEventListener('change', e => {
    state.showClock = e.target.checked; save(); renderClock();
  });
  document.getElementById('btn-import-bookmarks').addEventListener('click', importBookmarks);
  document.getElementById('btn-dedup').addEventListener('click', dedupLinks);

  // To-do widget
  document.getElementById('todo-add-btn').addEventListener('click', addTodo);
  document.getElementById('todo-input').addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });
  document.getElementById('todo-collapse-btn').addEventListener('click', () => {
    state.todoCollapsed = !state.todoCollapsed;
    save(); renderTodo();
  });

  // Spotify widget
  document.getElementById('spotify-login-btn').addEventListener('click', spotifyLogin);
  document.getElementById('spotify-playpause').addEventListener('click', spotifyPlayPause);
  document.getElementById('spotify-prev').addEventListener('click', spotifyPrev);
  document.getElementById('spotify-next').addEventListener('click', spotifyNext);
  document.getElementById('spotify-collapse-btn').addEventListener('click', () => {
    state.spotifyCollapsed = !state.spotifyCollapsed;
    save(); renderSpotifyWidget();
    if (!state.spotifyCollapsed) fetchAndRenderSpotify();
  });

  // Modal close
  document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', closeAllModals));
  document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeAllModals(); }));

  // Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { 
      closeAllModals(); 
      hideCtxMenu(); 
    }
    // Ctrl+B to add new board
    if (e.key === 'b' && e.ctrlKey) {
      e.preventDefault();
      openBoardModal();
    }
  });

  // Context menu – Rename (boards & pages)
  document.getElementById('ctx-rename').addEventListener('click', () => {
    if (!ctxTarget) return;
    if (ctxTarget.type === 'board') {
      const board = getBoard(ctxTarget.boardId);
      if (board) {
        const name = prompt('Rename board:', board.name);
        if (name !== null) { board.name = name.trim() || board.name; save(); renderBoards(); }
      }
    } else if (ctxTarget.type === 'page') {
      const page = state.pages.find(p => p.id === ctxTarget.pageId);
      if (page) {
        const name = prompt('Rename page:', page.name);
        if (name !== null) { page.name = name.trim() || page.name; save(); renderPages(); }
      }
    }
    hideCtxMenu();
  });

  // Context menu – Edit (links only)
  document.getElementById('ctx-edit').addEventListener('click', () => {
    if (!ctxTarget) return;
    if (ctxTarget.type === 'link') {
      const link = getBoard(ctxTarget.boardId)?.links.find(l => l.id === ctxTarget.linkId);
      if (link) openAddLinkModal(ctxTarget.boardId, link);
    }
    hideCtxMenu();
  });

  // Context menu – Delete
  document.getElementById('ctx-delete').addEventListener('click', () => {
    if (!ctxTarget) return;
    if (ctxTarget.type === 'link') {
      const board = getBoard(ctxTarget.boardId);
      if (board) board.links = board.links.filter(l => l.id !== ctxTarget.linkId);
      save(); renderBoards();
    } else if (ctxTarget.type === 'board') {
      if (!confirm('Delete this board and all its links?')) { hideCtxMenu(); return; }
      const page = getActivePage();
      page.boards = page.boards.filter(b => b.id !== ctxTarget.boardId);
      save(); renderBoards();
    } else if (ctxTarget.type === 'page') {
      deletePage(ctxTarget.pageId);
    }
    hideCtxMenu();
  });

  // Click outside context menu
  document.addEventListener('click', e => {
    if (!document.getElementById('context-menu').contains(e.target)) hideCtxMenu();
  });

  setupLinkDragDrop();
}

// ── Init ──
async function init() {
  const isFirstRun = await load();
  if (!state.activePageId && state.pages.length > 0) state.activePageId = state.pages[0].id;

  updateColWidth();
  window.addEventListener('resize', () => { updateColWidth(); renderBoards(); });

  wireEvents();
  render();
  updateClock();
  setInterval(updateClock, 10000);
  startNewsRefresh();
  fetchAndRenderSpotify();
  startSpotifyPolling();

  // Auto-import Chrome bookmarks on first run - DISABLED per user request
  // Only import manually via settings
  // if (isFirstRun || !state.hasImportedBookmarks) {
  //   const count = await autoImportBookmarks();
  //   if (count > 0) renderBoards();
  // }
}

init();
