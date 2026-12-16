/* Checks a report's methodology text and makes its files.

     node methodology_build.js [methodology.md] [plan.md] [data-plan.md] [tables.json] [out folder] [--files-only]

   methodology.md is written by /report-methodology from templates/methodology.md. tables.json is today's export of the
   workbook, read by report-page/scripts/workbook_tables.py. --files-only: a job with no page, so no short version;
   such a job has no workbook either, and "-" stands in for tables.json.

   It checks:
     1. The outline is there (Scope and data, What counts as ..., Limitations, Appendix; with --files-only: Scope and data,
        What is in the files, Limitations) and no placeholder of the template is left.
     2. Every term of the plan's Definitions has a row under "Where each definition is": a section of the text, or
        "Not in this report" with the reason.
     3. Every row of the short version says which section it shortens.
     4. Every number in the text is in a table a person set to Checked, or in the plan or the data plan.
        A number that is only in a table that is not Checked stops it.
   It lists what a person has to judge: numbers it could not find, numbers found only in the plan or the data plan,
   square brackets that are not the template's, words that look like the name of a table, a column, a file or a tool,
   the workbook's open lines, and the terms its About tab words differently from the plan.
   A number passes when its value is in a checked table: the script does not know which label it stands next to.

   When nothing stops it, it writes into the out folder:
     methodology.html    the text as a page, for the Google Doc
     preview/index.html  the same with the short version under it, to show before the OK
     about.json          the short version, for the page's "About this report"
     README.md           with --files-only, in place of about.json: the text alone, to go next to the files
   It changes nothing else. */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2), filesOnly = args.includes('--files-only');
const [mdFile, planFile, dataPlanFile, tablesFile, outDir] = args.filter(a => a !== '--files-only');
if (!outDir) { console.log('use: node methodology_build.js [methodology.md] [plan.md] [data-plan.md] [tables.json] [out folder] [--files-only]'); process.exit(1); }
const read = f => fs.readFileSync(f, 'utf8');
const md = read(mdFile).replace(/<!--[\s\S]*?-->/g, ''), plan = read(planFile), dataPlan = read(dataPlanFile), W = tablesFile === '-' ? { tables: {} } : JSON.parse(read(tablesFile));

