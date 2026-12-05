/**
 * Keyword rewrite drafts with DeepSeek for the content-entities pilot.
 * Inputs: docs/content-entities/{keyword-rules.md, facts.md, briefs-keywords.json, measure.json}
 * Output: content-drafts/rewrite/<id>.md (activities, blog) or <id>.ts (editorial object literal), gitignored.
 * Claude reviews every draft before anything goes into src/.
 *
 * Usage (repo root, on the Mac):
 *   node --env-file=.env scripts/content/deepseek-rewrite.mjs              # all pilot pages
 *   node --env-file=.env scripts/content/deepseek-rewrite.mjs --only age-4
 *   node scripts/content/deepseek-rewrite.mjs --dry      # check inputs, no API calls
 * Needs DEEPSEEK_API_KEY in .env (gitignored).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const key = process.env.DEEPSEEK_API_KEY;
const dry = process.argv.includes('--dry');
if (!key && !dry) {
  console.error('DEEPSEEK_API_KEY is missing. Add it to .env in the repo root.');
  process.exit(1);
}
const MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-chat';
const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const read = (p) => readFileSync(path.join(root, p), 'utf8');
const dir = 'docs/content-entities';
const rules = read(`${dir}/keyword-rules.md`);
const facts = read(`${dir}/facts.md`);
const briefs = JSON.parse(read(`${dir}/briefs-keywords.json`));
const measure = existsSync(path.join(root, `${dir}/measure.json`)) ? JSON.parse(read(`${dir}/measure.json`)) : {};

// Activity titles and ages for the allowed lists.
const actInfo = (slug) => {
  const t = read(`src/content/activities/${slug}.md`);
  const g = (k) => ((t.match(new RegExp(`^${k}:\\s*(.+)$`, 'm')) || [])[1] || '').replace(/^"|"$/g, '');
  return `${slug}: ${g('title')} (ages ${Math.floor(+g('age_min') / 12)}-${Math.floor(+g('age_max') / 12)}; goals ${g('goals')}; ${g('hook')})`;
};

/** Finds `'<key>': {` inside `export const <CONST>` and returns [start, end) of the object literal. */
function findObject(src, constName, objKey) {
  const c = src.indexOf(`export const ${constName}`);
  if (c < 0) throw new Error(`${constName} not found`);
  const keyRe = new RegExp(`\\n\\s*(['"]?)${objKey.replace(/[-]/g, '\\-')}\\1\\s*:\\s*\\{`, 'g');
  keyRe.lastIndex = c;
  const m = keyRe.exec(src);
  if (!m) throw new Error(`${objKey} not found in ${constName}`);
  const start = m.index + m[0].length - 1;
  let depth = 0, q = null;
  for (let i = start; i < src.length; i++) {
    const ch = src[i];
    if (q) {
      if (ch === '\\') { i++; continue; }
      if (ch === q) q = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') q = ch;
    else if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) return [start, i + 1]; }
  }
  throw new Error('unbalanced braces');
}

