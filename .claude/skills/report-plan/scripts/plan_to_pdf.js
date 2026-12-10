// Makes the PDF of a report plan, in the look of the report briefs.
// The plan's text (plan.md) is the source. This changes how it looks, never what it says.
// The PDF is made again whenever the text changes. It is never edited by hand.
//
// Usage: node plan_to_pdf.js <plan.md> <plan.pdf> ["note shown under the title"]
// Needs: Node and Playwright with Chromium (both are in a Claude cloud session).
const fs = require('fs');
const path = require('path');

const [, , IN, OUT, NOTE] = process.argv;
if (!IN || !OUT) {
  console.error('Usage: node plan_to_pdf.js <plan.md> <plan.pdf> ["note shown under the title"]');
  process.exit(1);
}
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
  console.error('The PDF cannot be made here: Playwright with Chromium is not installed. The plan text is unchanged.');
  process.exit(2);
}
const { marked } = require(path.join(__dirname, 'vendor', 'marked.min.js'));
const ASSETS = path.join(__dirname, '..', 'assets');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// HTML inside the plan (a client's email can hold some) is shown as text, never run.
marked.use({ renderer: { html: h => esc(typeof h === 'string' ? h : (h && h.text) || '') } });
// A date such as 2026-12-10 stays on one line. Only text outside tags is touched.
const keepDates = h => h.split(/(<[^>]+>)/).map((part, i) =>
  i % 2 ? part : part.replace(/\b\d{4}-\d{2}-\d{2}\b/g, d => `<span class="nw">${d}</span>`)).join('');
