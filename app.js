/* =========================================================
   Bé vui học Âm nhạc – 3 trò chơi kéo thả
   Bố cục (toạ độ %) lấy đúng từ slide PowerPoint gốc (16:9).
   ========================================================= */

const GAMES = [
  {
    id: 'chim',
    name: 'Nối tên các loài chim',
    emoji: '🐦',
    cardColor: '#4cc9f0',
    folder: 'assets/chim',
    title: 'Bé vui học: Nối từ với hình',
    guide: 'Giữ chuột trái vào hình con chim, kéo sang ô tên đúng rồi thả ra nhé!',
    bubbleStart: 'Bé hãy giữ chuột vào một hình con chim rồi kéo sang ô chữ nhé!',
    win: 'Bé đã ghép đúng 5/5 loài chim. Hoan hô bé!',
    dotsX: 88.5,
    layout: 'h',
    // Ô tên (bên phải): x, y, w, h
    rowBox: { x: 60.4, w: 32.5, h: 12.4 },
    slot: { dx: 0.8, dy: 1.0, w: 5.8, h: 10.4 },
    rows: [
      { key: 'vanganh', label: 'chim vàng anh', y: 18.7 },
      { key: 'se', label: 'chim sẻ', y: 33.5 },
      { key: 'chichchoe', label: 'chim chích chòe', y: 48.3 },
      { key: 'bocau', label: 'chim bồ câu', y: 63.1 },
      { key: 'gokien', label: 'chim gõ kiến', y: 77.9 },
    ],
    // Thẻ hình (bên trái)
    cardBox: { x: 12.2, w: 18.2, h: 14.2 },
    cards: [
      { key: 'se', y: 17.8 },
      { key: 'bocau', y: 32.6 },
      { key: 'gokien', y: 47.4 },
      { key: 'vanganh', y: 62.2 },
      { key: 'chichchoe', y: 77.0 },
    ],
    bubble: { x: 33.3, y: 38, w: 24.2, h: 15, tail: 'bottom' },
    guideBox: { x: 38.6, y: 56.5, h: 31 },
  },
  {
    id: 'nhaccu',
    name: 'Nối tên các nhạc cụ',
    emoji: '🥁',
    cardColor: '#ff9f43',
    folder: 'assets/nhaccu',
    title: 'Bé vui học: Nối từ với hình',
    guide: 'Giữ chuột trái vào hình nhạc cụ, kéo sang ô tên đúng rồi thả ra nhé!',
    bubbleStart: 'Bé hãy giữ chuột vào một hình nhạc cụ rồi kéo sang ô chữ nhé!',
    win: 'Bé đã ghép đúng 6/6 nhạc cụ. Hoan hô bé!',
    dotsX: 86.5,
    layout: 'h',
    rowBox: { x: 63.3, w: 27.5, h: 10.7 },
    slot: { dx: 0.7, dy: 0.8, w: 5.2, h: 9.2 },
    rows: [
      { key: 'songloan', label: 'song loan', y: 17.6 },
      { key: 'sao', label: 'sáo', y: 30.1 },
      { key: 'nhi', label: 'đàn nhị', y: 42.5 },
      { key: 'thanhphach', label: 'thanh phách', y: 55.0 },
      { key: 'tranh', label: 'đàn tranh', y: 67.4 },
      { key: 'trong', label: 'trống nhỏ', y: 79.9 },
    ],
    cardBox: { x: 13.8, w: 18.2, h: 12.1 },
    cards: [
      { key: 'nhi', y: 17.2 },
      { key: 'tranh', y: 29.6 },
      { key: 'sao', y: 42.1 },
      { key: 'trong', y: 54.5 },
      { key: 'songloan', y: 67.0 },
      { key: 'thanhphach', y: 79.4 },
    ],
    bubble: { x: 35.7, y: 37, w: 24.2, h: 15, tail: 'bottom' },
    guideBox: { x: 41, y: 55.5, h: 31 },
  },
  {
    id: 'notnhac',
    name: 'Nối tên nốt nhạc',
    emoji: '🎼',
    cardColor: '#a66cff',
    folder: 'assets/notnhac',
    title: 'Bé vui học: Nối từ với hình',
    guide: 'Giữ chuột trái vào hình bạn nhỏ, kéo xuống ô tên nốt nhạc đúng rồi thả ra nhé!',
    bubbleStart: 'Bé hãy giữ chuột vào một hình rồi kéo xuống ô tên nốt nhạc nhé!',
    win: 'Bé đã ghép đúng 6/6 nốt nhạc. Hoan hô bé!',
    dotsX: 86.5,
    layout: 'v',
    rowBox: { y: 61.6, w: 14.3, h: 24.6 },
    slot: { dx: 3.2, dy: 1.4, w: 7.8, h: 13.9 },
    rows: [
      { key: 'do', label: 'nốt Đô', x: 3.8 },
      { key: 're', label: 'nốt Rê', x: 19.4 },
      { key: 'mi', label: 'nốt Mi', x: 35.1 },
      { key: 'pha', label: 'nốt Pha', x: 50.7 },
      { key: 'son', label: 'nốt Son', x: 66.4 },
      { key: 'la', label: 'nốt La', x: 82.1 },
    ],
    cardBox: { y: 18.7, w: 15.0, h: 26.1 },
    cards: [
      { key: 'la', x: 3.4 },
      { key: 'son', x: 19.1 },
      { key: 'pha', x: 34.8 },
      { key: 'mi', x: 50.4 },
      { key: 're', x: 66.1 },
      { key: 'do', x: 81.8 },
    ],
    bubble: { x: 36.7, y: 47.6, w: 43.3, h: 11.2, tail: 'left' },
    guideBox: { x: 28, y: 45.2, h: 16.4 },
  },
];

