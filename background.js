/* ═══════════════════════════════════════════
   LumiList — Background Service Worker
   Handles Cmd+B quick-save from any webpage
   ═══════════════════════════════════════════ */

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action !== 'quickSave') return;

  chrome.storage.local.get('lumilist_state', res => {
    const state = res.lumilist_state;

    if (!state || !state.pages || !state.pages.length) {
      sendResponse({ ok: false, error: 'No LumiList state found.' });
      return;
    }

    const activePage =
      state.pages.find(p => p.id === state.activePageId) || state.pages[0];

    // Target the board named "quick links" (case-insensitive), or the first board
    const board =
      activePage.boards.find(b => b.name.toLowerCase().includes('quick')) ||
      activePage.boards[0];

    if (!board) {
      sendResponse({ ok: false, error: 'No board found.' });
      return;
    }

    // Avoid duplicates
    const alreadyExists = board.links.some(l => l.url === msg.url);
    if (alreadyExists) {
      sendResponse({ ok: false, duplicate: true, boardName: board.name });
      return;
    }

    const newLink = {
      id: Math.random().toString(36).slice(2, 10),
      title: msg.title || msg.url,
      url: msg.url,
    };
    board.links.push(newLink);

    chrome.storage.local.set({ lumilist_state: state }, () => {
      sendResponse({ ok: true, boardName: board.name });
    });
  });

  return true; // keep channel open for async sendResponse
});
