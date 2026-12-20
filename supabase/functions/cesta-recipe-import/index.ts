// Cesta: lädt eine Rezeptseite und liest das schema.org-Rezept (JSON-LD) aus.
// Der Browser darf fremde Seiten nicht direkt laden (CORS), deshalb dieser Umweg.
// Nur für angemeldete Nutzer (verify_jwt). Antwort: { recipe } oder { text } als Rückfall.

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

// Keine Adressen im eigenen Netz abrufen.
function allowed(u: URL) {
  if (!['http:', 'https:'].includes(u.protocol)) return false;
  const h = u.hostname.toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || !h.includes('.')) return false;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h)) {
    const [a, b] = h.split('.').map(Number);
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127)) return false;
  }
  if (h.startsWith('[')) return false;
  return true;
}

const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', frac12: '½', frac14: '¼', frac34: '¾', deg: '°' };
const decode = (s: string) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+\d*);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
const clean = (s: unknown) => decode(String(s ?? '')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function findRecipe(node: any): any {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node)) { for (const n of node) { const r = findRecipe(n); if (r) return r; } return null; }
  const type = [].concat(node['@type'] || []).map(String);
  if (type.some(t => t.toLowerCase() === 'recipe')) return node;
  for (const k of ['@graph', 'mainEntity', 'mainEntityOfPage', 'itemListElement']) {
    const r = findRecipe(node[k]); if (r) return r;
  }
  return null;
}

function steps(ins: any): string[] {
  if (!ins) return [];
  if (typeof ins === 'string') {
    const text = decode(ins).replace(/<\/(p|li|br)>|<br\s*\/?>/gi, '\n');
    return text.split(/\n+/).map(clean).filter(Boolean);
  }
  if (Array.isArray(ins)) return ins.flatMap(steps);
  if (ins.itemListElement) return steps(ins.itemListElement);
  return [clean(ins.text || ins.name)].filter(Boolean);
}

function extract(html: string) {
  for (const m of html.matchAll(/<script[^>]*type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(m[1].trim()); } catch { try { data = JSON.parse(m[1].trim().replace(/[\u0000-\u001f]+/g, ' ')); } catch { continue; } }
    const r = findRecipe(data);
    if (!r) continue;
    const img = [].concat(r.image || [])[0] as any;
    return {
      name: clean(r.name),
      yield: clean([].concat(r.recipeYield || [])[0]),
      totalTime: clean(r.totalTime || r.cookTime || ''),
      prepTime: clean(r.prepTime || ''),
      ingredients: [].concat(r.recipeIngredient || r.ingredients || []).map(clean).filter(Boolean),
      steps: steps(r.recipeInstructions),
      category: [].concat(r.recipeCategory || [], r.recipeCourse || []).map(clean).filter(Boolean).join(', '),
      keywords: clean([].concat(r.keywords || []).join(', ')).slice(0, 500),
      image: typeof img === 'string' ? img : img?.url || ''
    };
  }
  return null;
}

function pageText(html: string) {
  const title = clean(html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)/i)?.[1] || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  const body = html.replace(/<(script|style|noscript|nav|header|footer|svg)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/(p|li|h\d|div|tr|br)>|<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ');
  const lines = decode(body).split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  return [title, ...lines].join('\n').slice(0, 20000);
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'POST erwartet' }, 405);
  let url: URL;
  try { url = new URL(String((await req.json()).url || '').trim()); } catch { return json({ error: 'Ungültiger Link' }, 400); }
  if (!allowed(url)) return json({ error: 'Dieser Link ist nicht erlaubt' }, 400);
  let html = '';
  try {
    const res = await fetch(url, {
      redirect: 'follow', signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
        'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'de,es;q=0.8,en;q=0.5' }
    });
    if (!res.ok) return json({ error: `Seite antwortet mit ${res.status}` }, 502);
    html = (await res.text()).slice(0, 4_000_000);
  } catch (e) { return json({ error: 'Seite nicht erreichbar' }, 502); }
  const recipe = extract(html);
  return recipe && recipe.ingredients.length ? json({ recipe, url: url.href }) : json({ text: pageText(html), url: url.href });
});
