// ── Board data ─────────────────────────────────────────────
const BOARDS = [
  { id: 'esp32-s3-devkitc-1', name: 'ESP32-S3 DevKitC-1', color: '#5c1a8c', pin: '#c77dff', image: 'asset/ESP32-S3_DevKitC-1_pinlayout_v1.1.jpg' },
  { id: 'esp32-wroom-32',     name: 'ESP32-WROOM-32',      color: '#023e8a', pin: '#90e0ef', image: 'asset/esp32_devkitC_v4_pinlayout.png' },
];

// ── DOM refs ───────────────────────────────────────────────
const boardListEl  = document.getElementById('boardList');
const boardSearchEl = document.getElementById('boardSearch');
const noResultsEl  = document.getElementById('noResults');
const themeToggleEl = document.getElementById('themeToggle');
const moonIconEl   = document.getElementById('moonIcon');
const sunIconEl    = document.getElementById('sunIcon');
const renderAreaEl = document.getElementById('renderArea');

let activeId = 'esp32-s3-devkitc-1';

// ── Board thumbnail SVG ────────────────────────────────────
function thumbnailSVG(color, pin, w = 46, h = 30) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 46 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="46" height="30" rx="4" fill="${color}"/>
    <rect x="1" y="10" width="4" height="10" rx="1" fill="${pin}" opacity="0.65"/>
    <rect x="16" y="8" width="14" height="14" rx="2" fill="${pin}" opacity="0.2"/>
    <rect x="19" y="11" width="8" height="8" rx="1.5" fill="${pin}" opacity="0.28"/>
    <rect x="8"  y="10.5" width="4" height="1.5" rx="0.75" fill="${pin}" opacity="0.45"/>
    <rect x="8"  y="14"   width="4" height="1.5" rx="0.75" fill="${pin}" opacity="0.45"/>
    <rect x="8"  y="18"   width="4" height="1.5" rx="0.75" fill="${pin}" opacity="0.45"/>
    <rect x="34" y="10.5" width="4" height="1.5" rx="0.75" fill="${pin}" opacity="0.45"/>
    <rect x="34" y="14"   width="4" height="1.5" rx="0.75" fill="${pin}" opacity="0.45"/>
    <rect x="34" y="18"   width="4" height="1.5" rx="0.75" fill="${pin}" opacity="0.45"/>
  </svg>`;
}

// ── Render board list ──────────────────────────────────────
function renderBoards(query = '') {
  const q = query.trim().toLowerCase();
  const filtered = q
    ? BOARDS.filter(b => b.name.toLowerCase().includes(q))
    : BOARDS;

  boardListEl.innerHTML = '';

  if (filtered.length === 0) {
    noResultsEl.style.display = 'block';
    return;
  }
  noResultsEl.style.display = 'none';

  filtered.forEach(board => {
    const li = document.createElement('li');
    li.className = 'board-item' + (activeId === board.id ? ' active' : '');
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', String(activeId === board.id));
    li.dataset.id = board.id;

    li.innerHTML = `
      <span class="board-thumbnail">${thumbnailSVG(board.color, board.pin)}</span>
      <span class="board-name">${board.name}</span>
    `;

    li.addEventListener('click', () => selectBoard(board.id));
    boardListEl.appendChild(li);
  });
}

// ── Select board ───────────────────────────────────────────
function selectBoard(id) {
  activeId = id;
  renderBoards(boardSearchEl.value);

  const board = BOARDS.find(b => b.id === id);
  if (!board) return;

  if (board.image) {
    renderAreaEl.innerHTML = `
      <div class="board-pinout">
        <img src="${board.image}" alt="${board.name} pinout" class="pinout-image" />
      </div>
      <p class="pinout-attribution">Pinout diagram &copy; Espressif Systems, from official documentation</p>
    `;
    return;
  }

  renderAreaEl.innerHTML = `
    <div class="board-selected">
      <div class="selected-thumb">${thumbnailSVG(board.color, board.pin, 110, 72)}</div>
      <p class="selected-name">${board.name}</p>
      <p class="selected-hint">
        Pinout diagram for <strong>${board.name}</strong> will be rendered here.
      </p>
      <span class="coming-soon-badge">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        Pinout coming soon
      </span>
    </div>
  `;
}

// ── Search ─────────────────────────────────────────────────
boardSearchEl.addEventListener('input', () => {
  renderBoards(boardSearchEl.value);
});

// ── Theme toggle (disabled) ───────────────────────────────
// themeToggleEl.addEventListener('click', () => {
//   const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
//   document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
//   moonIconEl.style.display = isDark ? '' : 'none';
//   sunIconEl.style.display  = isDark ? 'none' : '';
// });

// ── Init ───────────────────────────────────────────────────
selectBoard(activeId);
