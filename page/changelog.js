// Espaço de Changelog ao vivo em jogarteco.art (atualiza automaticamente pelas releases do TECO!)
const FALLBACK_RELEASES = [
  {
    "tag": "v0.9.8",
    "title": "Online por código no celular",
    "date": "2026-11-29T02:38:00Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.8",
    "items": [
      "No celular, o menu Online prioriza as salas por código e mantém Criar sala, Entrar com código e Voltar visíveis juntos na tela, inclusive com texto grande.",
      "No site, visual Studio limpo (palco só com Play, controles interativos com o controle do Only Traits, Changelog no cabeçalho e tela cheia horizontal automática no celular)."
    ]
  },
  {
    "tag": "v0.9.7",
    "title": "Carreira no celular e música no menu",
    "date": "2026-11-29T02:04:31Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.7",
    "items": [
      "A música já toca no menu ao abrir o jogo e respeita o volume das opções.",
      "No celular, a carreira mostra a fase atual, o rival, a meta e o prêmio. Abra “Detalhes do bairro” para consultar as outras fases. O botão de pular fase saiu do mapa.",
      "As opções de celular estão divididas em Tela, Som e Jogo. As dicas explicam os gestos de toque, e a vitória mostra o total do prêmio com o detalhamento ao tocar.",
      "O jogo web usa menos geometria e pixels por quadro no celular. A abertura horizontal continua disponível em 4K e Full HD."
    ]
  },
  {
    "tag": "v0.9.6",
    "title": "Abertura horizontal em 4K",
    "date": "2026-11-29T01:26:10Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.6",
    "items": [
      "A abertura Only Traits Production agora ocupa um quadro horizontal 16:9. Ela roda em 4K a 60 fps ou em Full HD a 30 fps.",
      "O ícone que muda de cor ganhou bordas mais nítidas no player. O fundo escuro, a assinatura e o som de impacto são os da abertura original."
    ]
  },
  {
    "tag": "v0.9.5",
    "title": "Abertura do estúdio, Missões e coleção",
    "date": "2026-11-28T23:07:41Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.5",
    "items": [
      "Ao abrir o TECO, o ícone da Only Traits Production muda de cor com um som de impacto. A abertura pode ser pulada e roda em até 4K a 60 quadros por segundo.",
      "O menu Missões reúne as missões do dia, a caixa diária, os objetivos das fases e as conquistas.",
      "Minha coleção reúne Garrafa e fusões e Meu time. As fichas de dinossauros, cubos, discos e peças com espinhos indicam que essas peças são de coleção e não servem como atiradoras.",
      "Os perks ficam nas fases da carreira. A Minha Banca saiu e o modo Apostado mantém os ajustes de quantidade de alvos e valor por alvo.",
      "El Hero é o nome da qualidade gráfica mais baixa. O cenário fica pixelado e a abertura do estúdio mantém a resolução original.",
      "No site, o botão Changelog no topo abre o histórico em uma janela. O ranking ocupa a largura disponível e o link Criador no X fica no cabeçalho.",
      "No celular, tocar em Play ou Jogar abre o jogo em tela cheia e na horizontal. O menu se ajusta à altura da tela para mostrar o logo, as opções e a versão por inteiro."
    ]
  },
  {
    "tag": "v0.9.4",
    "title": "Abertura em dois takes e ficha da bolinha",
    "date": "2026-11-28T19:26:41Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.4",
    "items": [
      "A partida abre em dois takes. Primeiro você vê a arena inteira. Depois a câmera desce para trás da atiradora e você já pode mirar. A abertura online é mais rápida e ambas podem ser puladas.",
      "Toque na bolinha que saiu da caixa para ver os status e a conservação daquela cópia. Com as dicas ligadas, uma seta ensina a abrir a primeira ficha na caixa ou na Garrafa."
    ]
  },
  {
    "tag": "v0.9.3",
    "title": "Plano Aéreo na Abertura das Fases",
    "date": "2026-11-28T17:30:25Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.3",
    "items": [
      "Plano aéreo de abertura em 3 takes no início das fases (Carreira, Racha e Búlica Clássica): visão aberta da arena, rasante baixo sobre a roda/bolinhas vivas e mergulho direto até a câmera de mira atrás da atiradora.",
      "Corte instantâneo para a mira ao pressionar Espaço, clicar, apertar A no controle ou tocar na tela.",
      "Versão curta em 2 takes nas partidas online para manter o ritmo das rodadas."
    ]
  },
  {
    "tag": "v0.9.2",
    "title": "Motor Ultraleve & 60 FPS no Celular e PC",
    "date": "2026-11-28T17:03:57Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.2",
    "items": [
      "47% mais leve para abrir na Web e no 4G: o bundle portátil caiu de 786 KB para 419 KB (Brotli) / 492 KB (Gzip) removendo fontes cirílicas/vietnamitas, .woff legado e o overhead de base64 no JavaScript.",
      "Zero engasgos ao abrir o jogo: removida a renderização em segundo plano de 756 bolinhas em um segundo contexto WebGL durante o boot (ícones 3D agora são gerados sob demanda com cache).",
      "Menos VRAM e CPU no celular: giz da roda escalado por qualidade (512px Leve / 1024px Média / 2048px Alta), menos vértices redundantes nas esferas, zero uploads de partículas em repouso e zero varredura DOM no gameplay."
    ]
  },
  {
    "tag": "v0.9.1",
    "title": "Novo Ícone de Bolinha de Vidro 3D Animada",
    "date": "2026-11-28T16:17:40Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.1",
    "items": [
      "Novo ícone oficial de bolinha de gude de vidro cristalino transparente gerado por ray-tracing óptico real (refração pela Lei de Snell, fita olho-de-gato 3D torcida, microbolhas presas no vidro, cáustica de luz e reflexo curvo).",
      "Ícone animado girando em 3D real no site (logo, barra do player e favicon da aba) e no favicon da versão web do jogo.",
      "Novo espaço de Changelog ao vivo em jogarteco.art sincronizado automaticamente com as releases do jogo."
    ]
  },
  {
    "tag": "v0.9.0",
    "title": "Skills com Nível, 3 Melhorias na Loja, Status das Bolinhas & Dinos Míticos Únicos",
    "date": "2026-11-28T06:05:09Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.9.0",
    "items": [
      "Loja roguelike (Boteco do Tukka) enxuta com 3 escolhas focadas em melhorias (evoluir Figurinha/Skill existente ou desbloquear novas).",
      "Skills ativas e Figurinhas com níveis (Nv. 1 a Nv. 5): suas skills evoluem automaticamente a cada fase vencida (e todas as skills + 1 figurinha ao vencer um Chefão!), ganhando força, alcance, Mult extra e redução de recarga no Nv. 3 e Nv. 5.",
      "Perder a fase nunca entrega as bolinhas tiradas naquela fase (nem Pingo nem Dinossauros) — só fica na Garrafa o que você conquista vencendo a fase!",
      "Todos os 11 Dinossauros 3D vivos agora são Tier 6 Míticas (com o novo Dilofossauro de gola neon no lugar do antigo Mini Rex repetido) e todas as Relíquias, Míticas e Lendárias foram diferenciadas sem duplicatas.",
      "Tabela completa de Status (Aceleração, Peso, Alcance, Quique, Controle), descrição rápida e blocos de Skill / Passiva / Peculiaridade para todas as 756 bolinhas na Garrafa!"
    ]
  },
  {
    "tag": "v0.8.2",
    "title": "Bolinhas Vivas e Dinos em Movimento Contínuo",
    "date": "2026-11-28T05:43:44Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.8.2",
    "items": [
      "As bolinhas vivas (com passivas) e os 11 dinossauros 3D não param mais de se mexer quando você solta o teco — continuam andando/voando pela roda enquanto a tacadeira está em movimento, cedendo o controle para a física no instante em que são atingidos."
    ]
  },
  {
    "tag": "v0.8.1",
    "title": "Dinossauros 3D Vivos na Roda",
    "date": "2026-11-28T05:35:35Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.8.1",
    "items": [
      "Os 11 Dinossauros (T-Rex Mítico, Braquiossauro e Espinossauro Lendários, Tricerátops, Velociraptor, Estegossauro, Anquilossauro, Pterodáctilo Épicos, Parassaurolofo, Plesiossauro e Mini Rex Raros) agora são literalmente criaturas 3D articuladas no lugar de bolinhas comuns — bolinhas raras que não são bolas, andando e batendo asas em tempo real dentro da roda no Vale Jurássico e na Carreira!"
    ]
  },
  {
    "tag": "v0.8.0",
    "title": "Vale Jurássico, Dinossauros & Mapas Distantes",
    "date": "2026-11-28T05:09:45Z",
    "url": "https://github.com/JVHBO/teco-releases/releases/tag/v0.8.0",
    "items": [
      "Dinossauros no jogo: nova série Dinossauros (18 bolinhas com T-Rex, Tricerátops, Velociraptor, Estegossauro, Braquiossauro, Meteoro Extinção...) com aba própria na Garrafa e passiva na roda + Dinossauros 3D no cenário!",
      "4 novos mapas distantes e 8 destinos únicos na Carreira: Praia das Dunas, Vale Jurássico, Geleira Polar (aurora boreal) e Cratera Lunar (Terra no céu e módulo lunar).",
      "+58 novos tipos de bolinhas (Dinossauros, Oceano Profundo, Comidas de Rua e Mitologia & Fantasia — 756 bolinhas colecionáveis).",
      "Upgrade no desgaste de vidro: alerta e efeito de vidro quebrado ao atingir 0/100 (100% quebrada) + 100% touchscreen mobile."
    ]
  }
];

