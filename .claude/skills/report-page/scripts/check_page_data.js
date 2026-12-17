/* Checks a refilled page against the workbook, before anyone sees it.

     node check_page_data.js [approved page folder] [refilled page folder] [tables.json]

   The approved page is the one the client OK'd on sample data. For every block of the refilled page it checks:
     1. Its tables are set to Checked in the workbook.
     2. Its entry in data.js has the same shape as on the approved page, so the page still draws.
     3. Every number in it is in one of its tables (rounded as the page writes it), or in their base or note.
     4. Nothing is left over from the sample data. A text the block's tables hold is never a leftover.
   "About this report" has no table: its texts with a number that read the same as on the sample page are listed.
   A column of a checked table is listed when fewer than half of its numbers are in the blocks that use the table.
   It prints one line per block, then what a person has to judge. It changes nothing. */
const fs = require('fs');
const path = require('path');
const { loadData } = require('./page_data.js');

const [oldDir, newDir, tablesFile] = process.argv.slice(2);
if (!tablesFile) { console.log('use: node check_page_data.js [approved page folder] [refilled page folder] [tables.json]'); process.exit(1); }
const W = JSON.parse(fs.readFileSync(tablesFile, 'utf8'));
const oldD = loadData(path.join(oldDir, 'data.js')), newD = loadData(path.join(newDir, 'data.js'));
const html = f => fs.readFileSync(path.join(f, 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const blocksOf = h => [...h.matchAll(/<div[^>]*data-kit="([^"]+)"[^>]*>/g)].map(m => ({
  kind: m[1], src: (m[0].match(/data-src="([^"]+)"/) || [])[1], points: ((m[0].match(/data-points="([^"]*)"/) || [])[1] || '').split(/\s+/).filter(Boolean) }));
const oldHtml = html(oldDir), newHtml = html(newDir);
const oldBlocks = blocksOf(oldHtml), newBlocks = blocksOf(newHtml);

const SETTINGS = new Set(['show', 'recent', 'href', 'id', 'color', 'cols', 'max', 'dp']);   // how the block is laid out, not data (dp: decimals shown)
const MONTH = '(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*';
const MULT = { K: 1e3, M: 1e6, B: 1e9 };

