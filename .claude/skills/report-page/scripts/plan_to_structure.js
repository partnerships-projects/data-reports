// Makes the bare structured page of a report straight from its plan (plan.md).
// Every section and every data point of the plan gets a place, in the plan's order. No visuals, no numbers.
// Usage: node plan_to_structure.js <plan.md> <index.html> ["note shown in the banner"]
// Sources stay in the plan: the page is hosted, so it shows no table names.
// Prints how many sections and data points it placed. Exits 1 when a data point has no section to go in.
const fs = require('fs');
const path = require('path');
const [, , IN, OUT, NOTE] = process.argv;
if (!IN || !OUT) { console.error('Usage: node plan_to_structure.js <plan.md> <index.html> ["note"]'); process.exit(2); }
// One copy of the markdown reader for both skills: it lives with /report-plan.
const { marked } = require(path.join(__dirname, '..', '..', 'report-plan', 'scripts', 'vendor', 'marked.min.js'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
marked.use({ renderer: { html: h => esc(typeof h === 'string' ? h : (h && h.text) || '') } });
const inline = s => marked.parseInline(String(s || ''));
const plain = s => String(s || '').replace(/[*_`]/g, '').trim();

const tokens = marked.lexer(fs.readFileSync(IN, 'utf8'));
const tables = tokens.filter(t => t.type === 'table').map(t => ({
  head: t.header.map(c => plain(c.text)), rows: t.rows.map(r => r.map(c => c.text || '')) }));
const find = (...cols) => tables.find(t => cols.every((c, i) => (t.head[i] || '').toLowerCase().startsWith(c)));

const h1 = tokens.find(t => t.type === 'heading' && t.depth === 1);
const title = (plain(h1 ? h1.text : 'Report').replace(/^[^:]{3,30}:\s*/, '')).replace(/^./, c => c.toUpperCase());
const version = plain((tokens.find(t => t.type === 'paragraph') || {}).text || '');
const basics = Object.fromEntries((find('item', 'detail') || { rows: [] }).rows.map(r => [plain(r[0]).toLowerCase(), r[1]]));
const sections = (find('#', 'section', 'answers') || { rows: [] }).rows
  .filter(r => /^S\d+/.test(plain(r[0])))
  .map(r => ({ id: plain(r[0]), name: r[1], answers: r[2], question: r[3], kind: r[4], possible: r[5] }));
const points = (find('id', 'section', 'data point') || { rows: [] }).rows
  .filter(r => /^D\d+/.test(plain(r[0])))
  .map(r => ({ id: plain(r[0]), sec: plain(r[1]), name: r[2], def: r[3], possible: r[5] }));
if (!sections.length) { console.error('No sections table found in the plan.'); process.exit(1); }
const ids = new Set(sections.map(s => s.id));
const homes = p => p.sec.split(/[,\s]+/).filter(x => ids.has(x));
const lost = points.filter(p => !homes(p).length);
if (lost.length) {
  console.error(`Not placed, because the plan gives no section that exists: ${lost.map(p => p.id).join(', ')}. Fix the plan's tables.`);
  process.exit(1);
}

const status = s => { const w = plain(s).toLowerCase(); return w.startsWith('yes') ? 'yes' : w.startsWith('partly') ? 'partly' : w.startsWith('data team') ? 'team' : 'check'; };
const block = p => `<div class="dp"><div class="dph"><span class="id">${esc(p.id)}</span><b>${inline(p.name)}</b><span class="st ${status(p.possible)}">${esc(plain(p.possible).split(':')[0])}</span></div>
<div class="def">${inline(p.def)}</div><div class="ph">Placeholder</div></div>`;

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}: structure</title><meta name="claude:search" content="The bare structure of a data report, made from its plan. It lists every section in order with the question it answers, and one placeholder box per data point with its definition. No real numbers, no charts and no design yet. Also called a report skeleton or wireframe."><meta name="robots" content="noindex,nofollow"><style>
*{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1f2733;background:#fff}
.banner{background:#fff7e0;border-bottom:1px solid #ecd98a;padding:8px 16px;font-size:13px;text-align:center}
.wrap{max-width:900px;margin:0 auto;padding:24px 16px 64px}
.kick{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#6b7686}
h1{font-size:28px;line-height:1.2;margin:4px 0 8px}
.meta{color:#6b7686;font-size:14px}
nav{display:flex;flex-wrap:wrap;gap:6px;margin:20px 0 8px}
nav a{font-size:13px;color:#1f2733;text-decoration:none;border:1px solid #cfd6df;border-radius:14px;padding:3px 11px}
section{border-top:2px solid #1f2733;margin-top:36px;padding-top:14px}
h2{font-size:20px;margin:0 0 4px}h2 .sid{color:#6b7686;font-weight:400;margin-right:8px}
.q{margin:0 0 8px}.chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
.chip{font-size:12px;border:1px solid #cfd6df;border-radius:4px;padding:1px 8px;color:#4a5564}
.dp{border:1px solid #cfd6df;border-radius:6px;padding:12px;margin:0 0 12px}
.dph{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.id{font-size:12px;color:#6b7686}
.st{margin-left:auto;font-size:12px;border-radius:4px;padding:1px 8px;border:1px solid}
.st.yes{color:#11734b;border-color:#9ad3b7}.st.partly{color:#8a5a00;border-color:#e3c583}.st.team{color:#5b3fa8;border-color:#c3b3ec}.st.check{color:#2a5db0;border-color:#a9c3ee}
.def{font-size:14px;color:#4a5564;margin:4px 0 10px}
.ph{height:110px;border:1.5px dashed #b6bfcb;border-radius:6px;background:#f6f8fa;display:flex;align-items:center;justify-content:center;color:#8a94a3;font-size:13px}
.none{border:1.5px dashed #b6bfcb;border-radius:6px;padding:14px;color:#6b7686;font-size:14px;background:#f6f8fa}
code{font-size:.92em;background:#eef2f7;padding:0 3px;border-radius:3px}
footer{margin-top:48px;color:#6b7686;font-size:13px;border-top:1px solid #cfd6df;padding-top:12px}
</style></head><body>
<div class="banner">Structure only. Every box is a placeholder: no real numbers, no charts yet.${NOTE ? ' ' + esc(NOTE) + '.' : ''}</div>
<div class="wrap">
<div class="kick">Report structure</div><h1>${esc(title)}</h1>
<div class="meta">${[basics['client'], basics['window'], basics['platforms']].filter(Boolean).map(inline).join(' · ')}</div>
<nav>${sections.map(s => `<a href="#${s.id}">${inline(s.name)}</a>`).join('')}</nav>
${sections.map(s => {
  const mine = points.filter(p => homes(p).includes(s.id));
  return `<section id="${s.id}"><h2><span class="sid">${esc(s.id)}</span>${inline(s.name)}</h2>
<p class="q">${inline(s.question)}</p>
<div class="chips"><span class="chip">Answers: ${inline(s.answers)}</span><span class="chip">Kind of data: ${inline(s.kind)}</span><span class="chip">Possible: ${inline(s.possible)}</span></div>
${mine.length ? mine.map(block).join('\n') : '<div class="none">No data points of its own in the plan.</div>'}</section>`;
}).join('\n')}
<footer>Made from the plan (${esc(version)}). ${sections.length} sections, ${points.length} data points.</footer>
</div></body></html>`;
fs.writeFileSync(OUT, html);
console.log(`written ${OUT}: ${sections.length} sections, ${points.length} data points`);
