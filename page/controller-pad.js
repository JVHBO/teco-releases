// Controle pixel-art importado do Only Traits (skin.png + polígonos exatos dos botões),
// com destaque interativo ao passar o mouse na legenda e resposta ao vivo via Gamepad API.
const BUTTON_FACES = {
  a: [[1159,436],[1177,462],[1183,468],[1183,515],[1174,525],[1158,539],[1113,539],[1094,521],[1088,516],[1088,468],[1101,453],[1115,444]],
  b: [[1254,346],[1271,361],[1279,370],[1279,417],[1268,429],[1254,441],[1210,442],[1194,427],[1185,417],[1185,370],[1197,356],[1210,346]],
  x: [[1060,338],[1076,359],[1085,370],[1085,417],[1074,430],[1059,441],[1016,441],[996,423],[990,400],[991,370],[1003,356],[1015,343]],
  y: [[1159,247],[1178,266],[1183,273],[1183,320],[1171,334],[1158,344],[1113,344],[1094,325],[1088,320],[1088,273],[1101,258],[1113,248]],
  lb: [[477,120],[477,159],[453,168],[424,172],[381,176],[332,188],[275,202],[275,189],[282,165],[299,147],[341,136],[394,125],[465,119]],
  rb: [[1059,120],[1059,159],[1083,168],[1112,172],[1155,176],[1204,188],[1261,202],[1261,189],[1254,165],[1237,147],[1195,136],[1143,125],[1072,119]],
  lt: [[430,39],[431,112],[391,117],[351,125],[328,131],[328,124],[336,105],[349,74],[358,49],[372,39]],
  rt: [[1104,39],[1104,112],[1145,117],[1185,125],[1207,131],[1207,124],[1200,104],[1186,74],[1177,49],[1165,39]],
  up: [[450,531],[645,531],[545,625]],
  down: [[450,726],[545,625],[645,726]],
  left: [[450,531],[545,625],[450,726]],
  right: [[645,531],[645,726],[545,625]],
};

const PAD_INDEX_TO_FACE = ['a', 'b', 'x', 'y', 'lb', 'rb', 'lt', 'rt', '', '', '', '', 'up', 'down', 'left', 'right'];

function mountControllerPad() {
  const host = document.querySelector('#ot-controller-stage');
  if (!host) return;

  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 1536 1024');
  svg.setAttribute('class', 'ot-pad-svg');
  svg.setAttribute('aria-hidden', 'true');

  const img = document.createElementNS(ns, 'image');
  img.setAttribute('href', 'media/controller-skin.png');
  img.setAttribute('width', '1536');
  img.setAttribute('height', '1024');
  svg.appendChild(img);

  const faceEls = {};
  for (const [key, pts] of Object.entries(BUTTON_FACES)) {
    const poly = document.createElementNS(ns, 'polygon');
    poly.dataset.face = key;
    poly.setAttribute('points', pts.map((p) => p.join(',')).join(' '));
    svg.appendChild(poly);
    faceEls[key] = poly;
  }

  const sticks = [
    { key: 'ls', cx: 404, cy: 389 },
    { key: 'rs', cx: 968, cy: 632 },
  ].map(({ key, cx, cy }) => {
    const c = document.createElementNS(ns, 'circle');
    c.dataset.stick = key;
    c.setAttribute('cx', String(cx));
    c.setAttribute('cy', String(cy));
    c.setAttribute('r', '70');
    svg.appendChild(c);
    return c;
  });

  host.prepend(svg);

  // Hover/foco na legenda acende os botões exatos no controle
  const hovered = new Set();
  const card = host.closest('.ctrl-card');
  const legendItems = card ? Array.from(card.querySelectorAll('[data-pad-keys]')) : [];
  for (const item of legendItems) {
    const keys = (item.dataset.padKeys || '').split(',').map((s) => s.trim()).filter(Boolean);
    const enter = () => {
      hovered.clear();
      keys.forEach((k) => hovered.add(k));
      syncHover();
    };
    const leave = () => {
      hovered.clear();
      syncHover();
    };
    item.addEventListener('pointerenter', enter);
    item.addEventListener('pointerleave', leave);
    item.addEventListener('focus', enter);
    item.addEventListener('blur', leave);
  }

  function syncHover() {
    for (const [k, el] of Object.entries(faceEls)) {
      el.classList.toggle('is-lit', hovered.has(k));
    }
    sticks[0].classList.toggle('is-lit', hovered.has('ls'));
    sticks[1].classList.toggle('is-lit', hovered.has('rs'));
  }

  // Resposta ao vivo quando há controle conectado via Gamepad API (sem pesar quando não há controle)
  let polling = false;
  function pollGamepad() {
    if (!polling || document.hidden) {
      polling = false;
      return;
    }
    let pads = [];
    try {
      pads = Array.from(navigator.getGamepads?.() || []).filter((p) => p && p.connected);
    } catch {
      polling = false;
      return;
    }
    const pad = pads[0];
    if (!pad) {
      polling = false;
      for (const el of Object.values(faceEls)) el.classList.remove('is-pressed');
      for (const s of sticks) {
        s.classList.remove('is-pressed');
        s.removeAttribute('transform');
      }
      return;
    }
    for (let i = 0; i < PAD_INDEX_TO_FACE.length; i++) {
      const face = PAD_INDEX_TO_FACE[i];
      if (!face || !faceEls[face]) continue;
      faceEls[face].classList.toggle('is-pressed', Boolean(pad.buttons[i]?.pressed));
    }
    const [lx = 0, ly = 0, rx = 0, ry = 0] = pad.axes || [];
    const lActive = Math.hypot(lx, ly) > 0.2;
    const rActive = Math.hypot(rx, ry) > 0.2;
    sticks[0].classList.toggle('is-pressed', lActive);
    sticks[1].classList.toggle('is-pressed', rActive);
    sticks[0].setAttribute('transform', `translate(${(lx * 36).toFixed(1)} ${(ly * 36).toFixed(1)})`);
    sticks[1].setAttribute('transform', `translate(${(rx * 36).toFixed(1)} ${(ry * 36).toFixed(1)})`);
    requestAnimationFrame(pollGamepad);
  }

  function startPoll() {
    if (polling) return;
    polling = true;
    requestAnimationFrame(pollGamepad);
  }

  window.addEventListener('gamepadconnected', startPoll);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && navigator.getGamepads?.().some((p) => p?.connected)) startPoll();
  });
  try {
    if (navigator.getGamepads?.().some((p) => p?.connected)) startPoll();
  } catch {}
}

mountControllerPad();
