// Espaço de Changelog ao vivo em jogarteco.art (atualiza automaticamente pelas releases do TECO!)
const FALLBACK_RELEASES = [
  {
    tag: 'v0.9.2',
    title: 'Motor Ultraleve & 60 FPS no Celular e PC',
    date: '2026-11-28T17:03:00Z',
    url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.9.2',
    items: [
      '47% mais leve para abrir na Web e no 4G: download compacto em ~419 KB (Brotli) removendo fontes extras e overhead de base64.',
      'Zero engasgos ao abrir o jogo: ícones 3D das bolinhas agora são gerados sob demanda com cache.',
      'Menos VRAM e CPU no celular: giz escalado por qualidade, esferas otimizadas, zero upload de partículas em repouso e zero varredura DOM no gameplay.',
    ],
  },
  {
    tag: 'v0.9.0',
    title: 'Skills com Nível, 3 Melhorias na Loja, Status das Bolinhas & Dinos Míticos Únicos',
    date: '2026-11-28T06:05:09Z',
    url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.9.0',
    items: [
      'Boteco do Tukka enxuto com 3 escolhas focadas em melhorias (evoluir Figurinha/Skill existente ou desbloquear novas).',
      'Skills ativas e Figurinhas com níveis (Nv. 1 a Nv. 5): suas skills evoluem automaticamente a cada fase vencida (e todas as skills + 1 figurinha ao vencer um Chefão!), reduzindo a recarga no Nv. 3 e Nv. 5.',
      'Perder a fase não entrega as bolinhas derrubadas naquela fase (nem Pingo nem Dinossauros) — só entra na Garrafa o que você conquista vencendo!',
      'Todos os 11 Dinossauros 3D vivos agora são Tier 6 Míticas (com o novo Dilofossauro de gola neon no lugar do antigo Mini Rex repetido) e todas as Relíquias, Míticas e Lendárias têm visuais únicos.',
      'Tabela completa de Status (Aceleração, Peso, Alcance, Quique, Controle), descrição rápida e blocos de Skill / Passiva / Peculiaridade para todas as 756 bolinhas na Garrafa.',
    ],
  },
  {
    tag: 'v0.8.2',
    title: 'Bolinhas Vivas e Dinos em Movimento Contínuo',
    date: '2026-11-28T05:43:44Z',
    url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.8.2',
    items: [
      'Bolinhas vivas (com passivas) e os 11 Dinossauros 3D não param mais quando você solta o teco — continuam andando/voando pela roda durante toda a jogada e só cedem para a física ao serem atingidos.',
    ],
  },
  {
    tag: 'v0.8.1',
    title: 'Dinossauros 3D Vivos na Roda',
    date: '2026-11-28T05:35:35Z',
    url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.8.1',
    items: [
      'Os 11 Dinossauros agora são criaturas 3D articuladas de verdade (pernas, cauda, mandíbula e asas) entrando na roda no lugar de bolinhas comuns no Vale Jurássico e na Carreira.',
    ],
  },
  {
    tag: 'v0.8.0',
    title: 'Vale Jurássico, Dinossauros & Mapas Distantes',
    date: '2026-11-28T05:09:45Z',
    url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.8.0',
    items: [
      '4 novos mapas distantes para a Carreira e Rachas: Praia das Dunas, Vale Jurássico, Geleira Polar e Cratera Lunar (8 destinos únicos na corrida).',
      '+58 novas bolinhas colecionáveis (756 no total): séries Dinossauros, Oceano Profundo, Comidas de Rua e Mitologia & Fantasia.',
      'Efeito sonoro e visual de vidro estilhaçando quando uma bolinha desgastada chega a 0% de qualidade.',
    ],
  },
  {
    tag: 'v0.7.3',
    title: '100% Touchscreen Mobile',
    date: '2026-11-28T04:59:03Z',
    url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.7.3',
    items: [
      'Controles 100% touch no celular: arraste para mirar, pinça para zoom e botões virtuais de efeito, risca, câmera e TECO.',
      'Tela cheia mobile compatível com Android e iOS Safari e layout responsivo no site.',
    ],
  },
  {
    tag: 'v0.7.2',
    title: 'Física, Qualidade do Vidro, Modos Validados e Perks',
    date: '2026-11-28T00:05:20Z',
    url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.7.2',
    items: [
      'Sistema de qualidade (0% a 100%) e desgaste realista do vidro conforme você usa cada bolinha, com rachaduras visíveis em 3D.',
      'Perks da Minha Banca, melhorias no Toque Fantasma, Ajuda contextual dos modos e Chat da Roda ao vivo no site.',
    ],
  },
];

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
