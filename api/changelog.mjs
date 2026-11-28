// Endpoint com cache de borda na Vercel para listar as últimas releases estáveis do TECO!
const API_URL = 'https://api.github.com/repos/JVHBO/teco-releases/releases?per_page=12';

export function parseReleaseNotes(body) {
  const lines = String(body ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const items = [];
  for (const raw of lines) {
    if (/^#{1,6}\s/.test(raw)) continue;
    if (/^novidades\b.*:$/i.test(raw)) continue;
    const cleaned = raw
      .replace(/^[-*•]\s+/, '')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .trim();
    if (cleaned) items.push(cleaned);
  }
  return items.slice(0, 8);
}

export function formatRelease(rel) {
  const tag = String(rel?.tag_name ?? '').trim();
  const rawTitle = String(rel?.name ?? '').trim();
  const title = rawTitle
    .replace(/^TECO!\s*/i, '')
    .replace(new RegExp(`^v?${tag.replace(/^v/i, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[—–-]?\\s*`, 'i'), '')
    .trim() || rawTitle || tag;
  return {
    tag,
    title,
    date: String(rel?.published_at ?? rel?.created_at ?? ''),
    url: typeof rel?.html_url === 'string' && rel.html_url.startsWith('https://github.com/')
      ? rel.html_url
      : `https://github.com/JVHBO/teco-releases/releases/tag/${encodeURIComponent(tag)}`,
    items: parseReleaseNotes(rel?.body),
  };
}

export default async function changelog(req, res) {
  if (!['GET', 'HEAD'].includes(req.method)) return res.setHeader('Allow', 'GET, HEAD').status(405).end();
  try {
    const resp = await fetch(API_URL, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'jogarteco-site-changelog',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) throw new Error(`GitHub ${resp.status}`);
    const data = await resp.json();
    const releases = (Array.isArray(data) ? data : [])
      .filter((r) => r && !r.draft && !r.prerelease && r.tag_name)
      .slice(0, 10)
      .map(formatRelease);

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=60, must-revalidate');
    res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=120, stale-while-revalidate=300, stale-if-error=86400');
    return res.status(200).end(req.method === 'HEAD' ? undefined : JSON.stringify({ releases }));
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'Changelog temporariamente indisponível.' });
  }
}
