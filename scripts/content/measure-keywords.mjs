/**
 * Keyword measurement for the content-entities pilot (rules: docs/content-entities/keyword-rules.md).
 * For each page in docs/content-entities/pilot-pages.json it measures our page and the competitors:
 * words in the main text (no header, nav, footer), exact keyword hits, hits per 1000 words,
 * keyword in title / H1, H2-H3 with the keyword, hits in the first 120 words, FAQ questions with the keyword,
 * and hits of each variant.
 *
 * Usage (repo root, on the Mac):
 *   npx astro build                                        # our pages are read from dist/ (current code)
 *   node scripts/content/measure-keywords.mjs              # all pilot pages
 *   node scripts/content/measure-keywords.mjs --only age-6-7
 *   node scripts/content/measure-keywords.mjs --live       # read our pages from kidtivitylab.com instead of dist/
 * Output: docs/content-entities/measure.json and docs/content-entities/measure.md
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const live = args.includes('--live');
const cfg = JSON.parse(readFileSync(path.join(root, 'docs/content-entities/pilot-pages.json'), 'utf8'));
const pages = cfg.pages.filter((p) => !only || p.id === only);

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…' };
const decode = (s) =>
  s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENT[e.toLowerCase()] ?? m;
  });
const strip = (h) => decode(h.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
/** Lowercase, dashes and hyphens to spaces, curly quotes to straight, "yr" kept. */
const norm = (s) =>
  ' ' + s.toLowerCase().replace(/[’‘]/g, "'").replace(/[‐-―\-–—/]/g, ' ').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const count = (text, phrase) => {
  const t = norm(text), p = norm(phrase);
  let n = 0, i = 0;
  while ((i = t.indexOf(p, i)) !== -1) { n++; i += p.length - 1; }
  return n;
};
const words = (s) => (s.match(/[A-Za-z0-9’']+/g) || []).length;

function extract(html) {
  const title = strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
  // FAQPage JSON-LD questions
  const faqLd = [];
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (o) => {
        if (!o || typeof o !== 'object') return;
        if (Array.isArray(o)) return o.forEach(walk);
        if (o['@type'] === 'Question' && o.name) faqLd.push(String(o.name));
        Object.values(o).forEach(walk);
      };
      walk(JSON.parse(m[1]));
    } catch {}
  }
  let h = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|template|iframe|form|select)[\s\S]*?<\/\1>/gi, ' ');
  const pick = (tag) => {
    const all = [...h.matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'gi'))].map((m) => m[1]);
    return all.sort((a, b) => b.length - a.length)[0];
  };
  const scoped = pick('main') || pick('article');
  let main = scoped || (h.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [])[1] || h;
  // Inside <main>/<article> a <header> is the page head (H1, intro): keep it. Site chrome is stripped only from <body>.
  main = main.replace(scoped ? /<(nav|aside)\b[\s\S]*?<\/\1>/gi : /<(header|nav|footer|aside)\b[\s\S]*?<\/\1>/gi, ' ');
  // cookie / newsletter / share boxes by class name
  main = main.replace(/<(div|section)\b[^>]*class="[^"]*(cookie|newsletter|subscribe|share|comment|related-posts|sidebar)[^"]*"[\s\S]*?<\/\1>/gi, ' ');
  const h1 = strip((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '');
  const heads = [...main.matchAll(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => strip(m[2])).filter(Boolean);
  const qCands = [
    ...heads,
    ...[...main.matchAll(/<(summary|dt|strong|b|button)[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => strip(m[2])),
    ...faqLd,
  ].filter((q) => q.endsWith('?') && q.length < 200);
  const faq = [...new Set(qCands)];
  const text = strip(main);
  return { title, h1, heads, faq, text };
}

async function load(url) {
  if (!live && url.startsWith('https://kidtivitylab.com/')) {
    const p = path.join(root, 'dist', new URL(url).pathname, 'index.html');
    if (!existsSync(p)) throw new Error(`${p} not found: run npx astro build first`);
    return readFileSync(p, 'utf8');
  }
  const r = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    redirect: 'follow',
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return await r.text();
}

function measure(html, kw, variants) {
  const e = extract(html);
  const w = words(e.text);
  const first = e.h1 + ' ' + e.text.split(/\s+/).slice(0, 120).join(' ');
  const exact = count(e.text, kw);
  return {
    words: w,
    exact,
    per1000: w ? +(exact / w * 1000).toFixed(1) : 0,
    title: count(e.title, kw),
    h1: count(e.h1, kw),
    h1Text: e.h1,
    heads: `${e.heads.filter((x) => count(x, kw) || variants.some((v) => count(x, v))).length} of ${e.heads.length}`,
    headsExact: e.heads.filter((x) => count(x, kw)).length,
    first120: count(first, kw),
    faq: `${e.faq.filter((q) => count(q, kw) || variants.some((v) => count(q, v))).length} of ${e.faq.length}`,
    variants: Object.fromEntries(variants.map((v) => [v, count(e.text, v)])),
    headings: e.heads.slice(0, 60),
    questions: e.faq.slice(0, 30),
  };
}

const out = {};
for (const p of pages) {
  const rows = [];
  for (const url of [p.url, ...p.competitors]) {
    try {
      const html = await load(url);
      rows.push({ url, ...measure(html, p.keyword, p.variants) });
      console.log(`${p.id}  ${new URL(url).hostname}  ok`);
    } catch (err) {
      rows.push({ url, error: String(err.message || err) });
      console.log(`${p.id}  ${new URL(url).hostname}  FAILED ${err.message || err}`);
    }
  }
  const comp = rows.slice(1).filter((r) => !r.error && r.words > 150);
  const med = (k) => {
    const v = comp.map((r) => r[k]).sort((a, b) => a - b);
    return v.length ? v[Math.floor((v.length - 1) / 2)] : null;
  };
  out[p.id] = { keyword: p.keyword, variants: p.variants, rows, median: { words: med('words'), per1000: med('per1000'), headsExact: med('headsExact'), first120: med('first120') } };
}

writeFileSync(path.join(root, 'docs/content-entities/measure.json'), JSON.stringify(out, null, 2) + '\n');
let md = `# Keyword measurement (${new Date().toISOString().slice(0, 10)})\n\nMain text without header, nav, footer, aside. Exact = the page keyword, dashes and hyphens count as spaces. Heads = H2/H3 with the keyword or a variant. FAQ = questions with the keyword or a variant.\n`;
for (const [id, d] of Object.entries(out)) {
  md += `\n## ${id}: "${d.keyword}"\n\n| Page | Words | Exact | Per 1000 | Title | H1 | Heads | First 120 | FAQ |\n|---|---|---|---|---|---|---|---|---|\n`;
  for (const r of d.rows) {
    const host = new URL(r.url).hostname.replace(/^www\./, '');
    md += r.error
      ? `| ${host} | failed: ${r.error} |||||||\n`
      : `| ${host === 'kidtivitylab.com' ? '**kidtivitylab**' : host} | ${r.words} | ${r.exact} | ${r.per1000} | ${r.title} | ${r.h1} | ${r.heads} | ${r.first120} | ${r.faq} |\n`;
  }
  md += `\nMedian of competitors: ${d.median.words} words, ${d.median.per1000} per 1000, ${d.median.headsExact} headings with the exact keyword, ${d.median.first120} in the first 120 words.\n`;
  const ours = d.rows[0];
  if (!ours.error) md += `Our variants: ${Object.entries(ours.variants).map(([k, v]) => `${k} ${v}`).join(', ')}. Our H1: "${ours.h1Text}".\n`;
}
writeFileSync(path.join(root, 'docs/content-entities/measure.md'), md);
console.log('\nWritten docs/content-entities/measure.md and measure.json');