/* ---------- the text, in blocks ---------- */
const cells = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
function blocks(text) {
  const out = []; let para = [];
  const flush = () => { if (para.length) { out.push({ t: 'p', text: para.join(' ') }); para = []; } };
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i], s = l.trim();
    let m;
    if (!s) { flush(); continue; }
    if ((m = s.match(/^(#{1,3})\s+(.*)$/))) { flush(); out.push({ t: 'h', level: m[1].length, text: m[2].trim() }); continue; }
    if (/^-{3,}$/.test(s)) { flush(); continue; }
    if (s.startsWith('|')) {
      flush(); const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(cells(lines[i])); i++; }
      i--;
      const sep = rows.length > 1 && rows[1].every(c => /^:?-{2,}:?$/.test(c));
      out.push({ t: 'table', head: sep ? rows[0] : null, rows: sep ? rows.slice(2) : rows }); continue;
    }
    if ((m = s.match(/^([-*]|\d+\.)\s+(.*)$/))) {
      flush(); const ordered = /\d/.test(m[1]), last = out[out.length - 1];
      if (last && last.t === 'list' && last.ordered === ordered) last.items.push(m[2]); else out.push({ t: 'list', ordered, items: [m[2]] });
      continue;
    }
    const last = out[out.length - 1];
    if (/^\s{2,}\S/.test(l) && !para.length && last && last.t === 'list') { last.items[last.items.length - 1] += ' ' + s; continue; }   // a list item that runs on
    para.push(s);
  }
  flush(); return out;
}
const B = blocks(md);
const title = (B.find(b => b.t === 'h' && b.level === 1) || {}).text || '';
/* sections: the "##" headings. The doc ends where "On the page" or "Where each definition is" begins */
const TAIL = [/^on the page$/i, /^where each definition is$/i];
const sections = []; let cur = null;
for (const b of B) {
  if (b.t === 'h' && b.level === 2) { cur = { name: b.text, blocks: [], tail: TAIL.some(r => r.test(b.text)) }; sections.push(cur); }
  else if (cur) cur.blocks.push(b);
}
const docSections = sections.filter(s => !s.tail);
const firstTail = B.findIndex(b => b.t === 'h' && b.level === 2 && TAIL.some(r => r.test(b.text)));
const docBlocks = firstTail < 0 ? B : B.slice(0, firstTail);
const tailTable = re => { const s = sections.find(s => re.test(s.name)); const t = s && s.blocks.find(b => b.t === 'table'); return t ? t.rows.filter(r => r.some(c => c)) : null; };
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
const hasSection = n => docSections.some(s => same(s.name, n));
const textOf = b => b.t === 'table' ? [].concat(b.head || [], ...b.rows) : b.t === 'list' ? b.items : [b.text];

const stops = [], lists = [];
const list = (titleLine, items, max = 40) => { if (items.length) lists.push([titleLine, items, max]); };

/* ---------- 1. the outline ---------- */
if (!title) stops.push('no title: the first line is "# [Report title]: methodology"');
for (const [re, name] of [[/^scope and data$/i, 'Scope and data'], [/^limitations$/i, 'Limitations']].concat(filesOnly ? [[/^what is in the files$/i, 'What is in the files']] : [[/^what counts as /i, 'What counts as a [topic] post'], [/^appendix/i, 'Appendix']]))
  if (!docSections.some(s => re.test(s.name))) stops.push('the section "' + name + '" is missing');
const BRACKET = /\[([A-Za-z][^\]\n]{1,60})\](?!\()/g;
const templateFile = path.join(__dirname, '..', '..', '..', '..', 'templates', 'methodology.md');
const ofTemplate = new Set(fs.existsSync(templateFile) ? [...read(templateFile).matchAll(BRACKET)].map(m => m[1]) : []);
const otherBrackets = [];
docBlocks.concat(...sections.filter(s => s.tail).map(s => s.blocks)).forEach(b => textOf(b).forEach(x => {
  for (const m of String(x).matchAll(BRACKET)) {
    const line = '[' + m[1] + ']  in: ' + String(x).slice(0, 70);
    if (ofTemplate.has(m[1])) stops.push('a placeholder of the template is left: ' + line); else otherBrackets.push(line);
  }
}));
list('Square brackets that are not the template\'s: an exact value such as "code [WORD] for" stays; a label nobody filled in, such as [brand 1], does not', otherBrackets);

/* ---------- 2. every definition of the plan has its place ---------- */
function planTerms() {
  const a = plan.search(/^#{2,3}\s*8\.\s*Definitions/m); if (a < 0) return null;
  const rest = plan.slice(a).split('\n').slice(1), out = [];
  let inTable = false, isTerms = false;   // only the table whose heading row starts with "Term": a client's list under the same heading holds no definitions
  for (const l of rest) {
    if (/^#{1,3}\s/.test(l)) break;
    if (!l.trim().startsWith('|')) { inTable = false; continue; }
    const c = cells(l);
    if (!inTable) { inTable = true; isTerms = same(c[0], 'Term'); continue; }
    if (isTerms) out.push(c);
  }
  return out.filter(r => r.length >= 2 && !/^:?-{2,}/.test(r[0]) && r[0]);
}
const terms = planTerms(), where = tailTable(/^where each definition is$/i) || [];
let covered = 0;
if (!terms) stops.push('the plan has no "8. Definitions" section');
else if (!sections.some(s => /^where each definition is$/i.test(s.name))) stops.push('the part "Where each definition is" is missing');
else {
  for (const t of terms) {
    const row = where.find(r => same(r[0], t[0]));
    if (!row) { stops.push('the plan\'s definition "' + t[0] + '" has no row under "Where each definition is"'); continue; }
    if (/^not in this report/i.test(row[1] || '')) { if ((row[1] || '').replace(/^not in this report[:.,\s]*/i, '').length < 4) stops.push('"' + t[0] + '": "Not in this report" needs its reason'); else covered++; continue; }
    if (!hasSection(row[1] || '')) { stops.push('"' + t[0] + '" points to "' + (row[1] || '') + '", which is not a section of the text'); continue; }
    covered++;
  }
  where.filter(r => !terms.some(t => same(t[0], r[0]))).forEach(r => stops.push('"' + r[0] + '" under "Where each definition is" is not a term of the plan\'s Definitions'));
}

/* ---------- 3. the short version ---------- */
const pageRows = tailTable(/^on the page$/i) || [];
if (!filesOnly) {
  if (!pageRows.length) stops.push('the part "On the page" has no rows (a job with no page: run with --files-only)');
  pageRows.forEach(r => { if (!hasSection(r[2] || '')) stops.push('On the page, "' + r[0] + '": it shortens "' + (r[2] || '') + '", which is not a section of the text'); });
}

/* ---------- 4. the numbers ---------- */
const MONTH = '(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*';
const MULT = { K: 1e3, M: 1e6, B: 1e9 };
/* the numbers written in a text, dates and years left out; a number inside a tag, a handle or a code is not one */
function tokens(s) {
  const t = String(s).replace(/https?:\/\/\S+/g, ' ').replace(/`[^`]*`/g, ' ').replace(/\b\d{4}-\d{2}(?:-\d{2})?\b/g, ' ')
    .replace(new RegExp('\\b\\d{1,2}(?:st|nd|rd|th)?\\s+' + MONTH + '\\b(?:\\s+\\d{4})?', 'g'), ' ')
    .replace(new RegExp('\\b' + MONTH + '\\s+\\d{1,2}\\b(?:,?\\s+\\d{4})?', 'g'), ' ')
    .replace(new RegExp('\\b' + MONTH + '\\s+\\d{4}\\b', 'g'), ' ');
  const out = [];
  for (const m of t.matchAll(/(?<![A-Za-z0-9_.@#])(\d(?:[\d,]*\d)?(?:\.\d+)?)\s?([KMB])?\b(\s?%)?/g)) {
    const raw = m[1].replace(/,/g, '');
    if (!m[2] && !m[3] && /^(19|20)\d\d$/.test(raw) && !m[1].includes(',')) continue;
    const d = (raw.split('.')[1] || '').length, mult = MULT[m[2]] || 1;
    out.push({ v: parseFloat(raw) * mult, tol: 0.5 * Math.pow(10, -d) * mult + 1e-9, pct: !!m[3], text: m[0].trim() });
  }
  return out;
}
function poolOf(values) {
  const nums = [];
  values.forEach(c => { if (typeof c === 'number') nums.push(c); else if (typeof c === 'string') { const x = Number(c.replace(/,/g, '')); if (c.trim() && !isNaN(x)) nums.push(x); tokens(c).forEach(k => nums.push(k.v)); } });
  return nums;
}
const tableValues = t => [].concat(t.header, ...t.rows, [t.base, t.note]);
const all = Object.entries(W.tables);
const checked = poolOf([].concat(...all.filter(([, t]) => t.status === 'Checked').map(([, t]) => tableValues(t))));
const notChecked = all.filter(([, t]) => t.status !== 'Checked').map(([n, t]) => [n, poolOf(tableValues(t))]);
const fromPlans = poolOf([plan, dataPlan]);
const hit = (pool, k) => pool.some(c => Math.abs(c - k.v) <= k.tol || (k.pct && Math.abs(c * 100 - k.v) <= k.tol));
const count = { all: 0, checked: 0, plans: 0 }, judge = [], plansOnly = [];
const trace = (text, place) => tokens(text).forEach(k => {
  count.all++;
  if (hit(checked, k)) { count.checked++; return; }
  const line = '"' + k.text + '"  ' + place + ': ' + String(text).replace(/\s+/g, ' ').slice(0, 80);
  if (hit(fromPlans, k)) { count.plans++; plansOnly.push(line); return; }
  const only = notChecked.filter(([, p]) => hit(p, k)).map(([n]) => n);
  if (only.length) stops.push('a number from a table that is not Checked (' + only.join(', ') + '): ' + line); else judge.push(line);
});
docSections.forEach(s => s.blocks.forEach(b => textOf(b).forEach(x => trace(x, s.name))));
const firstH2 = docBlocks.findIndex(b => b.t === 'h' && b.level === 2);
docBlocks.slice(0, firstH2 < 0 ? 0 : firstH2).filter(b => b.t !== 'h').forEach(b => textOf(b).forEach(x => trace(x, 'the opening')));
if (!filesOnly) pageRows.forEach(r => trace(r[1] || '', 'On the page, ' + r[0]));
list('Numbers that are in no checked table, nor in the plan or the data plan: typed, worked out here, or wrong. A person judges each', judge);
list('Numbers found only in the plan or the data plan, not in a checked table. A threshold or a count of what a rule left out belongs there; a figure of the report does not', plansOnly, 60);

/* ---------- words the reader doesn't need ---------- */
const tool = [];
docBlocks.concat(filesOnly ? [] : [{ t: 'table', head: null, rows: pageRows.map(r => [r[1] || '']) }]).forEach(b => textOf(b).forEach(x => {
  const s = String(x).replace(/https?:\/\/\S+/g, ' '), bare = s.replace(/`[^`]*`/g, ' ').replace(/[@#][\w.]+/g, ' '), found = new Set();
  for (const m of s.matchAll(/`([^`]+)`/g)) found.add('`' + m[1] + '`');
  for (const m of bare.matchAll(/(?<![\w.])(?:[A-Za-z][A-Za-z0-9]*\.)?[A-Za-z][A-Za-z0-9]*(?:_[A-Za-z0-9]+)+\b|\b[\w-]+\.(?:py|js|json|csv|parquet|xlsx|md)\b|\b[a-z]{3,}\.[a-z]{3,}\b|\b(?:ClickHouse|parquet|SQL|scrapes?d?)\b/g)) found.add(m[0]);
  found.forEach(f => tool.push(f + '  in: ' + s.replace(/\s+/g, ' ').slice(0, 70)));
}));
list('Words that look like the name of a table, a column, a file or a tool. The reader doesn\'t need them; a model\'s name stays', tool);

/* ---------- what the workbook still says ---------- */
list('Still open on the workbook\'s first tab: each one is under Limitations, or is settled first', (W.open || []).map(r => r.filter(c => c != null).join(' · ').slice(0, 200)));
list('The workbook\'s About tab says these differ from the plan: the plan is brought in line first', (W.about || []).filter(r => r[2] != null && String(r[2]).trim()).map(r => r[0] + ': ' + String(r[2]).slice(0, 160)));
const norm = s => String(s == null ? '' : s).replace(/`/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const aboutRows = (W.about || []).filter(r => r[0]), stale = [];
if (terms && aboutRows.length) {
  terms.forEach(t => { const r = aboutRows.find(a => same(String(a[0]), t[0])); if (!r) stale.push(t[0] + ': not on the About tab'); else if (norm(r[1]) !== norm(t[1])) stale.push(t[0] + ': worded differently'); });
  aboutRows.filter(a => !terms.some(t => same(t[0], String(a[0])))).forEach(a => stale.push(a[0] + ': on the About tab, not in the plan'));
}
list('The workbook\'s About tab doesn\'t read as the plan\'s Definitions for these terms. The text follows the plan; the tab is brought in line by /report-workbook', stale);

/* ---------- print ---------- */
const words = docBlocks.reduce((n, b) => n + textOf(b).join(' ').split(/\s+/).filter(Boolean).length, 0);
console.log('section'.padEnd(52) + 'words');
docSections.forEach(s => console.log(s.name.slice(0, 50).padEnd(52) + s.blocks.reduce((n, b) => n + textOf(b).join(' ').split(/\s+/).filter(Boolean).length, 0)));
lists.forEach(([t, items, max]) => { console.log('\n' + t + ' (' + items.length + ')'); items.slice(0, max).forEach(i => console.log('  ' + i)); if (items.length > max) console.log('  … and ' + (items.length - max) + ' more'); });
if (stops.length) { console.log('\nStops (' + stops.length + ')'); stops.forEach(s => console.log('  ' + s)); }
console.log('\nsections ' + docSections.length + ' · words ' + words + ' · numbers ' + count.all + ': in checked tables ' + count.checked + ', in the plan or the data plan ' + count.plans + ', to judge ' + judge.length +
  ' · definitions placed ' + covered + ' of ' + (terms ? terms.length : 0) + (filesOnly ? '' : ' · rows for the page ' + pageRows.length) + ' · words to judge ' + tool.length + ' · stops ' + stops.length);
if (stops.length) { console.log('NOT READY TO SHOW: nothing was written'); process.exit(1); }

/* ---------- write ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
const TD = ' style="border:1px solid #c8ccd4;padding:5px 8px;vertical-align:top"';
function html(bs) {
  return bs.map(b => {
    if (b.t === 'h') return '<h' + b.level + '>' + inline(b.text) + '</h' + b.level + '>';
    if (b.t === 'p') return '<p>' + inline(b.text) + '</p>';
    if (b.t === 'list') return (b.ordered ? '<ol>' : '<ul>') + b.items.map(i => '<li>' + inline(i) + '</li>').join('') + (b.ordered ? '</ol>' : '</ul>');
    return '<table style="border-collapse:collapse">' + (b.head ? '<tr>' + b.head.map(c => '<th' + TD + '>' + inline(c) + '</th>').join('') + '</tr>' : '') +
      b.rows.map(r => '<tr>' + r.map(c => '<td' + TD + '>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</table>';
  }).join('\n');
}
fs.mkdirSync(path.join(outDir, 'preview'), { recursive: true });
const body = html(docBlocks);
fs.writeFileSync(path.join(outDir, 'methodology.html'), '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>' + esc(title) + '</title></head>\n<body>\n' + body + '\n</body></html>\n');
const short = pageRows.map(r => [r[0], r[1]]);
if (!filesOnly) fs.writeFileSync(path.join(outDir, 'about.json'), JSON.stringify({ from: path.basename(mdFile), rows: short }, null, 1) + '\n');
else fs.writeFileSync(path.join(outDir, 'README.md'), md.split(/^## (?:On the page|Where each definition is)\s*$/m)[0].replace(/\n-{3,}\s*$/, '').trim() + '\n');
const CSS = 'body{font:16px/1.55 "IBM Plex Sans",system-ui,sans-serif;color:#131a2a;background:#eaf2fb;margin:0;padding:28px 16px}main{max-width:820px;margin:0 auto;background:#fff;border-radius:16px;padding:32px 36px}' +
  'h1{font:700 30px/1.2 Poppins,system-ui,sans-serif;margin:0 0 6px}h2{font:700 20px/1.3 Poppins,system-ui,sans-serif;margin:34px 0 8px}h3{font-size:16px;margin:22px 0 6px}table{font-size:14px;margin:10px 0 16px;display:block;overflow-x:auto}th{background:#f3f6fb;text-align:left}' +
  'code{font:13px "IBM Plex Mono",monospace;background:#f3f6fb;padding:1px 4px;border-radius:4px}.tag{display:inline-block;font-size:13px;background:#fff2cc;border-radius:999px;padding:3px 12px;margin-bottom:18px}' +
  '.short{margin-top:40px;border-top:2px dashed #c8ccd4;padding-top:8px}.short p.k{color:#5b6475;font-size:14px}@media(max-width:600px){main{padding:22px 16px}h1{font-size:24px}}';
fs.writeFileSync(path.join(outDir, 'preview', 'index.html'), '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + esc(title) + ' (preview)</title>\n' +
  '<meta name="claude:search" content="Preview of a report\'s methodology before the OK: the rules used to select, classify and count, and the short version for the page.">\n<style>' + CSS + '</style></head>\n<body><main>\n' +
  '<span class="tag">Preview: not approved yet</span>\n' + body +
  (filesOnly ? '' : '\n<section class="short"><h2>On the page</h2><p class="k">The short version, for the page\'s "About this report". It is not part of the doc.</p>\n' + html([{ t: 'table', head: ['Term', 'On the page'], rows: short }]) + '</section>') +
  '\n</main></body></html>\n');
console.log('ready to show, once a person has judged the lists above. Written: methodology.html, preview/index.html, ' + (filesOnly ? 'README.md' : 'about.json'));
