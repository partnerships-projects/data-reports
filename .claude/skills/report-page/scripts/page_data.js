/* Helpers for a report's make_data.js, the script that refills the page's data.js from the workbook.

   const { loadData, workbook, short, commas, pct, write } = require('[path]/page_data.js');
   const D = loadData('approved-page/data.js');   // the approved page's data, as an object: never the new page's own
   const W = workbook('tables.json');             // made by workbook_tables.py
   const rows = W.rows('T_D4');                   // one object per row, keyed by the table's headings
   D.perMonth.sets['instagram|posts'].values = rows.map(r => r['Instagram posts']);
   write('page/data.js', D, 'Filled from the workbook on 2026-12-15.');

   W.rows() stops when the table is not set to Checked: the page takes numbers from checked tables only.
   No figure of the report is typed in make_data.js: every one comes from W. */
const fs = require('fs');
const vm = require('vm');

function loadData(file) {
  const w = {};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: w });
  if (!w.REPORT) throw new Error(file + ' does not set window.REPORT');
  return w.REPORT;
}

function workbook(file) {
  const W = JSON.parse(fs.readFileSync(file, 'utf8'));
  const table = name => {
    const t = W.tables[name];
    if (!t) throw new Error('no table ' + name + ' in the workbook. It has: ' + Object.keys(W.tables).join(', '));
    return t;
  };
  return {
    all: W,
    table,
    status: name => table(name).status,
    /* The rows of a checked table, one object per row, keyed by heading. */
    rows(name) {
      const t = table(name);
      if (t.status !== 'Checked') throw new Error(name + ' is "' + t.status + '", not Checked: the page takes numbers from checked tables only');
      return t.rows.map(r => Object.fromEntries(t.header.map((h, i) => [h, r[i]])));
    },
    base: name => table(name).base,
    note: name => table(name).note,
  };
}

/* 318400 -> "318K", 2400000000 -> "2.4B": three figures at most. */
function short(n) {
  const a = Math.abs(n);
  for (const [lim, div, s] of [[1e9, 1e9, 'B'], [1e6, 1e6, 'M'], [1e3, 1e3, 'K']]) {
    if (a >= lim) {
      const v = n / div;
      return (Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '') + s;
    }
  }
  return String(Math.round(n));
}
const commas = n => Math.round(n).toLocaleString('en-US');
const pct = (n, d = 0) => n.toFixed(d) + '%';

function write(file, data, firstLine) {
  fs.writeFileSync(file, '/* ' + firstLine + ' Made by make_data.js from the workbook: change the workbook, not this file. */\nwindow.REPORT = ' + JSON.stringify(data, null, 1) + ';\n');
}

module.exports = { loadData, workbook, short, commas, pct, write };