const norm = (s) => ' ' + s.toLowerCase().replace(/[’‘]/g, "'").replace(/[‐-―\-–—/]/g, ' ').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const count = (text, phrase) => {
  const t = norm(text), p = norm(phrase);
  let n = 0, i = 0;
  while ((i = t.indexOf(p, i)) !== -1) { n++; i += p.length - 1; }
  return n;
};
/** Visible text of a draft: string values for TS, everything except YAML keys and URLs for Markdown. */
const jsonStrings = (o) => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(jsonStrings) : []);
const visible = (s, kind) =>
  kind === 'json'
    ? (() => { try { return jsonStrings(JSON.parse(s.slice(s.indexOf('{')))).join(' '); } catch { return s; } })()
    : kind === 'editorial'
    ? [...s.matchAll(/(['"`])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2]).filter((x) => !/^[a-z0-9-]+$/.test(x) && !x.startsWith('/') && !x.startsWith('http')).join(' ')
    : s.replace(/^\s*[a-z_]+:\s*/gm, ' ').replace(/\]\([^)]*\)/g, ']').replace(/https?:\S+/g, ' ');

const system = `You rewrite pages of kidtivitylab.com, practical play ideas for parents of kids 1 to 10 in the US, to meet keyword rules without hurting the copy.
American English, warm and concrete, parent-to-parent, short sentences.
Never use the em dash or the en dash as punctuation. Never use: delve, crucial, unlock, embark, journey, holistic, empower, game-changer, tapestry, "it's important to note", "In conclusion".
Facts may come only from FACTS and the current content. Do not invent studies, numbers, experts, testimonials or milestones.
Output only what is asked: no code fences, no commentary.

KEYWORD RULES (Russian, apply them):
${rules}

FACTS (the only allowed source of facts and entities):
${facts}`;

mkdirSync(path.join(root, 'content-drafts/rewrite'), { recursive: true });
const report = [];
for (const [id, b] of Object.entries(briefs)) {
  if (only && id !== only) continue;
  let current, file;
  if (b.kind === 'editorial') {
    file = 'src/lib/editorial.ts';
    const src = read(file);
    const [s, e] = findObject(src, b.const, b.key);
    current = src.slice(s, e);
  } else {
    file = b.file;
    current = read(file);
  }
  if (b.context) current = `${b.context}\n\nCURRENT FILE ${file}:\n${current}`;
  const m = measure[id]?.rows?.[0];
  const user = `PAGE: ${id} (${b.kind}), source ${file}${b.kind === 'editorial' ? ` -> ${b.const}['${b.key}']` : ''}
KEYWORD: "${b.keyword}"
VARIANTS: ${b.variants.map((v) => `"${v}"`).join(', ')}
FIXED VALUES (use exactly): ${JSON.stringify(b.fixed)}
TARGETS: ${b.targets}
${m ? `MEASURED NOW: ${m.words} words, keyword ${m.exact} (${m.per1000} per 1000), H1 "${m.h1Text}", headings with keyword ${m.heads}, FAQ with keyword ${m.faq}.` : ''}

TASKS:
${b.tasks.map((t, i) => `${i + 1}. ${t}`).join('\n')}
${b.allowed ? `\nACTIVITIES ON THIS PAGE (the only allowed activityIds and the only activities you may name):\n${b.allowed.map(actInfo).join('\n')}\n` : ''}
${b.kind === 'editorial' ? 'TypeScript interface ListingEditorial fields: h1, metaTitle, intro, metaDescription, quickPicks [{label, activityId, reason}], quickPicksHeading, quickPicksIntro, allActivitiesHeading, guideHeading, guideIntro, guideKicker, guideTips [{title, text}], faqs [{question, answer}], faqHeading, faqKicker, milestones {kicker, heading, intro, source {label, url}, note, items [{area, milestone, activityIds}]}, moreLinks [{label, href, text}]. Use single quotes for strings and escape apostrophes as \\\' or use typographic ’.\n' : ''}
CURRENT CONTENT:
${current}`;

  if (dry) {
    console.log(`${id}: prompt ${system.length + user.length} chars, current ${current.length} chars`);
    continue;
  }
  const t0 = Date.now();
  const res = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: MODEL, temperature: 0.5, max_tokens: 8000, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }),
  });
  if (!res.ok) {
    console.error(`${id}: HTTP ${res.status} ${await res.text()}`);
    continue;
  }
  const data = await res.json();
  let text = (data.choices?.[0]?.message?.content ?? '').replace(/^```[a-z]*\n/, '').replace(/\n```\s*$/, '').trim() + '\n';
  const ext = b.kind === 'editorial' ? 'ts' : b.kind === 'json' ? 'json' : 'md';
  writeFileSync(path.join(root, 'content-drafts/rewrite', `${id}.${ext}`), text);

  const before = visible(current, b.kind), after = visible(text, b.kind);
  const warn = [];
  if (b.kind === 'json') {
    try {
      const a = Object.keys(JSON.parse(read(file))).sort().join(','), z = Object.keys(JSON.parse(text)).sort().join(',');
      if (a !== z) warn.push('JSON keys differ from the current file');
    } catch (e) { warn.push(`invalid JSON: ${e.message}`); }
  }
  if (/[—–]/.test(after)) warn.push(`dashes x${(after.match(/[—–]/g) || []).length}`);
  if (b.allowed) {
    for (const mm of text.matchAll(/activityIds?:\s*(\[[^\]]*\]|'[^']*')/g))
      for (const s of mm[1].match(/[a-z0-9-]{3,}/g) || []) if (!b.allowed.includes(s)) warn.push(`not on page: ${s}`);
  }
  const u = data.usage || {};
  const line = `${id}: keyword ${count(before, b.keyword)} -> ${count(after, b.keyword)}; variants ${b.variants.map((v) => `${v} ${count(before, v)}->${count(after, v)}`).join(', ')}; tokens ${u.prompt_tokens}/${u.completion_tokens}; ${((Date.now() - t0) / 1000).toFixed(0)}s${warn.length ? `\n  WARN: ${warn.join('; ')}` : ''}`;
  console.log(line);
  report.push(line);
}
writeFileSync(path.join(root, 'content-drafts/rewrite/_report.txt'), report.join('\n') + '\n');
console.log('Drafts: content-drafts/rewrite/');