const BUBBLE_OK = 'Đúng rồi! Bé giỏi quá! Kéo hình tiếp theo nào!';
const BUBBLE_NO = 'Chưa đúng rồi, bé thử lại nhé!';
const PRAISE = ['Tuyệt vời! 🌟', 'Giỏi quá! 🎉', 'Chính xác! 💯', 'Hoan hô! 👏', 'Siêu ghê! 🥳'];

const $ = (s, el = document) => el.querySelector(s);
const pct = (v) => v + '%';
const shuffle = (a) => a.sort(() => Math.random() - 0.5);

const sndDung = $('#sndDung');
const sndSai = $('#sndSai');
function play(snd) {
  [sndDung, sndSai].forEach((s) => { s.pause(); s.currentTime = 0; });
  snd.play().catch(() => {});
}

/* ---------------- Phông nền động ---------------- */
const DECOR = {
  home: () => [
    ...Array.from({ length: 4 }, (_, i) => `<div class="cloud" style="top:${8 + i * 18}%;animation-duration:${38 + i * 9}s;animation-delay:-${i * 11}s;transform:scale(${0.7 + (i % 2) * 0.5})"></div>`),
    ...floaters(['🎵', '🎶', '🎼', '⭐', '🎈', '🌈'], 16),
    `<div class="hill hill-a"></div><div class="hill hill-b"></div>`,
  ].join(''),
  chim: () => [
    `<div class="sun"></div>`,
    ...Array.from({ length: 5 }, (_, i) => `<div class="cloud" style="top:${4 + i * 13}%;animation-duration:${34 + i * 8}s;animation-delay:-${i * 9}s;transform:scale(${0.6 + (i % 3) * 0.35})"></div>`),
    ...Array.from({ length: 4 }, (_, i) => `<div class="flybird" style="top:${10 + i * 14}%;animation-duration:${16 + i * 5}s;animation-delay:-${i * 4}s">🐦</div>`),
    `<div class="tree tree-l">🌳</div><div class="tree tree-r">🌲</div>`,
    ...floaters(['🍃', '🌸', '🪶', '🌼'], 12),
    `<div class="hill hill-a green"></div><div class="hill hill-b green"></div>`,
  ].join(''),
  nhaccu: () => [
    `<div class="curtain curtain-l"></div><div class="curtain curtain-r"></div><div class="valance"></div>`,
    `<div class="spot spot-1"></div><div class="spot spot-2"></div><div class="spot spot-3"></div>`,
    ...floaters(['🥁', '🪈', '🎻', '🪘', '🎵', '✨', '🎶'], 16),
    `<div class="stage-floor"></div>`,
  ].join(''),
  notnhac: () => [
    `<div class="rainbow"></div>`,
    ...Array.from({ length: 3 }, (_, i) => `<div class="cloud" style="top:${6 + i * 16}%;animation-duration:${40 + i * 10}s;animation-delay:-${i * 13}s;transform:scale(${0.55 + i * 0.2})"></div>`),
    ...Array.from({ length: 7 }, (_, i) => `<div class="balloon" style="left:${6 + i * 14}%;--bc:${['#ff6b8b', '#ffb703', '#4cc9f0', '#6fcf6f', '#a66cff', '#ff8a3d', '#f15bb5'][i]};animation-duration:${14 + (i % 3) * 4}s;animation-delay:-${i * 2.7}s"></div>`),
    ...Array.from({ length: 20 }, (_, i) => `<div class="floater glyph" style="left:${(i * 53) % 100}%;color:${['#ff5c8a', '#ff8a3d', '#2fa84f', '#4c8cf0', '#a66cff'][i % 5]};animation-duration:${11 + (i * 7) % 12}s;animation-delay:-${(i * 1.9) % 11}s;font-size:${1.4 + (i % 4) * 0.5}rem">${['♪', '♫', '♩', '♬'][i % 4]}</div>`),
    ...Array.from({ length: 3 }, (_, i) => `<div class="butterfly" style="top:${25 + i * 22}%;animation-duration:${18 + i * 6}s;animation-delay:-${i * 5}s">🦋</div>`),
    `<div class="piano"></div>`,
  ].join(''),
};