const inline = s => keepDates(marked.parseInline(String(s || '')));
const plain = s => String(s || '').replace(/[*_`]/g, '');

// ---------- fonts and logo, placed inside the file so it needs nothing else ----------
const FACES = [
  ['Poppins', 600, 'poppins-latin-600-normal.woff2'],
  ['Poppins', 700, 'poppins-latin-700-normal.woff2'],
  ['IBM Plex Sans', 400, 'ibm-plex-sans-latin-400-normal.woff2'],
  ['IBM Plex Sans', 600, 'ibm-plex-sans-latin-600-normal.woff2'],
  ['IBM Plex Mono', 500, 'ibm-plex-mono-latin-500-normal.woff2'],
  ['Caveat', 700, 'caveat-latin-700-normal.woff2'],
].map(([family, weight, file]) => {
  const data = fs.readFileSync(path.join(ASSETS, 'fonts', file)).toString('base64');
  return `@font-face{font-family:'${family}';font-weight:${weight};font-style:normal;src:url(data:font/woff2;base64,${data}) format('woff2')}`;
}).join('\n');
const logoSvg = fs.readFileSync(path.join(ASSETS, 'logo.svg'), 'utf8');
const uri = svg => 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const logoUri = uri(logoSvg);
const logoSmallUri = uri(logoSvg.replace('width="40" height="40"', 'width="11" height="11"'));

// ---------- read the plan ----------
// Notes for the writer (<!-- ... -->) are dropped: they are not part of a plan.
const isNote = t => t.type === 'html' && /^\s*(<!--[\s\S]*?-->\s*)+$/.test(t.raw || t.text || '');
const tokens = marked.lexer(fs.readFileSync(IN, 'utf8')).filter(t => t.type !== 'space' && !isNote(t));

let kicker = 'Report plan', title = '', sub = '', client = '';
const body = [];
let seenTitle = false, seenSub = false, seenHeaderList = false, parts = 0;
const cell = c => (c && c.text) || '';

function table(t) {
  const head = t.header.map(cell);
  // The asks are shown as quotes, the way the briefs show what the client wrote.
  if (head.length === 3 && /word for word/i.test(head[1])) {
    return t.rows.map(r =>
      `<div class="q"><b>${inline(cell(r[0]))} · ${inline(cell(r[2]))}.</b> ${inline(cell(r[1]))}</div>`
    ).join('\n');
  }
  const narrow = i => /^(#|ID|Date|Section|Status)$/i.test(head[i].trim());
  const th = head.map((h, i) => `<th${narrow(i) ? ' class="nw"' : ''}>${inline(h)}</th>`).join('');
  const rows = t.rows.map(r =>
    `<tr>${r.map((c, i) => `<td${narrow(i) && i !== 1 ? ' class="nw"' : ''}>${inline(cell(c))}</td>`).join('')}</tr>`
  ).join('');
  return `<table class="c${head.length}"><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table>`;
}

tokens.forEach((t, i) => {
  const next = tokens[i + 1];
  if (!seenTitle) {                                   // anything above the title is a note, not the plan
    if (t.type === 'heading' && t.depth === 1) {
      seenTitle = true;
      const m = plain(t.text).match(/^([^:]{3,30}):\s*(.+)$/);
      if (m) { kicker = m[1]; title = m[2]; } else title = plain(t.text);
      title = title.charAt(0).toUpperCase() + title.slice(1);
    }
    return;
  }
  if (!seenSub && t.type === 'paragraph') { seenSub = true; sub = plain(t.text); return; }
  if (!seenHeaderList && t.type === 'list') {         // the header lines: the summary of the plan
    seenHeaderList = true;
    body.push(`<div class="glance">${t.items.map(it => {
      const m = it.text.match(/^\*\*(.+?):?\*\*:?\s*([\s\S]*)$/);
      return m
        ? `<div class="g"><span class="gk">${esc(m[1].replace(/:$/, ''))}</span><span class="gv">${inline(m[2])}</span></div>`
        : `<div class="g"><span class="gv">${inline(it.text)}</span></div>`;
    }).join('')}</div>`);
    return;
  }
  if (t.type === 'heading' && t.depth === 2) {        // Part 1, Part 2. Part 2 starts a new page
    parts += 1;
    body.push(`<div class="part${parts > 1 ? ' newpage' : ''}"><span class="bar"></span>${inline(t.text)}</div>`);
    return;
  }
  if (t.type === 'heading') {
    const m = plain(t.text).match(/^(\d+)\.\s*(.+)$/);
    body.push(m
      ? `<h2 class="sec"><span class="n">${m[1].padStart(2, '0')}</span><span class="t">${esc(m[2])}</span></h2>`
      : `<h2 class="sec"><span class="t">${inline(t.text)}</span></h2>`);
    return;
  }
  if (t.type === 'table') {
    if (!client) {
      const row = t.rows.find(r => /^client$/i.test(plain(cell(r[0])).trim()));
      if (row) client = plain(cell(row[1])).split(',')[0].trim();
    }
    body.push(table(t));
    return;
  }
  if (t.type === 'paragraph') {
    const caption = plain(t.text).length < 70 && !/[.?]$/.test(t.text.trim()) && next && next.type === 'table';
    body.push(`<p${caption ? ' class="cap"' : ''}>${inline(t.text)}</p>`);
    return;
  }
  if (t.type === 'list') { body.push(`<ul>${t.items.map(it => `<li>${inline(it.text)}</li>`).join('')}</ul>`); return; }
  if (t.type === 'blockquote') { body.push(`<div class="q">${inline(plain(t.text))}</div>`); return; }
  if (t.type === 'code') { body.push(`<pre>${esc(t.text)}</pre>`); return; }
  if (t.type === 'html') { body.push(`<p>${esc(t.text || t.raw || '')}</p>`); return; }   // other HTML is shown as text
});

if (!seenTitle) {
  console.error('No title found: the plan must start with a line like "# Report plan: [name]".');
  process.exit(1);
}

const subline = [client, sub.replace(/\.\s*$/, '').replace(/\.\s+/g, ' · ')].filter(Boolean).join(' · ');
const cssText = s => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/[\r\n]+/g, ' ');

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(kicker)}: ${esc(title)}</title>
<style>
${FACES}
:root{--blue:#3483E1;--band:#EAF2FC;--teal:#2DD4BF;--ink:#0F1B33;--text:#27313F;--mute:#6B7686;--line:#DDE3EB;--soft:#F2F6FB}
@page{size:A4;margin:16mm 15mm 19mm 15mm;
  @bottom-left{content:url(${logoSmallUri}) "   ${cssText(title)}";font:7.4pt 'IBM Plex Sans';color:#8A94A3;vertical-align:top;padding-top:4mm}
  @bottom-right{content:"Page " counter(page);font:7.4pt 'IBM Plex Sans';color:#8A94A3;vertical-align:top;padding-top:4mm}}
@page:first{margin-top:0}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:9pt/1.52 'IBM Plex Sans',sans-serif;color:var(--text)}
.band{margin:0 -15mm 6mm;padding:13mm 15mm 8mm;background:var(--band)}
.band .top{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:7mm}
.band .logo{width:11mm;height:11mm}
.band .accent{width:19mm;height:1.3mm;border-radius:1mm;background:var(--teal);margin-bottom:1mm}
.kicker{font:700 17pt/1 'Caveat',cursive;color:var(--blue);margin-bottom:1.5mm}
h1{font:700 19pt/1.2 'Poppins',sans-serif;color:var(--ink);margin:0 0 2mm;letter-spacing:-.01em}
.sub{font-size:8.2pt;color:var(--mute)}
.tag{display:inline-block;margin-top:3mm;padding:1px 9px;border-radius:10px;background:#fff;border:1px solid #C9DBF3;color:var(--blue);font:600 7.4pt/1.7 'IBM Plex Sans'}
.glance{background:var(--soft);border-left:2.5px solid var(--blue);padding:3mm 4mm;margin:0 0 2mm}
.g{display:flex;gap:4mm;padding:1.1mm 0}
.g+.g{border-top:.6px solid var(--line)}
.gk{flex:0 0 31mm;font-weight:600;color:var(--ink)}
.gv{flex:1}
.part{display:flex;align-items:center;gap:3mm;margin:8mm 0 0;font:600 7.6pt/1 'Poppins',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--mute);break-after:avoid}
.part .bar{width:9mm;height:1.1mm;border-radius:1mm;background:var(--teal)}
.part.newpage{break-before:page;margin-top:0}
h2.sec{display:flex;align-items:baseline;gap:2.2mm;margin:6.5mm 0 2mm;break-after:avoid}
h2.sec .n{font:700 17pt/1 'Caveat',cursive;color:var(--blue)}
h2.sec .t{font:600 12.5pt/1.2 'Poppins',sans-serif;color:var(--ink)}
p{margin:0 0 2mm}
p.cap{font-weight:600;color:var(--ink);margin:4mm 0 1mm;break-after:avoid}
ul{margin:0 0 2mm;padding-left:5mm}
li{margin-bottom:1mm}
table{width:100%;border-collapse:collapse;font-size:8.1pt;line-height:1.42;margin:1mm 0 3mm}
thead{display:table-header-group}
th{background:var(--band);text-align:left;font-weight:600;font-size:7.5pt;color:var(--ink);padding:4.5px 7px;vertical-align:bottom}
td{padding:5.5px 7px;vertical-align:top;border-bottom:.6px solid var(--line)}
td:first-child{font-weight:600;color:var(--ink)}
tr{break-inside:avoid}
.nw{white-space:nowrap}
table.c6{font-size:7.7pt}
table.c6 th{font-size:7.2pt}
.q{background:var(--soft);border-left:2.5px solid var(--blue);padding:2.4mm 3.6mm;margin:0 0 2mm;font-size:8.6pt;break-inside:avoid}
.q b{color:var(--ink)}
code{font:500 .9em 'IBM Plex Mono',monospace;background:#EEF2F7;padding:0 3px;border-radius:3px}
pre{font:500 7.6pt/1.5 'IBM Plex Mono',monospace;background:#EEF2F7;padding:3mm 4mm;margin:0 0 3mm;white-space:pre-wrap}
strong,b{font-weight:600;color:var(--ink)}
</style></head><body>
<header class="band">
  <div class="top"><img class="logo" src="${logoUri}" alt=""><span class="accent"></span></div>
  <div class="kicker">${esc(kicker)}</div>
  <h1>${esc(title)}</h1>
  <div class="sub">${esc(subline)}</div>
  ${NOTE ? `<div class="tag">${esc(NOTE)}</div>` : ''}
</header>
${body.join('\n')}
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  try {
    // No network and no scripts: the page is only laid out and printed.
    const context = await browser.newContext({ offline: true, javaScriptEnabled: false });
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: true });
    console.log('PDF written: ' + path.resolve(OUT));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('The PDF could not be made: ' + e.message); process.exit(2); });
