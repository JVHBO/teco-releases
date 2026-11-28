// Animação fluida da bolinha de gude de vidro 3D no logo do site, na barra do player e no favicon da aba.
const FRAMES = 24;
const SPRITE_SRC = 'media/gude-anim.png';
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const orbs = Array.from(document.querySelectorAll('.gude-orb'));
let phase = 0;
let speed = 7.5; // quadros por segundo no giro suave contínuo
let lastTs = 0;

function paintOrbs(frameIndex) {
  const pct = (frameIndex / (FRAMES - 1)) * 100;
  const pos = `${pct.toFixed(3)}% 0%`;
  for (const el of orbs) el.style.backgroundPosition = pos;
}

if (orbs.length) {
  paintOrbs(0);
  if (!reducedMotion) {
    // Passar o mouse ou clicar no logo dá um "teco" de giro extra na bolinha de vidro!
    for (const el of orbs) {
      const trigger = el.closest('a, .player-id') || el;
      trigger.addEventListener('pointerenter', () => { speed = Math.max(speed, 26); });
      trigger.addEventListener('click', () => { speed = 38; });
    }

    let lastPainted = -1;
    function tick(ts) {
      if (!document.hidden) {
        if (lastTs) {
          const dt = Math.min(0.08, (ts - lastTs) / 1000);
          phase = (phase + speed * dt) % FRAMES;
          // Desacelera suavemente de volta ao giro ambiente depois do teco
          speed += (7.5 - speed) * Math.min(1, dt * 2.8);
          const idx = Math.floor(phase) % FRAMES;
          if (idx !== lastPainted) {
            lastPainted = idx;
            paintOrbs(idx);
          }
        }
        lastTs = ts;
      } else {
        lastTs = 0;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
}

// Favicon animado na aba do navegador usando os mesmos quadros reais de vidro ray-traced
if (!reducedMotion) {
  const iconLink = document.querySelector('link[rel~="icon"]');
  if (iconLink) {
    const img = new Image();
    img.decoding = 'async';
    img.src = SPRITE_SRC;
    img.onload = () => {
      const size = img.naturalHeight || 84;
      const total = Math.max(1, Math.round(img.naturalWidth / size));
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Gera 12 quadros leves pré-convertidos (passo de 2) para animação suave sem peso de CPU
      const urls = [];
      for (let f = 0; f < total; f += 2) {
        ctx.clearRect(0, 0, 32, 32);
        ctx.drawImage(img, f * size, 0, size, size, 0, 0, 32, 32);
        urls.push(canvas.toDataURL('image/png'));
      }
      if (!urls.length) return;

      let fi = 0;
      window.setInterval(() => {
        if (document.hidden) return;
        fi = (fi + 1) % urls.length;
        iconLink.href = urls[fi];
      }, 170);
    };
  }
}
