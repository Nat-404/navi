/* ═══════════════════════════════════════════
   Navi — Content Script
   Cmd+B (Mac) / Ctrl+B (Win/Linux) saves the
   current page directly to storage — no
   background worker needed (avoids MV3 sleep).
   ═══════════════════════════════════════════ */

document.addEventListener('keydown', e => {
  const isMac = /mac/i.test(navigator.platform);
  const trigger = isMac ? (e.metaKey && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'b')
                        : (e.ctrlKey && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'b');
  if (!trigger) return;

  // Don't intercept when typing in a field
  const active = document.activeElement;
  if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) return;

  e.preventDefault();
  e.stopImmediatePropagation();

  const url   = location.href;
  const title = document.title || url;

  chrome.storage.local.get('lumilist_state', res => {
    const state = res.lumilist_state;

    if (!state || !state.pages || !state.pages.length) {
      showToast('⚠️ Open a new tab first to set up Navi.', 'error');
      return;
    }

    const activePage =
      state.pages.find(p => p.id === state.activePageId) || state.pages[0];

    // Target board named "quick" (case-insensitive), fallback to first board
    const board =
      activePage.boards.find(b => b.name.toLowerCase().includes('quick')) ||
      activePage.boards[0];

    if (!board) {
      showToast('⚠️ No board found in Navi.', 'error');
      return;
    }

    // Duplicate check
    if (board.links.some(l => l.url === url)) {
      showToast(`Already in "${board.name}"`, 'warn');
      return;
    }

    board.links.push({
      id: Math.random().toString(36).slice(2, 10),
      title,
      url,
    });

    chrome.storage.local.set({ lumilist_state: state }, () => {
      showToast(`✦ Saved to "${board.name}"`, 'success');
    });
  });
}, true); // capture phase — runs before page handlers

// ── Toast ──
function showToast(message, type = 'success') {
  document.getElementById('__navi_toast__')?.remove();

  const colors = {
    success: 'rgba(108,99,255,0.96)',
    warn:    'rgba(255,159,67,0.96)',
    error:   'rgba(255,107,107,0.96)',
  };

  const el = document.createElement('div');
  el.id = '__navi_toast__';
  el.style.cssText = `
    all: initial;
    position: fixed !important;
    bottom: 28px !important;
    left: 50% !important;
    transform: translateX(-50%) translateY(12px) !important;
    background: ${colors[type]} !important;
    color: #fff !important;
    padding: 10px 22px !important;
    border-radius: 30px !important;
    font-family: 'Segoe UI', system-ui, sans-serif !important;
    font-size: 14px !important;
    font-weight: 500 !important;
    border: 1px solid rgba(255,255,255,0.25) !important;
    box-shadow: 0 4px 24px rgba(0,0,0,0.35) !important;
    z-index: 2147483647 !important;
    pointer-events: none !important;
    opacity: 0 !important;
    transition: opacity 0.2s ease, transform 0.2s ease !important;
    white-space: nowrap !important;
  `;
  el.textContent = message;
  document.documentElement.appendChild(el);

  requestAnimationFrame(() => {
    el.style.setProperty('opacity', '1', 'important');
    el.style.setProperty('transform', 'translateX(-50%) translateY(0)', 'important');
  });

  setTimeout(() => {
    el.style.setProperty('opacity', '0', 'important');
    el.style.setProperty('transform', 'translateX(-50%) translateY(8px)', 'important');
    setTimeout(() => el.remove(), 300);
  }, 2500);
}