const changelog = document.querySelector('#changelog');
const openButton = document.querySelector('#open-changelog');
const listEl = document.querySelector('#changelog-list');
const metaEl = document.querySelector('#changelog-meta');
const toggleBtn = document.querySelector('#changelog-toggle');
const versionPill = document.querySelector('.player-bar .version');

let releases = FALLBACK_RELEASES.slice();
let expanded = false;

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  try {
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
  } catch {
    return iso.slice(0, 10);
  }
}

function buildEntry(rel, isLatest) {
  const card = document.createElement('article');
  card.className = isLatest ? 'cl-card is-latest' : 'cl-card';

  const head = document.createElement('div');
  head.className = 'cl-card-head';

  const left = document.createElement('div');
  left.className = 'cl-card-title';

  const tag = document.createElement('span');
  tag.className = 'cl-tag';
  tag.textContent = rel.tag;
  left.appendChild(tag);

  if (isLatest) {
    const badge = document.createElement('span');
    badge.className = 'cl-latest';
    badge.textContent = 'Mais recente';
    left.appendChild(badge);
  }

  const h3 = document.createElement('h3');
  h3.textContent = rel.title || rel.tag;
  left.appendChild(h3);

  const right = document.createElement('div');
  right.className = 'cl-card-meta';

  const dateStr = formatDate(rel.date);
  if (dateStr) {
    const time = document.createElement('time');
    time.dateTime = rel.date;
    time.textContent = dateStr;
    right.appendChild(time);
  }

  if (rel.url) {
    const link = document.createElement('a');
    link.href = rel.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'cl-ext';
    link.textContent = 'Release ↗';
    right.appendChild(link);
  }

  head.append(left, right);
  card.appendChild(head);

  const items = Array.isArray(rel.items) && rel.items.length
    ? rel.items
    : ['Melhorias gerais e correções de estabilidade.'];

  const ul = document.createElement('ul');
  ul.className = 'cl-notes';
  for (const text of items) {
    const li = document.createElement('li');
    li.textContent = text;
    ul.appendChild(li);
  }
  card.appendChild(ul);

  return card;
}

