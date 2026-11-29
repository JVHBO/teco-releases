import {gameAccount, gameAccountName} from './account.js';
import './gude-icon.js';
import './controller-pad.js';
import './ranking.js';
import './chat.js';
import './changelog.js';
const stage = document.querySelector('#stage');
const gameViewport = document.querySelector('#game-viewport');
const launcher = document.querySelector('#launch');
const play = document.querySelector('#play');
const status = document.querySelector('#status');
function report(message) {
  status.hidden = !message;
  status.textContent = message;
}
let activeFrame, switching = false;
async function openGame(previous) {
  play.disabled = true;
  report('Abrindo o jogo…');
  let account;
  try {
    account = await gameAccount(!previous);
  } catch (e) {
    if (!previous) void leaveFullscreen();
    play.disabled = false;
    switching = false;
    report(e.message);
    return;
  }
  const frame = document.createElement('iframe');
  frame.title = 'TECO! Bolinha de Gude Arcade';
  frame.allow = 'fullscreen; autoplay; gamepad';
  frame.allowFullscreen = true;
  frame.dataset.tecoHost = '1';
  const params = new URLSearchParams();
  if (account) params.set('conta', account);
  const nome = gameAccountName();
  if (nome) params.set('nome', nome);
  const qs = params.toString();
  frame.src = qs ? 'jogar?' + qs : 'jogar';
  if(previous) {frame.classList.add('preparing'); previous.inert=true;}
  function failed() {
    window.clearTimeout(timer);
    frame.remove();
    if(previous) previous.inert=false;
    else {
      launcher.hidden = false;
      void leaveFullscreen();
    }
    switching=false;
    play.disabled = false;
    report('O jogo não abriu. Confira a conexão e tente outra vez.');
    play.focus();
  }
  const timer = window.setTimeout(failed, 30000);
  frame.addEventListener('error', failed, {once:true});
  async function mostrarQuandoPronto() {
    const end = Date.now() + 25000;
    while (frame.isConnected && Date.now() < end) {
      if (frame.contentDocument?.querySelector('#studio-intro:not([hidden]), #first-language:not(.hidden), #first-region:not(.hidden), .screen-title [data-action="play"], .screen-options')) {
        window.clearTimeout(timer);
        const version = frame.contentDocument.querySelector('meta[name="application-version"]')?.content
          || frame.contentDocument.querySelector('.footnote')?.textContent?.match(/v\d+\.\d+\.\d+/)?.[0];
        if (version) document.querySelector('.version').textContent = version;
        launcher.hidden = true;
        stage.classList.add('playing');
        activeFrame=frame;
        frame.classList.remove('preparing');
        previous?.remove();
        switching=false;
        report('');
        const choice = frame.contentDocument.querySelector('.language-panel button:focus');
        if (choice) choice.focus();
        else frame.focus();
        return;
      }
      await new Promise(resolve => setTimeout(resolve, 120));
    }
    if (frame.isConnected) failed();
  }
  gameViewport.prepend(frame);
  void mostrarQuandoPronto();
}
function launchFromPage(event) {
  const touch = event.pointerType === 'touch' || isTouchPlayer();
  if (!touch && event.currentTarget !== play) return;
  event.preventDefault();
  // O navegador só libera tela cheia durante o toque, antes da consulta da conta.
  if (touch) void enterFullscreen(true);
  if (!play.disabled) void openGame(null);
  else activeFrame?.focus();
}
play.addEventListener('click', launchFromPage);
document.querySelectorAll('[data-nav="jogo"]').forEach(link => link.addEventListener('click', launchFromPage));
window.addEventListener('message',event=>{
  if(event.origin !== location.origin || event.source !== activeFrame?.contentWindow || event.data?.type!=='teco-reload-language' || switching) return;
  switching=true;
  void openGame(activeFrame);
});
const full = document.querySelector('#full');
const exitFull = document.querySelector('#exit-full');
const isTouchPlayer = () => window.matchMedia('(pointer: coarse)').matches
  || (navigator.maxTouchPoints > 0 && window.matchMedia('(max-width: 960px), (max-height: 600px)').matches);

function setMobileFull(on) {
  stage.classList.toggle('mobile-full', on);
  document.body.classList.toggle('is-mobile-full', on);
  exitFull.hidden = !on;
  if (!on) {
    stage.classList.remove('landscape-game');
    try { screen.orientation?.unlock?.(); } catch {}
  }
}

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) setMobileFull(false);
});

async function enterFullscreen(touch = isTouchPlayer()) {
  stage.classList.toggle('landscape-game', touch);
  setMobileFull(true);
  if (!document.fullscreenEnabled || !stage.requestFullscreen || document.fullscreenElement === stage) return;
  try {
    await stage.requestFullscreen({ navigationUI: 'hide' });
  } catch { return; } // O palco já ocupa a janela quando a API é indisponível.
  if (!stage.classList.contains('mobile-full')) {
    if (document.fullscreenElement === stage) await document.exitFullscreen().catch(() => {});
    return;
  }
  if (touch && document.fullscreenElement === stage) {
    try { await screen.orientation?.lock?.('landscape'); } catch { /* rotação visual pelo CSS */ }
  }
}

async function leaveFullscreen() {
  setMobileFull(false);
  if (document.fullscreenElement === stage) {
    try { await document.exitFullscreen(); } catch {}
  }
}

full?.addEventListener('click', () => {
  if (document.fullscreenElement === stage || stage.classList.contains('mobile-full')) {
    void leaveFullscreen();
  } else {
    void enterFullscreen();
  }
});

exitFull?.addEventListener('click', () => {
  void leaveFullscreen();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && stage.classList.contains('mobile-full')) void leaveFullscreen();
});

// Alternador de tema Noite na Calçada (Studio) ↔ Dia na Calçada (inspirado no Only Traits)
const themeBtn = document.querySelector('#theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function syncThemeUi() {
  const isDay = document.documentElement.dataset.theme === 'day';
  if (themeBtn) {
    themeBtn.textContent = isDay ? '🌙' : '☀';
    themeBtn.title = isDay ? 'Mudar para tema escuro (Noite na Calçada)' : 'Mudar para tema claro (Dia na Calçada)';
  }
  if (themeMeta) themeMeta.setAttribute('content', isDay ? '#f2efe6' : '#0c0b12');
}
syncThemeUi();
themeBtn?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'day' ? 'studio' : 'day';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('teco-site-theme', next); } catch {}
  syncThemeUi();
});

// Scroll-spy sincronizado no header desktop e no bottom dock mobile
const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
if (navLinks.length && 'IntersectionObserver' in window) {
  const ids = [...new Set(navLinks.map((a) => a.dataset.nav).filter(Boolean))];
  const setActive = (id) => {
    for (const a of navLinks) a.classList.toggle('is-active', a.dataset.nav === id);
  };
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) setActive(visible.target.id);
    },
    { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
  );
  for (const id of ids) {
    const sec = document.getElementById(id);
    if (sec) io.observe(sec);
  }
}