function floaters(list, n, glyph = false) {
  return Array.from({ length: n }, (_, i) => {
    const e = list[i % list.length];
    const left = (i * 97) % 100;
    const dur = 12 + ((i * 7) % 14);
    const size = 1.2 + ((i * 13) % 10) / 6;
    return `<div class="floater ${glyph ? 'glyph' : ''}" style="left:${left}%;animation-duration:${dur}s;animation-delay:-${(i * 2.3) % dur}s;font-size:${size}rem">${e}</div>`;
  });
}

function setTheme(name) {
  document.body.dataset.theme = name;
  $('#decor').innerHTML = DECOR[name]();
}

/* ---------------- Trang chủ ---------------- */
function renderHome() {
  $('#gameList').innerHTML = GAMES.map((g, i) => `
    <button class="game-card" style="--c:${g.cardColor};--d:${i * 0.12}s" data-id="${g.id}">
      <span class="gc-emoji">${g.emoji}</span>
      <span class="gc-num">Trò chơi ${i + 1}</span>
      <span class="gc-name">${g.name}</span>
      <span class="gc-meta">${g.rows.length} hình · Kéo thả</span>
      <span class="gc-play">Chơi ngay ▶</span>
    </button>`).join('');
  $('#gameList').querySelectorAll('.game-card').forEach((b) =>
    b.addEventListener('click', () => go(b.dataset.id)));
}

function go(id) {
  location.hash = id ? '#' + id : '';
}

function route() {
  const id = location.hash.slice(1);
  const game = GAMES.find((g) => g.id === id);
  if (game) {
    $('#home').classList.remove('active');
    $('#game').classList.add('active');
    setTheme(game.id);
    startGame(game);
  } else {
    $('#game').classList.remove('active');
    $('#home').classList.add('active');
    $('#stage').innerHTML = '';
    setTheme('home');
  }
}

/* ---------------- Màn chơi ---------------- */
let state = null;

function rowRect(g, r) {
  return g.layout === 'h'
    ? { x: g.rowBox.x, y: r.y, w: g.rowBox.w, h: g.rowBox.h }
    : { x: r.x, y: g.rowBox.y, w: g.rowBox.w, h: g.rowBox.h };
}
function cardRect(g, c) {
  return g.layout === 'h'
    ? { x: g.cardBox.x, y: c.y, w: g.cardBox.w, h: g.cardBox.h }
    : { x: c.x, y: g.cardBox.y, w: g.cardBox.w, h: g.cardBox.h };
}
const place = (r) => `left:${pct(r.x)};top:${pct(r.y)};width:${pct(r.w)};height:${pct(r.h)}`;