function render() {
  if (!listEl) return;
  const visibleCount = expanded ? releases.length : Math.min(3, releases.length);
  listEl.replaceChildren();
  for (let i = 0; i < visibleCount; i++) {
    listEl.appendChild(buildEntry(releases[i], i === 0));
  }
  if (releases[0]?.tag && versionPill && !document.querySelector('#stage.playing')) {
    versionPill.textContent = releases[0].tag;
  }
  if (toggleBtn) {
    const hiddenCount = releases.length - visibleCount;
    toggleBtn.hidden = releases.length <= 3;
    toggleBtn.textContent = expanded
      ? 'Mostrar menos versões'
      : `Ver versões anteriores (+${hiddenCount})`;
    toggleBtn.setAttribute('aria-expanded', String(expanded));
  }
  if (metaEl && releases[0]) {
    metaEl.textContent = `Versão atual: ${releases[0].tag} · ${releases.length} atualizações listadas`;
  }
}

function openChangelog() {
  if (!changelog.open) changelog.showModal();
}

openButton.addEventListener('click', openChangelog);
changelog.addEventListener('click', (event) => {
  if (event.target === changelog) changelog.close();
});
changelog.addEventListener('close', () => {
  if (location.hash === '#changelog') history.replaceState(history.state, '', location.pathname + location.search);
  openButton.focus({ preventScroll: true });
});

// Links de versões anteriores apontavam para a antiga seção da página.
function syncChangelogHash() {
  if (location.hash === '#changelog') openChangelog();
}
window.addEventListener('hashchange', syncChangelogHash);
syncChangelogHash();

toggleBtn?.addEventListener('click', () => {
  expanded = !expanded;
  render();
});

render();

async function hydrateChangelog() {
  try {
    const resp = await fetch('/api/changelog', { headers: { Accept: 'application/json' } });
    if (!resp.ok) return;
    const data = await resp.json();
    if (Array.isArray(data?.releases) && data.releases.length > 0) {
      releases = data.releases;
      render();
    }
  } catch {
    // Mantém o histórico embutido quando offline ou em prévia estática local
  }
}

void hydrateChangelog();
