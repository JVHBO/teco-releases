import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatRelease, parseReleaseNotes } from '../api/changelog.mjs';

test('parseReleaseNotes limpa markdown, ignora títulos vazios e separa itens em lista', () => {
  const body = `Novidades v0.9.0:
## Destaques
- **Loja enxuta** com \`3 melhorias\` por parada.
- [Skills com nível](https://jogarteco.art) até Nv. 5.
* Perder a fase não entrega bolinhas.`;
  assert.deepEqual(parseReleaseNotes(body), [
    'Loja enxuta com 3 melhorias por parada.',
    'Skills com nível até Nv. 5.',
    'Perder a fase não entrega bolinhas.',
  ]);
});

test('formatRelease normaliza título, tag, data e URL segura', () => {
  const out = formatRelease({
    tag_name: 'v0.9.0',
    name: 'TECO! v0.9.0 — Skills com Nível & Status',
    published_at: '2026-11-28T06:05:09Z',
    html_url: 'https://github.com/JVHBO/teco-releases/releases/tag/v0.9.0',
    body: '- Nova tabela de status\n- 11 Dinos Míticos',
  });
  assert.equal(out.tag, 'v0.9.0');
  assert.equal(out.title, 'Skills com Nível & Status');
  assert.equal(out.url, 'https://github.com/JVHBO/teco-releases/releases/tag/v0.9.0');
  assert.deepEqual(out.items, ['Nova tabela de status', '11 Dinos Míticos']);
});