function startGame(g) {
  const stage = $('#stage');
  const idx = GAMES.indexOf(g);
  const next = GAMES[idx + 1];
  state = { g, done: new Set() };

  const rowsHtml = g.rows.map((r, i) => {
    const rr = rowRect(g, r);
    const s = { x: rr.x + g.slot.dx, y: rr.y + g.slot.dy, w: g.slot.w, h: g.slot.h };
    return `
      <div class="row layout-${g.layout}" data-key="${r.key}" style="${place(rr)};--d:${i * 0.08}s;--pl:${(g.slot.dx + g.slot.w + 1.4).toFixed(1)}cqw">
        <span class="row-label">${r.label}</span>
      </div>
      <div class="slot" data-key="${r.key}" style="${place(s)}">
        <img class="slot-img" src="${g.folder}/in_${r.key}.png" alt="${r.label}" draggable="false" />
      </div>`;
  }).join('');

  // Thứ tự thẻ giữ nguyên như slide gốc; ghost (khung mờ) nằm dưới thẻ
  const cardsHtml = g.cards.map((c, i) => {
    const cr = cardRect(g, c);
    return `
      <img class="ghost" src="${g.folder}/g_${c.key}.png" style="${place(cr)}" alt="" draggable="false" />
      <img class="card" data-key="${c.key}" src="${g.folder}/h_${c.key}.png" style="${place(cr)};--d:${i * 0.1}s;--w:${(i % 3) - 1}"
           alt="Hình cần kéo" draggable="false" />`;
  }).join('');

  const dots = g.rows.map((_, i) =>
    `<span class="dot" style="left:${pct(g.dotsX + i * 2)}"></span>`).join('');

  const b = g.bubble;
  const gb = g.guideBox;

  stage.innerHTML = `
    <div class="title-bar">${g.title}</div>
    <div class="instruction">${g.guide}</div>
    <div class="dots">${dots}</div>
    <button class="btn-home" title="Về trang chủ" aria-label="Về trang chủ">🏠</button>
    ${rowsHtml}
    <div class="bubble tail-${b.tail}" style="${place(b)}"><span>${g.bubbleStart}</span></div>
    <img class="guide" src="assets/common/guide.png" alt="Bạn nhỏ hướng dẫn" draggable="false"
         style="left:${pct(gb.x)};top:${pct(gb.y)};height:${pct(gb.h)}" />
    ${cardsHtml}
    <button class="btn-replay">Chơi lại</button>
    <div class="credit-in">Hình minh họa: Twemoji (CC BY 4.0)</div>
    <div class="popup" hidden>
      <div class="confetti"></div>
      <div class="pop-box">
        <img class="pop-cup" src="assets/common/cup.png" alt="Cúp" />
        <h2 class="pop-title">Hoàn thành trò chơi!</h2>
        <div class="pop-stars">
          <img src="assets/common/star.png" alt="" /><img src="assets/common/star.png" alt="" class="big" /><img src="assets/common/star.png" alt="" />
        </div>
        <p class="pop-text">${g.win}</p>
        <div class="pop-btns">
          <button class="pop-replay">Chơi lại</button>
          <button class="pop-next">${next ? 'Trò chơi tiếp theo →' : 'Về trang chủ 🏠'}</button>
        </div>
      </div>
    </div>`;

  stage.querySelector('.btn-home').onclick = () => go('');
  stage.querySelector('.btn-replay').onclick = () => startGame(g);
  stage.querySelector('.pop-replay').onclick = () => startGame(g);
  stage.querySelector('.pop-next').onclick = () => go(next ? next.id : '');

  stage.querySelectorAll('.card').forEach((el) => enableDrag(el));
}

function say(text, mood) {
  const bubble = $('#stage .bubble');
  if (!bubble) return;
  bubble.classList.remove('ok', 'no', 'pop');
  void bubble.offsetWidth;
  bubble.classList.add('pop');
  if (mood) bubble.classList.add(mood);
  bubble.querySelector('span').textContent = text;

  const guide = $('#stage .guide');
  guide.classList.remove('happy', 'sad');
  void guide.offsetWidth;
  if (mood === 'ok') guide.classList.add('happy');
  if (mood === 'no') guide.classList.add('sad');
}