/* The numbers written in a text: [{v, tol, pct}], dates and years left out. */
function tokens(s, noRanges) {
  let t = String(s).replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
    .replace(new RegExp('\\b\\d{1,2}(?:st|nd|rd|th)?\\s+' + MONTH + '\\b(?:\\s+\\d{4})?', 'g'), ' ')
    .replace(new RegExp('\\b' + MONTH + '\\s+\\d{1,2}\\b(?:,?\\s+\\d{4})?', 'g'), ' ')
    .replace(new RegExp('\\b' + MONTH + '\\s+\\d{4}\\b', 'g'), ' ');
  if (noRanges) t = t.replace(/\b(?:under|over|below|above|up to|at least)\s+\d[\d,.]*\s?[KMB]?\b/gi, ' ')
    .replace(/\b\d[\d,.]*\s?[KMB]?\s*(?:to|–|—|-)\s*\d[\d,.]*\s?[KMB]?\b/gi, ' ')
    .replace(/\b\d[\d,.]*\s?[KMB]?\s*(?:and over|and more|and up|or more)\b/gi, ' ');
  const out = [];
  for (const m of t.matchAll(/(?<![A-Za-z0-9_.@#])(\d[\d,]*(?:\.\d+)?)\s?([KMB])?\b(\s?%)?/g)) {
    const raw = m[1].replace(/,/g, '');
    if (!m[2] && !m[3] && /^(19|20)\d\d$/.test(raw) && !m[1].includes(',')) continue;   // a year
    const d = (raw.split('.')[1] || '').length, mult = MULT[m[2]] || 1;
    out.push({ v: parseFloat(raw) * mult, tol: 0.5 * Math.pow(10, -d) * mult + 1e-9, pct: !!m[3], text: m[0].trim() });
  }
  return out;
}
function numTok(n) {
  const d = (String(n).split('.')[1] || '').length;
  return { v: n, tol: 0.5 * Math.pow(10, -d) + 1e-9, pct: Math.abs(n) <= 100, text: String(n) };
}

/* What a block may show: the numbers and texts of its tables, with their base and note. */
function pool(names) {
  const nums = [], texts = new Set();
  const add = c => {
    if (typeof c === 'number') nums.push(c);
    else if (typeof c === 'string') { texts.add(c.trim()); tokens(c).forEach(t => nums.push(t.v)); }
  };
  for (const n of names) {
    const t = W.tables[n];
    t.header.forEach(add); t.rows.forEach(r => r.forEach(add)); add(t.base); add(t.note);
  }
  return { nums, texts };
}
const found = (tok, P) => P.nums.some(c => Math.abs(c - tok.v) <= tok.tol || (tok.pct && Math.abs(c * 100 - tok.v) <= tok.tol));
function traced(leaf, P) {
  if (typeof leaf === 'number') return found(numTok(leaf), P);
  const s = leaf.trim(), cut = s.replace(/…$/, '').trim();
  if (P.texts.has(s) || [...P.texts].some(t => cut.length >= 12 && t.startsWith(cut))) return true;
  return tokens(s).every(t => found(t, P));
}

function leaves(v, p, out) {
  if (Array.isArray(v)) v.forEach((x, i) => leaves(x, p.concat(i), out));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => leaves(v[k], p.concat(k), out));
  else out.push([p, v]);
  return out;
}
const at = (v, p) => p.reduce((a, k) => (a == null ? undefined : a[k]), v);
const kindOf = v => Array.isArray(v) ? 'list' : v === null ? 'empty' : typeof v;
function shape(a, b, p, out) {
  if (kindOf(a) !== kindOf(b)) { out.push(p.join('.') + ': ' + kindOf(a) + ' on the approved page, ' + kindOf(b) + ' now'); return out; }
  if (Array.isArray(a)) { if (a.length && b.length) b.forEach((x, i) => shape(a[Math.min(i, a.length - 1)], x, p.concat(i), out)); }
  else if (a && typeof a === 'object') {
    const ka = Object.keys(a), kb = Object.keys(b);
    const keyed = ka.some(k => /[|]/.test(k)) || kb.some(k => /[|]/.test(k));   // sets keyed by a switch's options
    if (keyed) kb.forEach(k => shape(a[k] !== undefined ? a[k] : a[ka[0]], b[k], p.concat(k), out));
    else {
      ka.filter(k => !(k in b)).forEach(k => out.push(p.concat(k).join('.') + ': on the approved page, missing now'));
      kb.filter(k => !(k in a)).forEach(k => out.push(p.concat(k).join('.') + ': new, not on the approved page'));
      ka.filter(k => k in b).forEach(k => shape(a[k], b[k], p.concat(k), out));
    }
  }
  return out;
}

const tablesFor = b => {
  if (b.kind === 'header') return Object.keys(W.tables).filter(n => /^T_S\d+_Header/.test(n));
  if (b.kind === 'findings') return Object.keys(W.tables).filter(n => /^T_S\d+_Key_findings/.test(n));
  return Object.keys(W.tables).filter(n => W.tables[n].data_points.some(d => b.points.includes(d)));
};

let stops = 0;
const judge = [], left = [], shapes = [], aboutSame = [];
console.log('block                      tables                                   numbers  in the workbook  left from sample  not in the workbook');
for (const b of newBlocks) {
  const names = tablesFor(b), label = (b.src || b.kind).padEnd(26);
  if (b.kind === 'method') {
    const same = b.src in newD && b.src in oldD ? leaves(newD[b.src], [b.src], []).filter(([p, v]) => typeof v === 'string' && tokens(v).length && at(oldD, p) === v) : [];
    same.forEach(([p, v]) => aboutSame.push(p.join('.') + ' = ' + JSON.stringify(v.length > 90 ? v.slice(0, 90) + '…' : v)));
    console.log(label + ' written from the plan: no table. Texts with a number that read as on the sample page: ' + same.length); continue;
  }
  if (!names.length) { console.log(label + ' NO TABLE in the workbook for ' + (b.points.join(' ') || 'this block')); stops++; continue; }
  const notReady = names.filter(n => !['Checked', 'Not available'].includes(W.tables[n].status));
  const checked = names.filter(n => W.tables[n].status === 'Checked');
  if (notReady.length || !checked.length) {
    console.log(label + ' NOT READY: ' + names.map(n => n + ' is ' + W.tables[n].status).join(', '));
    stops++; continue;
  }
  if (!(b.src in newD)) { console.log(label + ' NO ENTRY "' + b.src + '" in data.js'); stops++; continue; }
  const sh = b.src in oldD ? shape(oldD[b.src], newD[b.src], [b.src], []) : [b.src + ': not on the approved page'];
  sh.forEach(s => shapes.push(s.replace(/\.\d+(?=\.|:)/g, '.*')));
  const P = pool(checked);
  let n = 0, ok = 0, lo = 0, nw = 0;
  for (const [p, v] of leaves(newD[b.src], [b.src], [])) {
    if (SETTINGS.has(String(p[p.length - 1]))) continue;
    if (typeof v === 'string' && /@example\./.test(v) && !P.texts.has(v.trim()) && !P.texts.has(v.trim().replace(/^@/, ''))) { left.push(p.join('.') + ' = ' + JSON.stringify(v)); lo++; n++; continue; }
    if (typeof v !== 'number' && !(typeof v === 'string' && /\d/.test(v) && tokens(v).length)) continue;
    n++;
    if (traced(v, P)) { ok++; continue; }
    const was = at(oldD, p);
    const line = p.join('.') + ' = ' + JSON.stringify(typeof v === 'string' && v.length > 90 ? v.slice(0, 90) + '…' : v);
    if (was === v) { left.push(line); lo++; } else { judge.push(line); nw++; }
  }
  console.log(label + ' ' + checked.join(' ').padEnd(40) + ' ' + String(n).padStart(7) + ' ' + String(ok).padStart(16) + ' ' + String(lo).padStart(17) + ' ' + String(nw).padStart(20) + (sh.length ? '   shape differs' : ''));
}
const shown = newBlocks.filter(b => b.kind !== 'method' && b.src in newD);
const labels = new Set(Object.values(W.tables).flatMap(t => t.header.concat(...t.rows)).filter(c => typeof c === 'string').map(c => c.trim()));
const unused = [];
for (const n of [...new Set(shown.flatMap(b => tablesFor(b)))].filter(n => W.tables[n].status === 'Checked')) {
  const t = W.tables[n], cols = [], toks = [];
  shown.filter(b => tablesFor(b).includes(n)).forEach(b => leaves(newD[b.src], [b.src], []).forEach(([p, v]) => {
    if (typeof v === 'number') toks.push(numTok(v));
    else if (typeof v === 'string' && !labels.has(v.trim())) tokens(v, true).forEach(k => toks.push(k));   // a label of the workbook, such as "1K to 10K", is not a number
  }));
  t.header.forEach((h, ci) => {
    const cells = t.rows.map(r => r[ci]).filter(c => typeof c === 'number');
    const on = cells.filter(c => toks.some(k => Math.abs(c - k.v) <= k.tol || (k.pct && Math.abs(c * 100 - k.v) <= k.tol))).length;
    if (cells.length && on * 2 < cells.length) cols.push(h + ' (' + on + ' of ' + cells.length + ' on the page)');
  });
  if (cols.length) unused.push(n + ' (' + t.table + '): ' + cols.join(' · '));
}
const allTexts = Object.values(W.tables).flatMap(t => t.header.concat(...t.rows, [t.base, t.note])).filter(c => typeof c === 'string').join(' \n ');
const sampleNames = new Set();
(function walk(v, key) {
  if (Array.isArray(v)) v.forEach(x => walk(x, key));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => walk(v[k], k));
  else if (typeof v === 'string' && ['name', 'h', 'handle', 'brand'].includes(key) && v.length >= 4 && !allTexts.includes(v.replace(/^@/, ''))) sampleNames.add(v.replace(/^@/, ''));
})(oldD, '');
const names = [];
shown.forEach(b => leaves(newD[b.src], [b.src], []).forEach(([p, v]) => {
  if (typeof v !== 'string') return;
  const hit = [...sampleNames].find(nm => v.includes(nm));
  if (hit) names.push(p.join('.') + ' = ' + JSON.stringify(v.length > 80 ? v.slice(0, 80) + '…' : v) + '  ("' + hit + '" is a name from the sample data)');
}));
const gone = oldBlocks.filter(o => !newBlocks.some(b => b.src === o.src && b.kind === o.kind));
const page = [];
if (/sample data|made[- ]up/i.test(newHtml.replace(/<script[\s\S]*?<\/script>/g, ''))) page.push('the page still says "sample data" or "made up" (the tag at the top, the title or the description)');
if (/showKinds\s*=\s*true/.test(newHtml)) page.push('the numbered tags above each block are still on (KIT.showKinds)');
const ex = leaves(newD, [], []).filter(([p, v]) => typeof v === 'string' && /@example\./.test(v) && !newBlocks.some(b => b.src === p[0]));

const list = (title, items, max = 40) => { if (items.length) { console.log('\n' + title + ' (' + items.length + ')'); items.slice(0, max).forEach(i => console.log('  ' + i)); if (items.length > max) console.log('  … and ' + (items.length - max) + ' more'); } };
const shapeLines = Object.entries(shapes.reduce((a, s) => (a[s] = (a[s] || 0) + 1, a), {})).map(([s, n]) => s + (n > 1 ? '  (' + n + ' times)' : ''));
list('Shape differs from the approved page: open these blocks and see that they draw', shapeLines);
list('Left over from the sample data', left);
list('Numbers that are not in the block\'s tables: typed by hand, worked out, or from another table. A person judges each', judge);
list('A name from the sample data that the workbook does not hold: a fixed label of the block, or a leftover', names);
list('Columns of checked tables with fewer than half of their numbers in the blocks that use them: meant, or a figure the page works out its own way', unused);
list('"About this report": texts with a number that read the same as on the sample page. A threshold or a date of the plan stays; an example number does not', aboutSame);
list('Blocks of the approved page that are not on this page', gone.map(g => g.src + ' (' + (g.points.join(' ') || g.kind) + ')'));
list('The page itself', page);
list('Sample names in entries no block uses', ex.map(([p, v]) => p.join('.') + ' = ' + JSON.stringify(v)));
const bad = stops + left.length + page.length;
console.log('\nblocks ' + newBlocks.length + ' · not ready ' + stops + ' · left from the sample ' + left.length + ' · sample names to judge ' + names.length + ' · shape differs ' + shapeLines.length + ' · numbers to judge ' + judge.length + ' · columns not shown ' + unused.length + ' · blocks left out ' + gone.length);
console.log(bad ? 'NOT READY TO SHOW' : 'ready to show, once a person has judged the lists above');
process.exit(bad ? 1 : 0);
