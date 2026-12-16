/* Follows a report from what the client asked to what goes out, and writes one list for a person to judge.
   It approves nothing and changes nothing in the report.

     node report_check.js --plan plan.md --out [out folder]
                          [--tables tables.json] [--data-plan data-plan.md]
                          [--approved approved-page folder] [--page page folder]
                          [--methodology methodology.md] [--about about.json] [--read check-read.md]
                          [--skip page,workbook,methodology]

   tables.json is today's export of the workbook, read by report-page/scripts/workbook_tables.py.
   check-read.md is what /report-check read itself, written from templates/check-read.md. A row whose "Found" starts
   with "Nothing" is no finding; one that starts with "Not read" is counted as not read; every other row is a finding.
   A data point whose "Possible?" in the plan is "not planned" is not followed and never counts as shown.
   --skip names the parts the plan's "Steps that apply" row skips; the skill reads that row, the script doesn't.
   A part that is skipped is not expected. A part that applies and is not given is listed as open.

   It follows the chain: ask -> section -> data point -> workbook table and its status -> block on the page.
   It runs the two checkers that exist, on the same export, and takes their counts:
     report-page/scripts/check_page_data.js            the page against the workbook
     report-methodology/scripts/methodology_build.js   the methodology against the plan and the workbook
   It compares what should read the same: the page's "About this report" with about.json, about.json with the
   methodology, the workbook's first tab and About tab with the plan.
   It collects what is open: questions, data team rows, definitions, tables not Checked, the workbook's open lines,
   links the plan doesn't hold.

   It writes into the out folder:
     check.md             the list
     preview/index.html   the same as a page, to show as a link
     page-checker.txt, methodology-checker.txt   what the two checkers printed, in full
   Findings never change the exit code. It stops (exit 1) only when it cannot read what it was given. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');

const A = {}; process.argv.slice(2).forEach((a, i, all) => { if (a.startsWith('--')) A[a.slice(2)] = all[i + 1]; });
const stop = m => { console.log('stopped: ' + m); process.exit(1); };
if (!A.plan || !A.out) stop('use: node report_check.js --plan plan.md --out [out folder] [--tables tables.json] [--data-plan data-plan.md] [--approved folder] [--page folder] [--methodology methodology.md] [--about about.json] [--read check-read.md] [--skip page,workbook,methodology]');
const read = f => { try { return fs.readFileSync(f, 'utf8'); } catch (e) { stop('cannot read ' + f); } };
const SKILLS = path.join(__dirname, '..', '..');

/* ---------- markdown tables ---------- */
const cells = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
function tablesOf(text) {
  const out = []; let cur = null;
  text.replace(/<!--[\s\S]*?-->/g, '').split('\n').forEach(l => {
    if (!/^\s*\|/.test(l)) { cur = null; return; }
    const c = cells(l);
    if (!cur) { cur = { head: c, rows: [] }; out.push(cur); }
    else if (!c.every(x => /^:?-+:?$/.test(x)) && !/^none yet$/i.test(c[0]) && !c.every(x => /^\[.*\]$/.test(x) || !x)) cur.rows.push(c);
  });
  return out;
}
const tableWith = (text, ...cols) => tablesOf(text).find(t => cols.every(c => t.head.some(h => h.toLowerCase().includes(c.toLowerCase())))) || { head: [], rows: [] };
const col = (t, name) => t.head.findIndex(h => h.toLowerCase().includes(name.toLowerCase()));
function ids(cell, p) {
  const out = [], re = new RegExp('\\b' + p + '(\\d+)(?:\\s*(?:to|-|–)\\s*' + p + '?(\\d+))?', 'g'); let m;
  while ((m = re.exec(cell || ''))) for (let i = +m[1]; i <= (m[2] ? +m[2] : +m[1]); i++) out.push(p + i);
  return out;
}
const norm = s => String(s == null ? '' : s).replace(/[`*]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const clip = (s, n = 150) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

/* ---------- the plan ---------- */
const plan = read(A.plan);
const heads = [...plan.matchAll(/^#{2,4} *(\d+)\. .*$/gm)];
const sec = n => { const i = heads.findIndex(h => +h[1] === n); if (i < 0) return ''; const end = [heads[i + 1] && heads[i + 1].index, plan.indexOf('\n## ', heads[i].index + 1)].filter(x => x > 0); return plan.slice(heads[i].index, end.length ? Math.min(...end) : undefined); };
const title = ((plan.match(/^# (.*)$/m) || [])[1] || 'Report').replace(/^Report plan: */i, '').replace(/^./, c => c.toUpperCase());
const statusLine = (plan.match(/^Version .*$/m) || [''])[0];
const basics = {}; tableWith(sec(1), 'Item', 'Detail').rows.forEach(r => { basics[r[0]] = r[1]; });
const steps = basics['Steps that apply'] || '';
const skip = (A.skip || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean), applies = w => !skip.includes(w);
const asks = tableWith(sec(2), 'Ask').rows.map(r => ({ id: r[0], text: r[1] }));
const sections = tableWith(sec(3), 'Section', 'Answers').rows.map(r => ({ id: r[0], name: r[1], all: /\ball\b/i.test(r[2]), answers: ids(r[2], 'A') }));
const points = tableWith(sec(7), 'ID', 'Definition').rows.map(r => ({ id: r[0], secs: ids(r[1], 'S'), name: r[2], source: r[4] || '', planned: !/^(not planned|no)\b/i.test(r[5] || '') }));
const sectionName = id => { const s = sections.find(x => x.id === id); return s ? id + ' ' + s.name : id; };
if (!asks.length || !sections.length || !points.length) stop('the plan has no asks, no sections or no data points in the template\'s tables (sections 2, 3 and 7)');

/* ---------- findings ---------- */
const differs = [], open = [], judge = [], checked = [];
const D = (what, where, fix) => differs.push([what, where, fix]);
const O = (what, where, who) => open.push([what, where, who]);
const J = (what, where) => judge.push([what, where]);
const C = (what, result) => checked.push([what, result]);

if (/\bdraft\b/i.test(statusLine)) D('The plan is still a draft', 'Plan, status line', 'The person gives the plan its OK through /report-plan');
if (!steps) J('The plan has no "Steps that apply" row' + (skip.length ? '; the check was told to skip: ' + skip.join(', ') : ', so every part is expected'), 'Plan, Basics');
C('The plan\'s "Steps that apply" row', (steps || 'not in the plan') + (skip.length ? '. Skipped in this check: ' + skip.join(', ') : '. Nothing skipped in this check'));

/* ---------- the workbook ---------- */
const W = A.tables ? JSON.parse(read(A.tables)) : null;
const tablesOfPoint = {};
if (W) Object.entries(W.tables).forEach(([name, t]) => (t.data_points || []).forEach(d => (tablesOfPoint[d] = tablesOfPoint[d] || []).push({ name, ...t })));
const allChecked = d => (tablesOfPoint[d] || []).length > 0 && tablesOfPoint[d].every(t => t.status === 'Checked');
const statusOf = d => [...new Set((tablesOfPoint[d] || []).map(t => t.status))].join(' and ') || 'no table';
if (!W && applies('workbook')) O('The workbook was not given to the check, so no table was read', 'Today\'s export', 'Report maker');

/* ---------- the page ---------- */
let blocks = null, REPORT = null;
if (A.page) {
  const html = read(path.join(A.page, 'index.html'));
  const comments = [...html.matchAll(/<!--[\s\S]*?-->/g)].map(m => [m.index, m.index + m[0].length]);
  const attr = (tag, a) => (tag.match(new RegExp('\\b' + a + '="([^"]*)"')) || [])[1] || '';
  blocks = [...html.matchAll(/<[^<>]*\bdata-kit="[^"]*"[^<>]*>/g)].map(m => ({ kit: attr(m[0], 'data-kit'), src: attr(m[0], 'data-src'), points: ids(attr(m[0], 'data-points'), 'D'), live: !comments.some(([a, b]) => m.index >= a && m.index < b) }));
  const w = {}; try { vm.runInNewContext(read(path.join(A.page, 'data.js')), { window: w }); } catch (e) { stop('the page\'s data.js does not run: ' + e.message); }
  REPORT = w.REPORT || {};
} else if (applies('page')) O('The page was not given to the check, so it was not read', 'The report\'s page folder', 'Report maker');
const onPage = d => blocks && blocks.some(b => b.live && b.points.includes(d));
const leftOut = d => blocks && blocks.some(b => !b.live && b.points.includes(d));

/* ---------- the chain: ask -> section -> data point -> table -> block ---------- */
const known = new Set(points.map(p => p.id));
points.forEach(p => {
  const where = p.id + ' ' + p.name + (p.secs[0] ? ', ' + sectionName(p.secs[0]) : '');
  if (!p.secs.length || p.secs.some(s => !sections.some(x => x.id === s))) D('The data point names no section of the plan', where, 'The plan, through /report-plan');
  if (!p.planned) return;
  if (W && !tablesOfPoint[p.id]) D('The data point has no table in the workbook', where, '/report-workbook adds the table');
  if (blocks && W && onPage(p.id) && tablesOfPoint[p.id] && !allChecked(p.id)) D('On the page, and its table is ' + statusOf(p.id) + ', not Checked', where, 'A person sets Checked, or stage 3 of /report-page leaves the block out');
  if (blocks && W && !onPage(p.id) && allChecked(p.id)) J((leftOut(p.id) ? 'Checked in the workbook, and its block is left out of the page' : 'Checked in the workbook, and no block of the page names it') + ': meant, or forgotten?', where);
  if (blocks && !onPage(p.id) && !leftOut(p.id) && !allChecked(p.id)) J('No block of the page names it, shown or left out: workbook only, or dropped?', where);
});
if (blocks) blocks.forEach(b => b.points.filter(d => !known.has(d)).forEach(d => D('A block of the page names ' + d + ', which the plan doesn\'t have', 'Page, block "' + b.src + '"', 'The plan first, then the page')));
sections.filter(s => !s.all && !points.some(p => p.secs.includes(s.id))).forEach(s => D('The section has no data point', sectionName(s.id), 'The plan, through /report-plan'));
/* what waits, one line per section */
sections.forEach(s => {
  const wait = points.filter(p => p.planned && p.secs.includes(s.id) && W && tablesOfPoint[p.id] && !allChecked(p.id) && !(blocks && onPage(p.id)));
  if (!wait.length) return;
  const src = [...new Set(wait.flatMap(p => tablesOfPoint[p.id].map(t => t.source)))].join('; '), st = [...new Set(wait.map(p => statusOf(p.id)))].join(', ');
  O('Not in this version: ' + wait.map(p => p.id).join(' ') + '. Tables ' + st + ', source ' + src, sectionName(s.id), /data team/i.test(src) ? 'Data team, then /report-data' : /client/i.test(src) ? 'Client' : 'Report maker, through /report-data');
});
if (W) Object.entries(W.tables).filter(([, t]) => !(t.data_points || []).length && t.status !== 'Checked').forEach(([, t]) => O('The table "' + t.table + '" is ' + t.status + ', not Checked', 'Workbook, tab ' + t.tab, 'Report maker'));
const askRows = asks.map(a => {
  const ss = sections.filter(s => !s.all && s.answers.includes(a.id));
  if (!ss.length) D('No section answers the ask', a.id + ' ' + clip(a.text, 90), 'The plan, through /report-plan');
  const ps = points.filter(p => p.secs.some(s => ss.some(x => x.id === s)));
  const state = p => !p.planned ? 'not planned in the plan' : !W ? 'listed' : !tablesOfPoint[p.id] ? 'no table' : blocks ? (onPage(p.id) ? (allChecked(p.id) ? 'shown' : 'shown, not checked') : 'not shown') : (allChecked(p.id) ? 'checked' : 'not checked');
  const good = ps.filter(p => ['shown', 'checked', 'listed'].includes(state(p))), rest = ps.filter(p => !good.includes(p));
  return [a.id + ' ' + clip(a.text, 110), ss.map(s => s.id).join(' ') || '-', good.map(p => p.id).join(' ') || '-', rest.map(p => p.id + ' ' + p.name + ' (' + (state(p) === 'not shown' ? statusOf(p.id) : state(p)) + ')').join(' · ') || '-'];
});
C('Every ask has a section, every section a data point, every data point a table', asks.length + ' asks, ' + sections.length + ' sections, ' + points.length + ' data points' + (W ? ', ' + Object.keys(W.tables).length + ' tables' : ''));
if (blocks) C('Every data point against the blocks of the page', blocks.filter(b => b.live).length + ' blocks shown, ' + blocks.filter(b => !b.live).length + ' left out');

/* ---------- what should read the same ---------- */
const rowsDiffer = (a, b) => { const out = [], B = new Map(b.map(r => [norm(r[0]), r])); a.forEach(r => { const o = B.get(norm(r[0])); if (!o) out.push(r[0] + ' (only in the first)'); else if (norm(o[1]) !== norm(r[1])) out.push(r[0]); B.delete(norm(r[0])); }); B.forEach(r => out.push(r[0] + ' (only in the second)')); return out; };
const about = A.about ? JSON.parse(read(A.about)).rows || [] : null;
if (blocks) {
  const m = blocks.find(b => b.live && b.kit === 'method'), pageRows = m && REPORT[m.src] ? REPORT[m.src].rows || [] : null;
  if (pageRows && about) { const d = rowsDiffer(pageRows, about); if (d.length) D('The page\'s "About this report" doesn\'t read as the methodology\'s short version (first: the page, second: about.json): ' + d.join(' · '), 'Page, "About this report"', 'Stage 3 of /report-page again from step 5'); C('The page\'s "About this report" against about.json', d.length ? d.length + ' rows differ' : pageRows.length + ' rows, the same'); }
  else if (applies('methodology') && !about) O('The page\'s "About this report" could not be compared: no about.json was given', 'about.json', 'Report maker, through /report-methodology');
}
if (W) {
  const d = Object.keys(W.basics || {}).filter(k => basics[k] && norm(basics[k]) !== norm(W.basics[k]));
  if (d.length) D('The workbook\'s first tab doesn\'t read as the plan\'s Basics: ' + d.join(' · '), 'Workbook, first tab', '/report-workbook brings the first tab in line');
  const defs = tableWith(sec(8), 'Term', 'Rule').rows, tab = (W.about || []).filter(r => r[0]), t = rowsDiffer(defs, tab).map(x => x.replace('(only in the first)', '(not on the tab)').replace('(only in the second)', '(not in the plan)'));
  if (t.length) D('The workbook\'s About tab doesn\'t read as the plan\'s Definitions for ' + t.length + ' terms: ' + t.join(' · '), 'Workbook, About tab', '/report-workbook brings the tab in line; the plan is the source');
  C('The workbook\'s first tab and About tab against the plan', (d.length + t.length) ? d.length + ' rows of Basics and ' + t.length + ' terms differ' : 'the same');
}

/* ---------- what is open ---------- */
tablesOf(sec(4)).filter(t => col(t, 'Question') >= 0).forEach(t => {
  const a = col(t, 'Answer'), who = col(t, 'Who can answer');
  t.rows.filter(r => a < 0 || !r[a] || /^(none|no answer|not yet|open|waiting|\?|-)/i.test(r[a])).forEach(r => O('Open question ' + r[0] + ': ' + clip(r[col(t, 'Question')], 120), 'Plan, section 4', who >= 0 ? r[who] : 'See the plan'));
});
{ const t = tableWith(sec(6), 'Answer'), a = col(t, 'Answer');
  t.rows.filter(r => !r[a] || /^(none|no answer|not yet|not asked|open|waiting|asked|to check|\?|-)/i.test(r[a])).forEach(r => O('No answer from the data team: ' + clip(r[0], 100), 'Plan, section 6', 'Data team')); }
{ const t = tableWith(sec(8), 'Term', 'Status'), s = col(t, 'Status'), p = t.rows.filter(r => /proposed|open/i.test(r[s] || ''));
  if (p.length) O('Definitions the plan still marks proposed or open: ' + p.map(r => r[0] + ' (' + r[s] + ')').join(' · '), 'Plan, section 8', 'Report maker; the client where the plan says so'); }
{ const t = tableWith(sec(9), 'Link'), l = col(t, 'Link'), p = t.rows.filter(r => !r[l]);
  if (p.length) O('No link in the plan for: ' + p.map(r => clip(r[0].replace(/\s*\(.*\)$/, ''), 40)).join(' · '), 'Plan, "Where it lives"', 'Report maker'); }
const openLines = W ? (W.open || []).filter(r => r.some(Boolean)).map(r => [String(r[2] || '').replace(/\s+/g, ' ').trim(), [r[0], r[1]].filter(Boolean).join(', ')]) : [];
C('Open things in the plan and on the workbook\'s first tab', open.length + ' in the plan and the tables, ' + openLines.length + ' open lines on the first tab');

/* ---------- the two checkers, on the same export ---------- */
fs.mkdirSync(path.join(A.out, 'preview'), { recursive: true });
const printed = [];
const run = (name, script, args) => { const r = spawnSync('node', [path.join(SKILLS, script), ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); const out = (r.stdout || '') + (r.stderr || ''); fs.writeFileSync(path.join(A.out, name + '.txt'), out); printed.push([name, out]); return { code: r.status, out, lines: out.trim().split('\n') }; };
const under = (lines, re) => { const i = lines.findIndex(l => re.test(l)), out = []; for (let k = i + 1; i >= 0 && k < lines.length && /^\s+\S/.test(lines[k]); k++) out.push(lines[k].trim()); return out; };
const num = (line, label) => { const m = line.match(new RegExp(label + ' (\\d+)')); return m ? +m[1] : 0; };
if (A.page && A.approved && W) {
  const r = run('page-checker', 'report-page/scripts/check_page_data.js', [A.approved, A.page, A.tables]), counts = r.lines[r.lines.length - 2] || '';
  if (r.code !== 0) D('The page checker stops: ' + [...r.lines.filter(l => / NOT READY: /.test(l)).map(l => l.replace(/\s+/g, ' ').trim()), ...under(r.lines, /^The page itself/), ...(num(counts, 'left from the sample') ? [num(counts, 'left from the sample') + ' numbers or texts left from the sample data'] : [])].map(l => clip(l, 170)).slice(0, 6).join(' · '), 'Page: the page checker\'s lists, at the end', 'Stage 3 of /report-page');
  [['sample names to judge', 'names from the sample data that the workbook doesn\'t hold'], ['shape differs', 'places in the page\'s data that are shaped differently than on the approved page'], ['numbers to judge', 'numbers on the page that are not in their block\'s tables'], ['columns not shown', 'checked tables with columns the page mostly doesn\'t show']]
    .forEach(([k, text]) => { const n = num(counts, k); if (n) J(n + ' ' + text, 'Page: the page checker\'s lists, at the end'); });
  C('The page against today\'s workbook (page checker)', r.code === 0 ? clip(counts, 220) : 'it stops');
} else if (A.page) O('The page checker did not run: it needs the approved page on sample data and today\'s export', 'The approved page folder', 'Report maker');
if (A.methodology) {
  const filesOnly = !applies('page'), mo = path.join(A.out, 'methodology');
  if (!A['data-plan']) stop('--methodology needs --data-plan');
  const r = run('methodology-checker', 'report-methodology/scripts/methodology_build.js', [A.methodology, A.plan, A['data-plan'], A.tables || '-', mo, ...(filesOnly ? ['--files-only'] : [])]), counts = r.lines[r.lines.length - 2] || '';
  if (r.code !== 0) { const why = under(r.lines, /^Stops \(/); D('The methodology checker stops (' + why.length + '): ' + why.slice(0, 4).map(l => clip(l, 150)).join(' · ') + (why.length > 4 ? ' · and ' + (why.length - 4) + ' more' : ''), 'Methodology: its checker\'s lists, at the end', '/report-methodology'); }
  else {
    const n = (counts.match(/to judge (\d+)/) || [0, 0])[1], w = num(counts, 'words to judge');
    if (+n) J(n + ' numbers in the methodology that no checked table, plan or data plan holds', 'Methodology: its checker\'s lists, at the end');
    if (w) J(w + ' words in the methodology that look like the name of a table, a column, a file or a tool', 'Methodology: its checker\'s lists, at the end');
  }
  const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  const top = read(A.methodology).split('\n').slice(0, 12).join('\n'), dm = top.match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})\b/m), iso = top.match(/^(\d{4}-\d{2}-\d{2})\b/m);
  const written = dm && MONTHS.includes(dm[2].toLowerCase()) ? dm[3] + '-' + String(MONTHS.indexOf(dm[2].toLowerCase()) + 1).padStart(2, '0') + '-' + dm[1].padStart(2, '0') : iso ? iso[1] : '';
  const later = W && written ? Object.values(W.tables).filter(t => t.status === 'Checked' && /^\d{4}-\d{2}-\d{2}/.test(String(t.filled_on || '')) && String(t.filled_on).slice(0, 10) > written) : [];
  if (later.length) D('The methodology is dated ' + written + ', and these checked tables were filled after it: ' + later.map(t => t.table + ' (' + String(t.filled_on).slice(0, 10) + ')').join(' · '), 'Methodology, date line', '/report-methodology writes those sections again from the workbook');
  if (W) C('The methodology\'s date against the days the checked tables were filled', written ? 'methodology ' + written + ': ' + (later.length ? later.length + ' tables filled after it' : 'no checked table was filled after it') : 'not compared: no date was read under the methodology\'s title');
  C('The methodology against the plan and today\'s workbook (methodology checker)', r.code === 0 ? clip(counts, 240) : 'it stops');
  /* the short version is read from the text itself, so this still runs when the checker stops */
  const text = read(A.methodology).replace(/<!--[\s\S]*?-->/g, ''), at = text.search(/^## On the page\s*$/m), shortRows = at < 0 ? null : tableWith(text.slice(at), 'Term', 'On the page').rows.map(x => [x[0], x[1]]);
  if (shortRows && about) { const d = rowsDiffer(about, shortRows); if (d.length) D('about.json is older than the methodology (first: about.json, second: the methodology as it reads now): ' + d.join(' · '), 'about.json', '/report-methodology, then stage 3 of /report-page from step 5'); C('about.json against the methodology as it reads now', d.length ? d.length + ' rows differ' : 'the same'); }
} else if (applies('methodology')) O('The methodology was not given to the check, so it was not read', 'methodology.md', 'Report maker, through /report-methodology');

/* ---------- names of tables, columns and tools on the page ---------- */
if (REPORT) {
  const hits = []; (function walk(v, k) { if (typeof v === 'string') { const s = v.replace(/https?:\/\/\S+/g, '').replace(/[@#][\w.]+/g, ''); const m = s.match(/\b(?:silver|gold|bronze)\.\w+|\b[a-z]+_[a-z_]+\b|\bClickHouse\b|\bparquet\b|\bSQL\b/); if (m && !/url|href|src|id$/i.test(k)) hits.push('"' + m[0] + '" in ' + k); } else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, vv]) => walk(vv, k ? k + '.' + kk : kk)); })(Object.fromEntries((blocks || []).filter(b => b.live && REPORT[b.src]).map(b => [b.src, REPORT[b.src]])), '');
  if (hits.length) J(hits.length + ' texts on the page with a word that looks like the name of a table, a column or a tool: ' + hits.slice(0, 5).join(' · '), 'Page');
  C('Names of tables, columns and tools in the page\'s texts', hits.length ? hits.length + ' to judge' : 'none found');
}

/* ---------- what the skill read, and what is left for the person ---------- */
let readRows = [], personRows = [], notRead = 0;
const unread = f => !f || /^\[.*\]$/.test(f) || /^not read\b/i.test(f);
if (A.read) {
  const t = read(A.read), r = tableWith(t, 'Read', 'Found'), p = tableWith(t, 'Check', 'Done');
  readRows = r.rows.map(x => [x[0], x[1], x[col(r, 'Found')], x[col(r, 'Who')] || '']);
  notRead = readRows.filter(x => unread(x[2])).length;
  personRows = p.rows.map(x => [x[0], x[1] || '']);
}
const found = readRows.filter(x => !unread(x[2]) && !/^(nothing|none|no difference|-)/i.test(x[2]));
C('Read by the skill (templates/check-read.md)', A.read ? readRows.length + ' rows: ' + found.length + ' with a finding' + (notRead ? ', ' + notRead + ' not read' : '') : 'not done: no check-read.md was given');
C('The numbers against the database', 'Not part of this check. /report-data checks them when it fills the workbook. The export doesn\'t say who set a table to Checked');
C('How the page and the doc look, and whether the links and the password work', 'For the person: section 6');

/* ---------- the list ---------- */
const today = new Date().toISOString().slice(0, 10);
const given = [['plan', A.plan], ['data plan', A['data-plan']], ['workbook export' + (W && W.read_on ? ' read on ' + W.read_on : ''), A.tables], ['approved page', A.approved], ['page', A.page], ['methodology', A.methodology], ['about.json', A.about]].filter(x => x[1]).map(x => x[0]).join(', ');
const numbered = rows => rows.map((r, i) => [String(i + 1), ...r]);
const parts = [
  { h: '1. Doesn\'t agree', p: 'Two files say different things, or a rule of the process is not met. Each is settled or decided by a person before the report goes out.', head: ['#', 'What', 'Where', 'Settled by'], rows: numbered(differs), none: 'Nothing found.' },
  { h: '2. Each ask, followed through', p: 'What the client asked, the sections that answer it, and where its data points are today.' + (blocks ? ' "Shown" means on the page, from a table set to Checked.' : applies('page') ? ' No page was read, so no ask is shown yet: the columns say only where the workbook stands.' : ''), head: ['Ask', 'Sections', blocks ? 'Shown' : 'Checked in the workbook', blocks ? 'Not shown (status of the table)' : 'Not checked'], rows: askRows },
  { h: '3. Still open', p: 'Waiting for an answer, a file or a decision.', head: ['#', 'What', 'Where', 'Who can settle'], rows: numbered(open), none: 'Nothing found.' },
  { h: 'Open lines on the workbook\'s first tab', sub: true, p: 'Each one is said in the methodology\'s limitations, or is settled first.', head: ['#', 'Line', 'Topic, date'], rows: numbered(openLines), skip: !openLines.length },
  { h: '4. To judge', p: 'The check can\'t tell whether these are meant.', head: ['#', 'What', 'Where'], rows: numbered(judge), none: 'Nothing found.' },
  { h: '5. Read by the skill', p: 'What no script can compare. Read by /report-check, one row each.', head: ['What was read', 'Against', 'Found', 'Who can settle'], rows: readRows, none: 'Not done: no check-read.md was given.' },
  { h: '6. For the person, before it goes out', p: 'What only a person can do. The skill leaves the second column empty.', head: ['Check', 'Done by, when'], rows: personRows, none: 'Not listed: no check-read.md was given.' },
  { h: '7. What was checked, and what was not', head: ['Check', 'Result'], rows: checked },
].filter(x => !x.skip);
const counts = 'doesn\'t agree ' + differs.length + ' · still open ' + open.length + ' · open lines in the workbook ' + openLines.length + ' · to judge ' + judge.length + ' · found by reading ' + found.length + (notRead ? ' · rows not read ' + notRead : '');
const intro = 'Made on ' + today + ' by /report-check from: ' + given + '. ' + (statusLine ? 'Plan: ' + statusLine.replace(/\s+/g, ' ').trim() + ' ' : '') + 'This is a list for a person to judge. It approves nothing.';
const mdCell = s => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const md = '# ' + title + ': check before it goes out\n\n' + intro + '\n\n**' + counts + '**\n\n' + parts.map(x => (x.sub ? '### ' : '## ') + x.h + '\n\n' + (x.p ? x.p + '\n\n' : '') + (x.rows.length ? '| ' + x.head.join(' | ') + ' |\n|' + x.head.map(() => '---').join('|') + '|\n' + x.rows.map(r => '| ' + r.map(mdCell).join(' | ') + ' |').join('\n') : x.none) + '\n').join('\n');
fs.writeFileSync(path.join(A.out, 'check.md'), md);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const CSS = 'body{font:16px/1.55 "IBM Plex Sans",system-ui,sans-serif;color:#131a2a;background:#eaf2fb;margin:0;padding:28px 16px}main{max-width:980px;margin:0 auto;background:#fff;border-radius:16px;padding:32px 36px}' +
  'h1{font:700 28px/1.2 Poppins,system-ui,sans-serif;margin:0 0 8px}h2{font:700 20px/1.3 Poppins,system-ui,sans-serif;margin:34px 0 6px}h3{font-size:16px;margin:22px 0 6px}p{margin:6px 0 10px}p.k{color:#5b6475;font-size:14px}' +
  'table{font-size:14px;margin:10px 0 16px;border-collapse:collapse;width:100%}th,td{text-align:left;vertical-align:top;padding:7px 10px;border-bottom:1px solid #e3e8f0}th{background:#f3f6fb}td:first-child{white-space:nowrap}table.wide td:first-child{white-space:normal}' +
  'details{margin:8px 0}summary{cursor:pointer;font-weight:600}pre{font:12px/1.45 "IBM Plex Mono",monospace;background:#f3f6fb;border-radius:10px;padding:12px;overflow-x:auto;white-space:pre}.wrap{overflow-x:auto}.tag{display:inline-block;font-size:13px;background:#fff2cc;border-radius:999px;padding:3px 12px;margin-bottom:16px}.counts{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}.counts span{background:#f3f6fb;border-radius:10px;padding:6px 12px;font-size:14px}.counts b{font:700 18px Poppins,system-ui,sans-serif;margin-right:6px}' +
  '@media(max-width:600px){main{padding:22px 16px}h1{font-size:23px}td:first-child{white-space:normal}table{min-width:540px}}';
const tableHtml = x => x.rows.length ? '<div class="wrap"><table' + (x.head[0] === '#' ? '' : ' class="wide"') + '><tr>' + x.head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr>' + x.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</table></div>' : '<p>' + esc(x.none) + '</p>';
fs.writeFileSync(path.join(A.out, 'preview', 'index.html'), '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + esc(title) + ': check before it goes out</title>\n' +
  '<meta name="claude:search" content="A report\'s check list before it goes out: what doesn\'t agree, each ask followed through, what is open and what a person has to judge.">\n<style>' + CSS + '</style></head>\n<body><main>\n<span class="tag">A list for a person to judge. It approves nothing</span>\n<h1>' + esc(title) + ': check before it goes out</h1>\n<p class="k">' + esc(intro) + '</p>\n' +
  '<div class="counts">' + counts.split(' · ').map(c => { const m = c.match(/^(.*) (\d+)$/); return '<span><b>' + m[2] + '</b>' + esc(m[1]) + '</span>'; }).join('') + '</div>\n' +
  parts.map(x => (x.sub ? '<h3>' : '<h2>') + esc(x.h) + (x.sub ? '</h3>' : '</h2>') + (x.p ? '<p class="k">' + esc(x.p) + '</p>' : '') + tableHtml(x)).join('\n') +
  (printed.length ? '\n<h2>What the two checkers printed</h2>\n' + printed.map(([n, o]) => '<details><summary>' + (n === 'page-checker' ? 'The page against the workbook' : 'The methodology against the plan and the workbook') + '</summary><pre>' + esc(o) + '</pre></details>').join('\n') : '') + '\n</main></body></html>\n');

/* ---------- what it prints ---------- */
const show = (name, rows, n = 60) => { console.log('\n' + name + ' (' + rows.length + ')'); rows.slice(0, n).forEach(r => console.log('  ' + r.map(c => clip(c, 170)).join('  |  '))); };
show('Doesn\'t agree', differs); show('Each ask, followed through', askRows); show('Still open', open); show('Open lines on the workbook\'s first tab', openLines); show('To judge', judge);
if (A.read) show('Found by reading', found.map(x => [x[0], x[2]]));
show('What was checked, and what was not', checked);
console.log('\n' + counts);
console.log('The list is written: check.md, preview/index.html. A person reads it and decides; this script approves nothing.');