/* ---------------- Kéo thả (chuột + cảm ứng) ---------------- */
function enableDrag(card) {
  card.addEventListener('pointerdown', (e) => {
    if (card.classList.contains('placed') || e.button > 0) return;
    e.preventDefault();
    card.setPointerCapture(e.pointerId);
    const stage = $('#stage');
    const sr = stage.getBoundingClientRect();
    const r = card.getBoundingClientRect();
    const offX = e.clientX - r.left;
    const offY = e.clientY - r.top;
    const startLeft = card.style.left;
    const startTop = card.style.top;
    card.classList.add('dragging');
    card.classList.remove('back', 'shake');
    let lastTrail = 0;
    let hoverRow = null;

    const move = (ev) => {
      const x = ((ev.clientX - sr.left - offX) / sr.width) * 100;
      const y = ((ev.clientY - sr.top - offY) / sr.height) * 100;
      card.style.left = pct(x);
      card.style.top = pct(y);
      const row = rowAt(ev.clientX, ev.clientY);
      if (row !== hoverRow) {
        hoverRow && hoverRow.classList.remove('hover');
        row && row.classList.add('hover');
        hoverRow = row;
      }
      if (ev.timeStamp - lastTrail > 45) {
        lastTrail = ev.timeStamp;
        trail(ev.clientX - sr.left, ev.clientY - sr.top);
      }
    };

    const up = (ev) => {
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerup', up);
      card.removeEventListener('pointercancel', up);
      card.classList.remove('dragging');
      hoverRow && hoverRow.classList.remove('hover');

      const row = ev.type === 'pointerup' ? rowAt(ev.clientX, ev.clientY) : null;
      const key = card.dataset.key;
      if (row && row.dataset.key === key) {
        correct(card, row);
      } else {
        card.classList.add('back');
        card.style.left = startLeft;
        card.style.top = startTop;
        if (row) {
          play(sndSai);
          say(BUBBLE_NO, 'no');
          row.classList.add('wrong');
          setTimeout(() => row.classList.remove('wrong'), 600);
          setTimeout(() => card.classList.add('shake'), 380);
        }
      }
    };

    card.addEventListener('pointermove', move);
    card.addEventListener('pointerup', up);
    card.addEventListener('pointercancel', up);
  });
}

function rowAt(x, y) {
  const rows = [...document.querySelectorAll('#stage .row')];
  return rows.find((row) => {
    if (state.done.has(row.dataset.key)) return false;
    const r = row.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  }) || null;
}

function correct(card, row) {
  const key = card.dataset.key;
  state.done.add(key);
  card.classList.add('placed');
  const slot = $(`#stage .slot[data-key="${key}"]`);
  slot.classList.add('filled');
  row.classList.add('done');
  play(sndDung);

  const left = state.g.rows.length - state.done.size;
  say(left ? BUBBLE_OK : PRAISE[Math.floor(Math.random() * PRAISE.length)], 'ok');

  const dots = document.querySelectorAll('#stage .dot');
  dots[state.done.size - 1].classList.add('on');

  const stage = $('#stage');
  const sr = stage.getBoundingClientRect();
  const r = slot.getBoundingClientRect();
  burst(r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);

  if (!left) setTimeout(win, 1100);
}

function win() {
  const pop = $('#stage .popup');
  pop.hidden = false;
  const colors = ['#FF7A59', '#8E6CF0', '#F15BB5', '#6FCF6F', '#FFB703', '#4CC9F0'];
  pop.querySelector('.confetti').innerHTML = Array.from({ length: 90 }, (_, i) => {
    const c = colors[i % colors.length];
    const shape = i % 3 === 0 ? 'round' : '';
    return `<i class="${shape}" style="left:${Math.random() * 100}%;background:${c};animation-duration:${2.5 + Math.random() * 2.5}s;animation-delay:${Math.random() * 1.5}s;--r:${Math.random() * 720 - 360}deg;--x:${Math.random() * 30 - 15}vw"></i>`;
  }).join('');
}

/* ---------------- Hiệu ứng nhỏ ---------------- */
function burst(x, y) {
  const stage = $('#stage');
  const items = ['⭐', '✨', '💖', '🌟', '🎵', '💫'];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    s.textContent = items[i % items.length];
    const a = (Math.PI * 2 * i) / 14;
    const d = 6 + Math.random() * 5;
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.setProperty('--tx', Math.cos(a) * d + 'cqw');
    s.style.setProperty('--ty', Math.sin(a) * d + 'cqw');
    stage.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

function trail(x, y) {
  const stage = $('#stage');
  const s = document.createElement('span');
  s.className = 'trail';
  s.textContent = ['✨', '⭐', '·'][Math.floor(Math.random() * 3)];
  s.style.left = x + 'px';
  s.style.top = y + 'px';
  stage.appendChild(s);
  setTimeout(() => s.remove(), 700);
}

/* ---------------- Khởi động ---------------- */
renderHome();
window.addEventListener('hashchange', route);
route();
