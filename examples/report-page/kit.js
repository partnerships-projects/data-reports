/* Report page kit: shared parts, then one function per kind of section, in the order of the section catalogue.
   Every kind is KIT.name(host, data). The page lists the kinds it uses; data.js holds the numbers. */
window.KIT = (function () {
  'use strict';
  var K = { showKinds: false }, u = {}, NS = 'http://www.w3.org/2000/svg', redraws = [];

  function el(tag, attrs, parent, text) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function sv(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function tok(n) { return n.charAt(0) === '-' ? getComputedStyle(document.documentElement).getPropertyValue(n).trim() : n; }
  function cv(n) { return n.charAt(0) === '-' ? 'var(' + n + ')' : n; }
  function f0(n) { return Math.round(n).toLocaleString('en-US'); }
  function fk(n) {
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (n >= 1e4) return Math.round(n / 1e3) + 'K';
    return f0(n);
  }
  function pc(v) { var r = Math.round(v * 10) / 10; return (r === Math.round(r) ? String(Math.round(r)) : r.toFixed(1)) + '%'; }
  function ticks(max, n) {
    var raw = max / (n || 4), p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    var s = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p, out = [];
    for (var v = 0; v < max + s * 0.999; v += s) out.push(+v.toFixed(6));
    return out;
  }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function colPath(x, y, w, h, r) {
    if (h <= 0) return '';
    r = Math.min(r, w / 2, h);
    return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z';
  }
  function rich(parent, segs) {
    (typeof segs === 'string' ? [segs] : segs).forEach(function (s) {
      if (typeof s === 'string') parent.appendChild(document.createTextNode(s)); else el('b', null, parent, s.b);
    });
    return parent;
  }

  /* tooltip */
  var tip = null;
  function showTip(x, y, d) {
    if (!tip) tip = el('div', { class: 'tip', role: 'status' }, document.body);
    tip.replaceChildren();
    if (d.t) el('div', { class: 'tip-t' }, tip, d.t);
    (d.r || []).forEach(function (r) {
      var row = el('div', { class: 'tip-r' }, tip);
      if (r.c) { var k = el('span', { class: 'tip-k' }, row); k.style.background = tok(r.c); }
      el('b', null, row, r.v);
      if (r.l) el('span', { class: 'l' }, row, r.l);
    });
    tip.style.display = 'block';
    var w = tip.offsetWidth, h = tip.offsetHeight, L = x + 14, T = y + 14;
    if (L + w > innerWidth - 8) L = x - w - 14;
    if (T + h > innerHeight - 8) T = y - h - 14;
    tip.style.left = Math.max(8, L) + 'px';
    tip.style.top = Math.max(8, T) + 'px';
  }
  function hideTip() { if (tip) tip.style.display = 'none'; }
  function hov(node, fn, noFocus) {
    node.addEventListener('pointerenter', function (e) { showTip(e.clientX, e.clientY, fn()); });
    node.addEventListener('pointermove', function (e) { showTip(e.clientX, e.clientY, fn()); });
    node.addEventListener('pointerleave', hideTip);
    if (noFocus) return;
    node.setAttribute('tabindex', '0');
    node.addEventListener('focus', function () { var b = node.getBoundingClientRect(); showTip(b.left + b.width / 2, b.top + b.height / 2, fn()); });
    node.addEventListener('blur', hideTip);
  }
  addEventListener('scroll', hideTip, { passive: true });

  /* controls */
  function seg(host, options, value, onChange) {
    host.replaceChildren();
    options.forEach(function (o) {
      var b = el('button', { type: 'button', 'aria-pressed': String(o.id === value) }, host, o.label);
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(host.children, function (c) { c.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        onChange(o.id);
      });
    });
    return host;
  }
  function ctl(parent, label) { var c = el('div', { class: 'ctl' }, parent); if (label) el('span', { class: 'ctl-l' }, c, label); return c; }
  /* one-of chips (a filter) */
  function pick(parent, label, options, value, onChange, colors) {
    var c = ctl(parent, label), chips = [];
    options.forEach(function (s) {
      var b = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(s === value) }, c);
      if (colors && colors[s]) { var d = el('i', { class: 'sw dot' }, b); d.style.background = cv(colors[s]); }
      b.appendChild(document.createTextNode(s));
      b.addEventListener('click', function () { chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); onChange(s); });
      chips.push(b);
    });
    return c;
  }
  function legend(parent, items, dot) {
    var l = el('div', { class: 'legend' }, parent);
    items.forEach(function (it) { var s = el('span', null, l); var i = el('i', { class: 'sw' + (dot ? ' dot' : '') }, s); i.style.background = cv(it.color); s.appendChild(document.createTextNode(it.name)); });
    return l;
  }
  function tableView(parent, head, rows) {
    var d = el('details', { class: 'tv' }, parent);
    el('summary', null, d, 'Show as a table');
    var w = el('div', { class: 'tw' }, d), t = el('table', null, w), tr = el('tr', null, el('thead', null, t));
    head.forEach(function (h, i) { el('th', { class: i ? '' : 'l' }, tr, h); });
    var tb = el('tbody', null, t);
    rows.forEach(function (r) { var x = el('tr', null, tb); r.forEach(function (c, i) { el('td', { class: i ? '' : 'l' }, x, c); }); });
    return d;
  }
  function spark(values, w, h) {
    var s = sv('svg', { width: w, height: h, 'aria-hidden': 'true' });
    var mx = Math.max.apply(null, values), mn = Math.min.apply(null, values), pad = 4;
    var pts = values.map(function (v, i) { return [pad + (w - 2 * pad) * i / (values.length - 1), h - pad - (h - 2 * pad) * (mx === mn ? 0.5 : (v - mn) / (mx - mn))]; });
    sv('polyline', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'none', stroke: tok('--mute'), 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
    var last = pts[pts.length - 1];
    sv('circle', { cx: last[0], cy: last[1], r: 3.5, fill: tok('--blue'), stroke: '#fff', 'stroke-width': 1.5 }, s);
    return s;
  }
  function person(fill) {
    var s = sv('svg', { viewBox: '0 0 10 14', 'aria-hidden': 'true' });
    sv('circle', { cx: 5, cy: 3, r: 2.6, fill: fill }, s);
    sv('path', { d: 'M1 14V9.5a4 4 0 0 1 8 0V14Z', fill: fill }, s);
    return s;
  }

  /* shared building blocks */
  function card(host, title, small) {
    var c = el('div', { class: 'card' }, host);
    if (title) { var h = el('div', { class: 'card-h' }, c, title); if (small) el('small', null, h, small); }
    return c;
  }
  function subH(parent, title, small) { var h = el('div', { class: 'sub-h' }, parent, title); if (small) el('small', null, h, small); return h; }
  /* a bar split into parts; parts: [{name, v, color, dark, tip, show}]. show: the label as written, in place of the share */
  function tall(parent, parts, left) {
    var total = parts.reduce(function (a, p) { return a + p.v; }, 0), bar = el('div', { class: 'tall', role: 'img' }, parent);
    bar.setAttribute('aria-label', parts.map(function (p) { return p.name + ' ' + (p.show || pc(p.v / total * 100)); }).join(', '));
    var cells = [];
    parts.forEach(function (p) {
      if (!p.v) return;
      var share = p.v / total * 100, b = el('div', { class: (p.dark ? 'dark' : '') + (left ? ' left' : '') }, bar);
      var lab = p.show || pc(share);
      b.style.background = cv(p.color); b.style.flex = p.v + ' 1 0'; cells.push([b, lab]);
      hov(b, function () { return { t: p.name, r: [{ v: lab, l: p.tip || '' }] }; });
    });
    responsive(function () { cells.forEach(function (x) { x[0].textContent = x[1]; if (x[0].scrollWidth > x[0].clientWidth) x[0].textContent = ''; }); });
    return bar;
  }
  /* a list of names with a bar and a value; items: [{name, v, show, sub}] */
  function barList(parent, items, opts) {
    opts = opts || {};
    var max = opts.max || Math.max.apply(null, items.map(function (i) { return i.v; }));
    var l = el('div', { class: 'bl' + (opts.stack ? ' stack' : '') }, parent);
    items.forEach(function (it) {
      var r = el('div', { class: 'r' }, l);
      el('span', { class: 'n' }, r, it.name);
      var tr = el('div', { class: 'track' });
      el('i', null, tr).style.width = Math.max(1.5, it.v / max * 100) + '%';
      var b = el('b', null, null, it.show != null ? it.show : pc(it.v));
      if (it.sub) el('small', null, b, it.sub);
      if (opts.stack) { r.appendChild(b); r.appendChild(tr); } else { r.appendChild(tr); r.appendChild(b); }
    });
    return l;
  }
  /* small column chart; items: [{name, v, show, sub}] */
  function columns(parent, items, height) {
    var max = Math.max.apply(null, items.map(function (i) { return i.v; }));
    var box = el('div', { class: 'colsv' }, parent), lab = el('div', { class: 'colsl' }, parent);
    if (height) box.style.height = height + 'px';
    items.forEach(function (it) {
      var c = el('div', { class: 'c' }, box);
      el('b', null, c, it.show != null ? it.show : pc(it.v));
      el('i', null, c).style.height = Math.max(1, it.v / max * 78) + '%';
      var s = el('span', null, lab, it.name); if (it.sub) el('small', null, s, it.sub);
    });
  }
  /* table; d: {cols:[{h, a, sort}], rows:[[cell,...] or {group}], show, sorted, onSort}
     a cell is text, or {t, sub} {bar} {div:[neg,pos], max} {mini:[..]} {dot, tip} {pill, c} {v, lead} */
  function table(parent, d) {
    var w = el('div', { class: 'tw' }, parent), t = el('table', null, w), hr = el('tr', null, el('thead', null, t));
    d.cols.forEach(function (c, i) {
      var th = el('th', { class: (c.a || '') + (c.cls ? ' ' + c.cls : '') + (c.sort ? ' sort' : '') }, hr, c.h || '');
      if (c.sort) {
        th.setAttribute('tabindex', '0'); th.setAttribute('role', 'button');
        if (d.sorted === i) { th.setAttribute('aria-sort', 'descending'); th.textContent = c.h + ' ↓'; }
        var go = function () { d.onSort(i); };
        th.addEventListener('click', go);
        th.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      }
    });
    var tb = el('tbody', null, t), shown = 0, hidden = [];
    d.rows.forEach(function (r) {
      var tr = el('tr', null, tb);
      if (r.group) { tr.className = 'grp'; el('td', { colspan: d.cols.length }, tr, r.group); return; }
      shown++;
      if (d.show && shown > d.show) { tr.hidden = true; hidden.push(tr); }
      r.forEach(function (c, i) {
        var a = (d.cols[i].a || '') + (d.cols[i].cls ? ' ' + d.cols[i].cls : ''), td = el('td', { class: a }, tr);
        if (c == null) return;
        if (typeof c !== 'object') { td.textContent = c; return; }
        if (c.text != null) { td.textContent = c.text; if (c.wrap) td.className = a + ' wrap-c'; if (c.mono) td.style.cssText = 'font-family:var(--mono);font-size:13px'; }
        else if (c.t != null) { td.className = a + ' name' + (c.wrap ? ' wrap-c' : ''); td.textContent = c.t; if (c.sub) el('small', null, td, c.sub); }
        else if (c.bar != null) { var b = el('span', { class: 'cellbar' }, td); if (c.w) b.style.width = c.w + 'px'; el('i', null, b).style.width = Math.min(100, Math.max(1.5, c.bar * 100)) + '%'; }
        else if (c.div) {
          var m = c.max || 60, dv = el('span', { class: 'divbar', role: 'img', 'aria-label': c.div[0] + '% negative, ' + c.div[1] + '% positive' }, td), mid = 30;
          var n = el('i', { class: 'n' }, dv); n.style.right = (100 - mid) + '%'; n.style.width = (c.div[0] / m * 100 * 0.7) + '%';
          var p = el('i', { class: 'p' }, dv); p.style.left = mid + '%'; p.style.width = (c.div[1] / m * 100 * 0.7) + '%';
          el('u', null, dv).style.left = mid + '%';
        }
        else if (c.mini) { var mx = Math.max.apply(null, c.mini), mn = el('span', { class: 'mini', role: 'img', 'aria-label': c.mini.join(', ') }, td); c.mini.forEach(function (v) { el('i', null, mn).style.height = Math.max(8, v / mx * 100) + '%'; }); }
        else if (c.dot != null) { var dt = el('span', { class: 'dotc' + (c.dot ? '' : ' off'), role: 'img', 'aria-label': c.tip || '' }, td); if (c.tip) hov(dt, function () { return { t: c.tip }; }); }
        else if (c.pill != null) { var pl = el('span', { class: 'pill' }, td); if (c.c) { var s = el('i', { class: 'sw dot' }, pl); s.style.background = cv(c.c); } pl.appendChild(document.createTextNode(c.pill)); }
        else if (c.v != null) { td.textContent = c.v; if (c.lead) td.className = a + ' lead'; }
      });
    });
    if (hidden.length) {
      var btn = el('button', { type: 'button', class: 'more' }, parent, 'Show ' + hidden.length + ' more');
      btn.addEventListener('click', function () { hidden.forEach(function (r) { r.hidden = false; }); btn.remove(); });
    }
    return w;
  }
  function responsive(fn) { redraws.push(fn); fn(); }
  /* run fn and take the redraws it registered out of the page's list, so a block that is drawn again can drop its old ones */
  function capture(fn) { var n = redraws.length; fn(); return redraws.splice(n); }
  /* whole percentages that add up to 100 */
  function whole(v) {
    var t = v.reduce(function (a, b) { return a + b; }, 0), raw = v.map(function (x) { return x / t * 100; }), fl = raw.map(Math.floor), left = 100 - fl.reduce(function (a, b) { return a + b; }, 0);
    raw.map(function (x, i) { return [x - fl[i], i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, left).forEach(function (x) { fl[x[1]]++; });
    return fl;
  }

  /* shares the workbook holds, written as they are: one decimal for all of them when one has a decimal */
  function given(v, dec) {
    if (dec == null) dec = v.some(function (x) { return x % 1; });
    return v.map(function (x) { return dec ? Number(x).toFixed(1) : String(x); });
  }

  /* ---------- 1 header and scope ---------- */
  /* d: {eyebrow, title, lede, chips: [{v, l}], nav: [{href, label}]}. eyebrow: the handwritten label. lede: one scope sentence.
     chips: three headline numbers; platforms that are never added together get a number each. nav: the jump links, optional */
  K.header = function (host, d) {
    var h = el('div', { class: 'hero' }, host), t = el('div', { class: 'txt' }, h);
    [['18px', '20px', '--blue', 16], ['22px', '128px', '--teal', 12], ['74px', '82px', '#F0C933', 14]].forEach(function (s) {
      var x = sv('svg', { class: 'spark', viewBox: '0 0 20 20', width: s[3], height: s[3], 'aria-hidden': 'true' }, h);
      x.style.top = s[0]; x.style.left = s[1];
      sv('path', { d: 'M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z', fill: tok(s[2]) }, x);
    });
    el('div', { class: 'eyebrow' }, t, d.eyebrow);
    el('h1', null, t, d.title);
    el('p', null, t, d.lede);
    var c = el('div', { class: 'chips3' }, h);
    d.chips.forEach(function (x) { var b = el('div', { class: 'chip3' }, c); el('b', null, b, x.v); el('span', null, b, x.l); });
    el('div', { class: 'blob' }, h);
    if (d.nav) { var n = el('nav', { class: 'nav', 'aria-label': 'Sections' }, host); d.nav.forEach(function (a) { el('a', { href: a.href }, n, a.label); }); }
  };

  /* ---------- 2 key findings ---------- */
  /* d: {items: [{k, v, s}]}. k: a small label, v: the finding in a few words or one number, s: one line under it. Four or five items */
  K.findings = function (host, d) {
    var f = el('div', { class: 'finds' }, host), b = el('span', null, el('div', { class: 'bulb' }, f));
    var s = sv('svg', { viewBox: '0 0 24 24', width: 26, height: 26, fill: 'none', stroke: tok('--navy'), 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, b);
    sv('path', { d: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.2h5.2c0-.9.4-1.700 1-2.200A6 6 0 0 0 12 3z' }, s);
    d.items.forEach(function (it) { var x = el('div', { class: 'find' }, f); el('div', { class: 'k' }, x, it.k); el('div', { class: 'v' }, x, it.v); el('div', { class: 's' }, x, it.s); });
  };

  /* ---------- 3 totals ---------- */
  /* d: {items: [{k, v, s}], cols}. One tile per number. k: the label, v: the number as written, s: a line under it (optional).
     cols: 3 for three tiles in a row, four unless said. The tiles have no heading: name the platform in each label */
  K.totals = function (host, d) {
    var t = el('div', { class: 'tiles' + (d.cols === 3 ? ' t3' : '') }, host);
    d.items.forEach(function (it) { var x = el('div', { class: 'tile' }, t); el('div', { class: 'k' }, x, it.k); el('div', { class: 'v' }, x, it.v); if (it.s) el('div', { class: 's' }, x, it.s); });
  };

  /* ---------- 4 recent months against the average ---------- */
  /* one series: {values, unit, caption}
     several, behind switches: {picks: [{label, options: [{id, label}]}], sets: {'id|id': {values, unit, caption}}}
     recent: how many months at the end are set against the average (3 unless said).
     averageOver: 'all' makes the average month the mean of every month; left out, it is the mean of the months before the recent ones.
     Use the one the workbook uses, and say it in the caption */
  K.recentMonths = function (host, d) {
    var c = card(host, d.title), cur = (d.picks || []).map(function (p) { return p.options[0].id; });
    if (d.picks) {
      var row = el('div', { class: 'row' }, c);
      d.picks.forEach(function (p, pi) { seg(el('div', { class: 'seg' }, ctl(row, p.label)), p.options, cur[pi], function (v) { cur[pi] = v; draw(); }); });
    }
    var st = el('div', { class: 'stat' }, c), big = el('b', null, st), cap = el('span', null, st);
    var plot = el('div', { class: 'plot' }, c), fine = el('p', { class: 'fine' }, c), tv = el('div', null, c);
    function draw() {
      var S = d.picks ? d.sets[cur.join('|')] : d, data = S.values, unit = S.unit || d.unit, n = data.length, rc = d.recent || 3;
      var all = d.averageOver === 'all', bn = all ? n : n - rc;
      var base = data.slice(0, bn).reduce(function (a, b) { return a + b; }, 0) / bn;
      var recent = data.slice(n - rc).reduce(function (a, b) { return a + b; }, 0) / rc, lift = Math.round((recent / base - 1) * 100);
      big.textContent = (lift >= 0 ? '+' : '') + lift + '%'; cap.textContent = S.caption || d.caption || '';
      fine.textContent = 'Average month: the mean of ' + (all ? 'all ' + n + ' months' : 'the ' + (n - rc) + ' months before') + ', ' + f0(base) + ' ' + unit + '.';
      tv.replaceChildren();
      tableView(tv, ['Month', unit.charAt(0).toUpperCase() + unit.slice(1), 'Against the average month'], data.map(function (v, i) { return [d.full[i], f0(v), (v >= base ? '+' : '') + Math.round((v / base - 1) * 100) + '%']; }));
      plot.replaceChildren();
      var W = plot.clientWidth, H = 270, m = { t: 26, r: W < 520 ? 96 : 118, b: 28, l: 42 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': unit + ' per month, the last ' + rc + ' months highlighted against the average month' }, plot);
      var tk = ticks(Math.max.apply(null, data)), top = tk[tk.length - 1], x0 = m.l, x1 = W - m.r, bw = (x1 - x0) / n, cw = Math.min(24, bw * 0.62), tight = bw < 30;
      var y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / top); };
      tk.forEach(function (t) { sv('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), class: 'grid' }, svg); sv('text', { x: x0 - 8, y: y(t) + 4, class: 'ax', 'text-anchor': 'end' }, svg, fk(t)); });
      data.forEach(function (v, i) {
        var isR = i >= n - rc, cx = x0 + bw * i + bw / 2, df = Math.round((v / base - 1) * 100);
        var p = sv('path', { d: colPath(cx - cw / 2, y(v), cw, y(0) - y(v), 4), fill: tok(isR ? '--blue' : '--q1') }, svg);
        hov(p, function () { return { t: d.full[i], r: [{ v: f0(v), l: unit }, { v: (df >= 0 ? '+' : '') + df + '%', l: 'against the average month' }] }; });
        if (!tight || (isR ? i === n - 1 : i % 3 === 0)) sv('text', { x: cx, y: H - 8, class: isR ? 'lbl' : 'ax', 'text-anchor': 'middle' }, svg, d.months[i]);
        if (isR && (!tight || i === n - 1)) sv('text', { x: cx, y: y(v) - 7, class: 'lbl', 'text-anchor': 'middle' }, svg, (df >= 0 ? '+' : '') + df + '%');
      });
      sv('line', { x1: x0, x2: x1, y1: y(base), y2: y(base), class: 'ref' }, svg);
      sv('text', { x: x1 + 8, y: y(base) - 2, class: 'lbl2' }, svg, 'Average month');
      sv('text', { x: x1 + 8, y: y(base) + 13, class: 'lbl' }, svg, f0(base));
    }
    responsive(draw);
  };

  /* ---------- 5 platform split ---------- */
  /* d: {title, note, parts: [{name, color}], rows: [{name, shares: [n], total}], foot}. One bar per row (a measure), split into the parts (platforms).
     shares: percent, in the order of parts. total: the number written at the end of the bar */
  K.platformSplit = function (host, d) {
    var c = card(host, d.title, d.note);
    legend(c, d.parts);
    var g = el('div', { class: 'split' }, c);
    d.rows.forEach(function (r) {
      var sr = el('div', { class: 'sr' }, g);
      el('div', { class: 'n' }, sr, r.name);
      tall(sr, d.parts.map(function (p, i) { return { name: p.name, v: r.shares[i], color: p.color, dark: true, tip: 'of ' + r.name.toLowerCase() }; }));
      el('div', { class: 't' }, sr, r.total);
    });
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };

  /* ---------- 6 creator profile ---------- */
  /* every part is optional: donut, cols, country, states, gender. A part the plan has no data for is left out of the data */
  K.creatorProfile = function (host, d) {
    var c = card(host, d.title);
    if (d.lede) rich(el('p', { class: 'lede' }, c), d.lede);
    var g = el('div', { class: 'prof' }, c), RAMP = ['#12305C', '#1F56A8', '#3483E1', '#7DB3F0', '#BCD6F6', '#DDE8F7'];
    if (d.donut) {
      var b1 = el('div', null, g); subH(b1, d.donut.title, d.donut.n);
      var dn = el('div', { class: 'donut' }, b1), R = 46, C = 2 * Math.PI * R, tot = d.donut.items.reduce(function (a, i) { return a + i.v; }, 0), off = 0;
      var s = sv('svg', { width: 124, height: 124, viewBox: '0 0 124 124', role: 'img', 'aria-label': d.donut.items.map(function (i) { return i.name + ' ' + pc(i.v); }).join(', ') }, dn);
      d.donut.items.forEach(function (it, i) {
        var len = it.v / tot * C, seg1 = sv('circle', { cx: 62, cy: 62, r: R, fill: 'none', stroke: RAMP[i % 6], 'stroke-width': 22, 'stroke-dasharray': Math.max(0, len - 2) + ' ' + (C - len + 2), 'stroke-dashoffset': -off, transform: 'rotate(-90 62 62)' }, s);
        hov(seg1, function () { return { t: it.name, r: [{ v: pc(it.v), l: d.donut.of || 'of creators' }] }; });
        off += len;
      });
      var dl = el('div', { class: 'dl' }, dn);
      d.donut.items.forEach(function (it, i) { var r = el('div', null, dl); el('i', { class: 'sw' }, r).style.background = RAMP[i % 6]; el('span', null, r, it.name); el('b', null, r, pc(it.v)); });
    }
    (d.cols || []).forEach(function (cl) { var b = el('div', null, g); subH(b, cl.title, cl.n); columns(b, cl.items, 130); });
    if (d.country) {
      var b4 = el('div', null, g); subH(b4, d.country.title, d.country.n);
      var bs = el('div', { class: 'bigshare' }, b4); el('b', null, bs, pc(d.country.top.v)); el('span', null, bs, d.country.top.name);
      var kv = el('div', { class: 'kv' }, b4); d.country.items.forEach(function (it) { var r = el('div', null, kv); el('span', null, r, it.name); el('b', null, r, pc(it.v)); });
    }
    if (d.states) { var b5 = el('div', null, g); subH(b5, d.states.title, d.states.n); barList(b5, d.states.items); }
    if (d.gender) {
      var b6 = el('div', null, g); subH(b6, d.gender.title, d.gender.n);
      var gd = el('div', { class: 'gender' }, b6);
      d.gender.items.forEach(function (it, i) { var x = el('div', null, gd); x.appendChild(person(tok(i ? '--org' : '--sp'))); var t = el('div', null, x); el('b', null, t, pc(it.v)); el('span', null, t, it.name); });
    }
    g.className = 'prof p' + g.children.length;
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };

  /* ---------- 7 ranking table ---------- */
  /* rank by one measure at a time: {measures: [{id, label, total}], rows: [{name, [id]: n, trend}], trendLabel}. No trendLabel: no trend column
     or several counts side by side, click a heading to sort: {columns: [{id, label}], rows}
     either can sit behind switches: {picks: [{label, options: [{id, label}]}], sets: {'id|id': rows}} */
  K.rankingTable = function (host, d) {
    var c = card(host, d.title), row = el('div', { class: 'row' }, c), body = el('div', { class: d.columns ? 'multi' : '' }, c);
    var picks = (d.picks || []).map(function (p) { return p.options[0].id; }), cols = d.columns, cur = (cols || d.measures)[0].id;
    (d.picks || []).forEach(function (p, pi) { seg(el('div', { class: 'seg' }, ctl(row, p.label)), p.options, picks[pi], function (v) { picks[pi] = v; draw(); }); });
    if (!cols && d.measures.length > 1) seg(el('div', { class: 'seg' }, ctl(row, 'Rank by')), d.measures, cur, function (v) { cur = v; draw(); });
    if (!row.children.length) row.remove();
    function num(v) { return v >= 1e5 ? fk(v) : f0(v); }
    function draw() {
      body.replaceChildren();
      var rows = (d.picks ? d.sets[picks.join('|')] : d.rows).slice().sort(function (a, b) { return b[cur] - a[cur]; });
      if (cols) {
        var head = [{ h: '#', a: 'l', cls: 'rk' }, { h: d.name, a: 'l' }], at = {}, sorted = 2;
        cols.forEach(function (k) { if (k.id === cur) sorted = head.length; at[head.length] = k.id; head.push({ h: k.label, sort: true }); head.push({ h: '', a: 'l', cls: 'barc' }); });
        var top = {}; cols.forEach(function (k) { top[k.id] = Math.max.apply(null, rows.map(function (r) { return r[k.id]; })) || 1; });   // each column on its own scale
        table(body, {
          show: d.show, sorted: sorted, onSort: function (i) { cur = at[i]; draw(); }, cols: head,
          rows: rows.map(function (r, i) { var o = [i + 1, { t: r.name }]; cols.forEach(function (k) { o.push(num(r[k.id])); o.push({ bar: r[k.id] / top[k.id], w: 120 }); }); return o; })
        });
        return;
      }
      var m = d.measures.filter(function (x) { return x.id === cur; })[0], max = rows[0][cur], tot = m.total || rows.reduce(function (a, r) { return a + r[cur]; }, 0);
      var hd = [{ h: '#', a: 'l' }, { h: d.name, a: 'l' }, { h: m.label }, { h: '', a: 'l' }, { h: m.total ? 'Share of all ' + m.label.toLowerCase() : 'Share' }];
      if (d.trendLabel) hd.push({ h: d.trendLabel, a: 'c' });
      table(body, {
        show: d.show, cols: hd,
        rows: rows.map(function (r, i) { var o = [i + 1, { t: r.name }, num(r[cur]), { bar: r[cur] / max }, pc(r[cur] / tot * 100)]; if (d.trendLabel) o.push({ mini: r.trend }); return o; })
      });
    }
    draw();
    if (d.foot) rich(el('p', { class: 'fine' }, c), d.foot);
  };

  /* ---------- 8 brand comparison over time ---------- */
  /* d: {title, pickLabel, unit, months, full, brands: [{name, color, v: [n]}]}. Up to four brands, colours --b0 to --b3; more than four: kind 26.
     Chips single brands out; the switch shows the count, the share of the brands shown, or the rank. unit: "posts" unless said */
  K.brandLines = function (host, d) {
    var c = card(host, d.title), row = el('div', { class: 'row' }, c), bc = ctl(row, d.pickLabel || 'Brands'), measure = 'posts', on = {}, n = d.months.length, last = n - 1, unit = d.unit || 'posts', U = unit.charAt(0).toUpperCase() + unit.slice(1);
    var ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
    var totals = d.months.map(function (_, i) { return d.brands.reduce(function (a, b) { return a + b.v[i]; }, 0); });
    function val(b, i) { return measure === 'posts' ? b.v[i] : measure === 'share' ? b.v[i] / totals[i] * 100 : 1 + d.brands.filter(function (o) { return o.v[i] > b.v[i]; }).length; }
    function show(b, i) { var v = val(b, i); return measure === 'posts' ? f0(v) : measure === 'share' ? Math.round(v) + '%' : ORD[v - 1]; }
    d.brands.forEach(function (b) {
      on[b.name] = true;
      var ch = el('button', { type: 'button', class: 'chip tg', 'aria-pressed': 'true' }, bc); el('i', { class: 'sw dot' }, ch).style.background = cv(b.color);
      ch.appendChild(document.createTextNode(b.name));
      ch.addEventListener('click', function () { on[b.name] = !on[b.name]; ch.setAttribute('aria-pressed', String(on[b.name])); draw(); });
    });
    seg(el('div', { class: 'seg' }, ctl(row, 'Show')), [{ id: 'posts', label: U }, { id: 'share', label: 'Share of ' + unit }, { id: 'rank', label: 'Rank' }], measure, function (v) { measure = v; draw(); });
    var plot = el('div', { class: 'plot' }, c);
    tableView(c, ['Month'].concat(d.brands.map(function (b) { return b.name; })), d.months.map(function (_, i) { return [d.full[i]].concat(d.brands.map(function (b) { return f0(b.v[i]); })); }));
    function draw() {
      plot.replaceChildren();
      var W = plot.clientWidth, H = 310, m = { t: 16, r: W < 520 ? 92 : 124, b: 28, l: measure === 'rank' ? 36 : 42 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': U + ' that mention each brand, month by month' }, plot);
      var x0 = m.l, x1 = W - m.r, x = function (i) { return x0 + (x1 - x0) * i / last; }, y, nb = d.brands.length;
      if (measure === 'rank') {
        y = function (v) { return m.t + 18 + (H - m.t - m.b - 36) * (v - 1) / Math.max(1, nb - 1); };
        for (var r = 1; r <= nb; r++) { sv('line', { x1: x0, x2: x1, y1: y(r), y2: y(r), class: 'grid' }, svg); sv('text', { x: x0 - 10, y: y(r) + 4, class: 'ax', 'text-anchor': 'end' }, svg, ORD[r - 1]); }
      } else {
        var mx = 0; d.brands.forEach(function (b) { for (var i = 0; i < n; i++) mx = Math.max(mx, val(b, i)); });
        var tk = ticks(mx), top = tk[tk.length - 1];
        y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / top); };
        tk.forEach(function (t) { sv('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), class: 'grid' }, svg); sv('text', { x: x0 - 8, y: y(t) + 4, class: 'ax', 'text-anchor': 'end' }, svg, measure === 'share' ? t + '%' : fk(t)); });
      }
      d.months.forEach(function (mm, i) { if ((x1 - x0) / last < 30 && i % 3 && i !== last) return; sv('text', { x: x(i), y: H - 8, class: 'ax', 'text-anchor': 'middle' }, svg, mm); });
      var order = d.brands.filter(function (b) { return !on[b.name]; }).concat(d.brands.filter(function (b) { return on[b.name]; })), ends = [];
      order.forEach(function (b) {
        var sel = on[b.name], col = sel ? tok(b.color) : tok('--mute');
        sv('polyline', { points: b.v.map(function (_, i) { return x(i).toFixed(1) + ',' + y(val(b, i)).toFixed(1); }).join(' '), fill: 'none', stroke: col, 'stroke-width': sel ? 2 : 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
        if (sel && measure === 'rank') b.v.forEach(function (_, i) { sv('circle', { cx: x(i), cy: y(val(b, i)), r: 4.5, fill: col, stroke: '#fff', 'stroke-width': 2 }, svg); });
        if (sel) { sv('circle', { cx: x(last), cy: y(val(b, last)), r: 5, fill: col, stroke: '#fff', 'stroke-width': 2 }, svg); ends.push({ b: b, y: y(val(b, last)) }); }
      });
      ends.sort(function (a, b) { return a.y - b.y; }); ends.forEach(function (e) { e.ly = e.y; });
      for (var k = 1; k < ends.length; k++) if (ends[k].ly - ends[k - 1].ly < 30) ends[k].ly = ends[k - 1].ly + 30;
      var over = ends.length ? ends[ends.length - 1].ly - (H - m.b - 8) : 0;
      if (over > 0) ends.forEach(function (e) { e.ly -= over; });
      ends.forEach(function (e) {
        if (Math.abs(e.ly - e.y) > 3) sv('line', { x1: x(last) + 7, y1: e.y, x2: x1 + 12, y2: e.ly - 3, stroke: tok('--mute'), 'stroke-width': 1 }, svg);
        sv('text', { x: x1 + 16, y: e.ly - 1, class: 'lbl' }, svg, e.b.name); sv('text', { x: x1 + 16, y: e.ly + 13, class: 'lbl2' }, svg, show(e.b, last));
      });
      var cross = sv('line', { y1: m.t, y2: H - m.b, stroke: tok('--ink-3'), 'stroke-width': 1, visibility: 'hidden' }, svg);
      var hit = sv('rect', { x: x0 - 10, y: m.t, width: x1 - x0 + 20, height: H - m.t - m.b, class: 'hit' }, svg);
      function at(e) {
        var r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(last, Math.round((e.clientX - r.left - x0) / (x1 - x0) * last)));
        cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('visibility', 'visible');
        var rows = d.brands.filter(function (b) { return on[b.name]; }).sort(function (a, b) { return b.v[i] - a.v[i]; }).map(function (b) { return { c: b.color, v: show(b, i), l: b.name }; });
        showTip(e.clientX, e.clientY, { t: d.full[i], r: rows.length ? rows : [{ v: 'Nothing chosen', l: '' }] });
      }
      hit.addEventListener('pointermove', at); hit.addEventListener('pointerenter', at);
      hit.addEventListener('pointerleave', function () { cross.setAttribute('visibility', 'hidden'); hideTip(); });
    }
    responsive(draw);
  };

  /* ---------- 9 tiers over time ---------- */
  /* d: {title, note, unit, months, full, tiers: [{name, color, v: [n]}]}. Stacked columns per month, a switch for the count or the share,
     click a tier to single it out. unit: "posts" unless said ("mentions"). One set of numbers: per platform, put it inside K.tabs */
  K.tiersOverTime = function (host, d) {
    var c = card(host, d.title, d.note), row = el('div', { class: 'row' }, c), tc = ctl(row, 'Tier'), mode = 'count', focus = null, chips = {}, n = d.months.length, unit = d.unit || 'posts', U = unit.charAt(0).toUpperCase() + unit.slice(1);
    var tot = d.months.map(function (_, i) { return d.tiers.reduce(function (a, t) { return a + t.v[i]; }, 0); });
    d.tiers.forEach(function (t) {
      var ch = el('button', { type: 'button', class: 'chip tg', 'aria-pressed': 'true' }, tc); el('i', { class: 'sw' }, ch).style.background = cv(t.color);
      ch.appendChild(document.createTextNode(t.name));
      ch.addEventListener('click', function () { focus = focus === t.name ? null : t.name; d.tiers.forEach(function (o) { chips[o.name].setAttribute('aria-pressed', String(!focus || focus === o.name)); }); draw(); });
      chips[t.name] = ch;
    });
    seg(el('div', { class: 'seg' }, ctl(row, 'Show')), [{ id: 'count', label: U }, { id: 'share', label: 'Share' }], mode, function (v) { mode = v; draw(); });
    var plot = el('div', { class: 'plot' }, c);
    tableView(c, ['Month'].concat(d.tiers.map(function (t) { return t.name; })).concat(['All']), d.months.map(function (_, i) { return [d.full[i]].concat(d.tiers.map(function (t) { return f0(t.v[i]); })).concat([f0(tot[i])]); }));
    function draw() {
      plot.replaceChildren();
      var W = plot.clientWidth, H = 290, m = { t: 14, r: 12, b: 28, l: 42 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': U + ' per month, stacked by tier' }, plot);
      var tk = mode === 'share' ? [0, 25, 50, 75, 100] : ticks(Math.max.apply(null, tot)), top = tk[tk.length - 1], x0 = m.l, x1 = W - m.r, bw = (x1 - x0) / n, cw = Math.min(24, bw * 0.62);
      var y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / top); };
      tk.forEach(function (t) { sv('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), class: 'grid' }, svg); sv('text', { x: x0 - 8, y: y(t) + 4, class: 'ax', 'text-anchor': 'end' }, svg, mode === 'share' ? t + '%' : fk(t)); });
      d.months.forEach(function (mm, i) {
        var cx = x0 + bw * i + bw / 2, acc = 0, g = sv('g', null, svg);
        d.tiers.forEach(function (t, ti) {
          var v = mode === 'share' ? t.v[i] / tot[i] * 100 : t.v[i], yb = y(acc), yt = y(acc + v), lastT = ti === d.tiers.length - 1, h = yb - yt - (lastT ? 0 : 2), yy = yt + (lastT ? 0 : 2);
          var a = { fill: tok(t.color), opacity: !focus || focus === t.name ? 1 : 0.16 };
          if (lastT) { a.d = colPath(cx - cw / 2, yy, cw, h, 4); sv('path', a, g); } else { a.x = cx - cw / 2; a.y = yy; a.width = cw; a.height = Math.max(0, h); sv('rect', a, g); }
          acc += v;
        });
        hov(sv('rect', { x: cx - bw / 2, y: m.t, width: bw, height: H - m.t - m.b, class: 'hit' }, g), function () {
          return { t: d.full[i] + ' · ' + f0(tot[i]) + ' ' + unit, r: d.tiers.slice().reverse().map(function (t) { return { c: t.color, v: f0(t.v[i]), l: t.name + ' · ' + Math.round(t.v[i] / tot[i] * 100) + '%' }; }) };
        });
        sv('text', { x: cx, y: H - 8, class: 'ax', 'text-anchor': 'middle' }, svg, mm);
      });
    }
    responsive(draw);
  };

  /* ---------- 9 posts per day as a calendar ---------- */
  /* d: {title, sub, start, values: [n], unit, events: [{name, from, to, label}]}. One square per day, from start (YYYY-MM-DD), values in day order.
     events: the days to mark, from and to as YYYY-MM-DD */
  K.calendar = function (host, d) {
    var c = card(host, d.title, d.sub), plot = el('div', { class: 'plot' }, c), Q = ['--q0', '--q1', '--q2', '--q3', '--q4'];
    var DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var p = d.start.split('-'), start = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var days = d.values.map(function (v, i) {
      var dt = new Date(start + i * 864e5), iso = dt.toISOString().slice(0, 10), ev = null;
      (d.events || []).forEach(function (e) { if (iso >= e.from && iso <= e.to) ev = e.name; });
      return { dt: dt, wd: (dt.getUTCDay() + 6) % 7, v: v, ev: ev };
    });
    var sorted = d.values.slice().sort(function (a, b) { return a - b; }), cuts = [0.2, 0.4, 0.6, 0.8].map(function (q) { return sorted[Math.floor(q * sorted.length)]; });
    function bin(v) { var b = 0; cuts.forEach(function (x) { if (v >= x) b++; }); return b; }
    var lg = el('div', { class: 'legend' }, c); lg.style.margin = '12px 0 0';
    var l1 = el('span', null, lg, 'Fewer ' + d.unit);
    Q.forEach(function (q) { var s = el('i', { class: 'sw' }, l1); s.style.cssText = 'width:14px;height:14px;background:var(' + q + ')'; });
    l1.appendChild(document.createTextNode('More ' + d.unit));
    (d.events || []).forEach(function (e) { var l2 = el('span', null, lg); el('i', { class: 'sw' }, l2).style.cssText = 'width:14px;height:14px;background:transparent;box-shadow:inset 0 0 0 2px var(--navy)'; l2.appendChild(document.createTextNode(e.name + ', ' + e.label)); });
    var wk = [];
    days.forEach(function (x, i) { var w = Math.floor((i + days[0].wd) / 7); if (!wk[w]) wk[w] = { from: x.dt, v: 0, ev: '' }; wk[w].v += x.v; if (x.ev) wk[w].ev = x.ev; });
    tableView(c, ['Week from', d.unit.charAt(0).toUpperCase() + d.unit.slice(1), 'Event'], wk.map(function (w) { return [w.from.getUTCDate() + ' ' + MN[w.from.getUTCMonth()], f0(w.v), w.ev]; }));
    responsive(function () {
      plot.replaceChildren();
      var W = plot.clientWidth, left = 38, topPad = 22, off = days[0].wd, weeks = Math.ceil((days.length + off) / 7), gap = 3;
      var cs = Math.max(11, Math.min(30, Math.floor((W - left) / weeks) - gap)), H = topPad + 7 * (cs + gap);
      var svg = sv('svg', { width: Math.min(W, left + weeks * (cs + gap)), height: H, role: 'img', 'aria-label': 'Calendar of ' + d.unit + ' per day, darker squares mean more' }, plot), seen = {};
      [0, 2, 4, 6].forEach(function (i) { sv('text', { x: 0, y: topPad + i * (cs + gap) + cs / 2 + 4, class: 'ax' }, svg, DOW[i]); });
      days.forEach(function (x, i) {
        var col = Math.floor((i + off) / 7), px = left + col * (cs + gap), py = topPad + x.wd * (cs + gap), mo = x.dt.getUTCMonth();
        if (!seen[mo] && (x.dt.getUTCDate() <= 7)) { seen[mo] = 1; sv('text', { x: px, y: 12, class: 'lbl2' }, svg, MN[mo]); }
        var rc = sv('rect', { x: px, y: py, width: cs, height: cs, rx: 4, fill: tok(Q[bin(x.v)]) }, svg);
        if (x.ev) { rc.setAttribute('stroke', tok('--navy')); rc.setAttribute('stroke-width', 2); }
        hov(rc, function () { return { t: DOW[x.wd] + ' ' + x.dt.getUTCDate() + ' ' + MN[mo], r: [{ v: f0(x.v), l: d.unit }].concat(x.ev ? [{ v: x.ev, l: '' }] : []) }; }, true);
      });
    });
  };

  /* ---------- 10 tier rules ---------- */
  /* d: {title, unit, steps: [{name, color, n, s, q, eg}]}. The steps in the order the checks run; the last one is what is left (organic).
     n: how many got this tier, q: the check as a question, eg: an example of what fires it. unit: "posts" unless said ("brand posts", "mentions").
     The shares are whole percentages that add up to 100, as in kind 27. s on every step: the share as the workbook holds it, shown as it is.
     One set of numbers: per platform, put it inside K.tabs */
  K.tierRules = function (host, d) {
    var total = d.steps.reduce(function (a, s) { return a + s.n; }, 0), c = card(host, d.title), left = total, n = d.steps.length, unit = d.unit || 'posts', sh = d.steps.every(function (s) { return s.s != null; }) ? given(d.steps.map(function (s) { return s.s; })) : whole(d.steps.map(function (s) { return s.n; }));
    el('h3', null, c, 'How ' + f0(total) + ' ' + unit + ' split into ' + n + ' tiers');
    tall(c, d.steps.map(function (s, i) { return { name: s.name, v: s.n, color: s.color, dark: i === n - 1, tip: 'of all ' + unit, show: sh[i] + '%' }; }), true);
    var box = el('div', { class: 'steps' }, c);
    d.steps.forEach(function (s, i) {
      var st = el('div', { class: 'step' }, box), isLast = i === n - 1;
      el('div', { class: 'k' }, st, isLast ? 'No check passed' : 'Check ' + (i + 1));
      el('p', { class: 'ask' }, st, s.q);
      var t = el('div', { class: 'tier' }, st); el('i', { class: 'sw' }, t).style.background = cv(s.color); t.appendChild(document.createTextNode((isLast ? '' : 'Yes: ') + s.name));
      var nn = el('div', { class: 'n' }, st, f0(s.n)); el('small', null, nn, sh[i] + '% of ' + unit);
      el('code', null, st, s.eg);
      left -= s.n;
      if (!isLast) el('div', { class: 'on' }, st, 'No: ' + f0(left) + ' ' + unit + ' go on to ' + (i < n - 2 ? 'check ' + (i + 2) : d.steps[n - 1].name.toLowerCase()));
    });
  };

  /* ---------- 11 how a brand is matched ---------- */
  /* d: {title, unit, total, post: {initials, handle, meta, label: {t, n}, caption: [text or {t, n}]}, signals: [{name, v}], tags: [[tag, count]], show, never: [[what, why]]}.
     One example post with the matched parts marked: n is the number of the signal the part belongs to (1 is the first signal).
     signals: one bar each, v out of total. tags: the hashtags that count, the first four (or show) visible. never: what is never counted, and why.
     The counts are for one brand on one platform: say which in the title. unit: "posts" unless said.
     Optional: post, the count of a tag (a tag alone: [tag]), tags and never. Leave out what the workbook doesn't hold */
  K.brandMatch = function (host, d) {
    var c = card(host, d.title), two = el('div', d.post ? { class: 'two' } : null, c);
    function mk(parent, text, n) { var m = el('mark', null, parent, text); el('span', { class: 'bn' }, m, String(n)); }
    function line(parent, segs) { segs.forEach(function (s) { if (typeof s === 'string') parent.appendChild(document.createTextNode(s)); else mk(parent, s.t, s.n); }); }
    if (d.post) {
      var post = el('div', { class: 'post' }, two), who = el('div', { class: 'who' }, post);
      el('span', { class: 'av' }, who, d.post.initials);
      var w2 = el('div', null, who); el('div', null, w2, d.post.handle); el('div', { class: 'meta' }, w2, d.post.meta);
      if (d.post.label) line(el('p', null, post), [d.post.label]);
      line(el('p', null, post), d.post.caption);
    }
    var right = el('div', null, two), ms = el('div', { class: 'meters' }, right);
    d.signals.forEach(function (s, i) {
      var pct = Math.round(s.v / d.total * 100), m = el('div', { class: 'meter' }, ms), nm = el('div', { class: 'nm' }, m, s.name);
      el('span', { class: 'bn' }, nm, String(i + 1));
      var vl = el('div', { class: 'vl' }, m); el('b', null, vl, pct + '%'); vl.appendChild(document.createTextNode(' · ' + f0(s.v) + ' ' + (d.unit || 'posts')));
      el('i', null, el('div', { class: 'track wash' }, m)).style.width = pct + '%';
    });
    el('p', { class: 'fine' }, right, 'A post can match on more than one signal, so the shares add up to more than 100%.');
    if (!d.tags) d.tags = [];
    if (d.tags.length) el('div', { class: 'tagl' }, c, 'Hashtags that count');
    var th = el('div', { class: 'tags' }, c), open = false, first = d.show || 4;
    function drawTags() {
      th.replaceChildren();
      d.tags.slice(0, open ? d.tags.length : first).forEach(function (t) { var x = el('span', { class: 'tag' }, th, t[0]); if (t[1] != null) el('b', null, x, f0(t[1])); });
      if (d.tags.length > first) el('button', { type: 'button', class: 'tagmore' }, th, open ? 'Show fewer' : '+' + (d.tags.length - first) + ' more').addEventListener('click', function () { open = !open; drawTags(); });
    }
    drawTags();
    if (!d.never || !d.never.length) return;
    el('div', { class: 'tagl' }, c, 'Never counted');
    var no = el('div', { class: 'tags' }, c);
    d.never.forEach(function (x) { var t = el('span', { class: 'tag no' }, no); el('s', null, t, x[0]); el('em', null, t, x[1]); });
  };

  /* ---------- 12 sentiment ---------- */
  /* bars: {title, note, unit, rows: [{name, n, pos, neu, neg}], foot}, one stacked bar per row (a platform).
     table: {title, name, unit, show, rows: [{name, n, neg, pos, neu}]}, or grouped: {groups: [{name, rows}]} in place of rows.
     pos, neu and neg are percent. unit: what was scored, "posts" unless said ("comments"). A row's count is n */
  var SENT = [{ name: 'Positive', color: '--pos', k: 'pos' }, { name: 'Neutral', color: '--neu', k: 'neu' }, { name: 'Negative', color: '--neg', k: 'neg' }];
  function sentN(r) { return r.n != null ? r.n : r.posts; }
  function sentBar(parent, r, unit) { return tall(parent, SENT.map(function (s) { return { name: s.name, v: r[s.k], color: s.color, dark: true, tip: 'of ' + (unit || 'posts') }; })); }
  K.sentimentBars = function (host, d) {
    var unit = d.unit || 'posts', c = card(host, d.title, d.note); legend(c, SENT);
    var g = el('div', { class: 'split two' }, c);
    d.rows.forEach(function (r) { var sr = el('div', { class: 'sr' }, g), n = el('div', { class: 'n' }, sr, r.name); if (sentN(r)) el('small', null, n, f0(sentN(r)) + ' ' + unit); sentBar(sr, r, unit); });
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };
  K.sentimentTable = function (host, d) {
    var unit = d.unit || 'posts', U = unit.charAt(0).toUpperCase() + unit.slice(1), c = card(host, d.title), body = el('div', null, c), KEYS = { 2: 'n', 3: 'neg', 5: 'pos' }, sorted = 2;
    function val(r, k) { return k === 'n' ? sentN(r) : r[k]; }
    function draw() {
      body.replaceChildren();
      var out = [];
      (d.groups || [{ rows: d.rows }]).forEach(function (g) {
        if (g.name) out.push({ group: g.name });
        g.rows.slice().sort(function (a, b) { return val(b, KEYS[sorted]) - val(a, KEYS[sorted]); }).forEach(function (r, i) { out.push([i + 1, { t: r.name }, f0(sentN(r)), r.neg + '%', { div: [r.neg, r.pos] }, r.pos + '%', r.neu + '%']); });
      });
      table(body, {
        show: d.groups ? null : d.show, sorted: sorted, onSort: function (i) { sorted = i; draw(); },
        cols: [{ h: '#', a: 'l' }, { h: d.name, a: 'l' }, { h: U, sort: true }, { h: 'Negative', sort: true }, { h: '', a: 'c' }, { h: 'Positive', a: 'l', sort: true }, { h: 'Neutral' }],
        rows: out
      });
    }
    draw();
    el('p', { class: 'fine' }, c, 'Click ' + U + ', Positive or Negative to sort.');
  };
  K.sentBar = sentBar;

  /* boot: draw every [data-kit] block on the page from the data object */
  K.boot = function (data) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-kit]'), function (host) {
      var fn = K[host.dataset.kit], d = data[host.dataset.src];
      if (!fn || !d) { host.textContent = 'Missing: ' + host.dataset.kit + ' / ' + host.dataset.src; return; }
      if (K.showKinds && host.dataset.kind) { var p = host.dataset.kind.split('|'), k = el('div', { class: 'kind' }); el('b', null, k, p[0]); k.appendChild(document.createTextNode(p[1] || '')); host.appendChild(k); }
      fn(host, d);
    });
    var lastW = innerWidth, timer = null;
    function all() { hideTip(); redraws.forEach(function (f) { f(); }); }
    addEventListener('resize', function () { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(timer); timer = setTimeout(all, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);
  };

  u.el = el; u.sv = sv; u.tok = tok; u.cv = cv; u.f0 = f0; u.fk = fk; u.pc = pc; u.ticks = ticks; u.rng = rng; u.colPath = colPath; u.rich = rich;
  u.showTip = showTip; u.hideTip = hideTip; u.hov = hov; u.seg = seg; u.ctl = ctl; u.pick = pick; u.legend = legend; u.tableView = tableView; u.spark = spark; u.person = person;
  u.card = card; u.subH = subH; u.tall = tall; u.capture = capture; u.whole = whole; u.given = given; u.barList = barList; u.columns = columns; u.table = table; u.responsive = responsive;
  K.u = u;
  return K;
})();

/* kinds 13 to 29 */
(function (K) {
  'use strict';
  var u = K.u, el = u.el, sv = u.sv, tok = u.tok, cv = u.cv, f0 = u.f0, fk = u.fk, pc = u.pc, ticks = u.ticks, rng = u.rng, colPath = u.colPath, rich = u.rich,
    showTip = u.showTip, hideTip = u.hideTip, hov = u.hov, seg = u.seg, ctl = u.ctl, pick = u.pick, legend = u.legend, tableView = u.tableView, spark = u.spark, person = u.person,
    card = u.card, subH = u.subH, barList = u.barList, columns = u.columns, table = u.table, responsive = u.responsive, given = u.given;
  var PC = { Instagram: '--ig', TikTok: '--tt', YouTube: '--yt' }, TC = { Paid: '--t0', Campaign: '--t1', Likely: '--t2', Organic: '--t3' };
  var Q = ['--q0', '--q1', '--q2', '--q3', '--q4'];
  function platPill(parent, p) { var x = el('span', { class: 'pill' }, parent); el('i', { class: 'sw dot' }, x).style.background = cv(PC[p]); x.appendChild(document.createTextNode(p)); return x; }

  /* ---------- 13 group against group ---------- */
  /* d: {title, rowLabel, rows: [names], groups: [{name, color}, {name, color}], measures: [{id, label, unit, dp, a: [n], b: [n], title}]}.
     Two dots per row with the gap drawn between them; a switch when there is more than one measure. a and b: one value per row for the first and the second group.
     unit: "%" or "", dp: decimals, title: the headline for that measure. The rows are sizes, platforms or other groups; months as rows: kind 28 */
  K.groupGap = function (host, d) {
    var c = card(host, d.title), h3 = el('h3', null, c), row = el('div', { class: 'row' }, c), cur = d.measures[0].id;
    legend(row, d.groups, true).style.margin = '0';
    seg(el('div', { class: 'seg' }, ctl(row, 'Measure')), d.measures, cur, function (v) { cur = v; draw(); });
    var plot = el('div', { class: 'plot' }, c), tv = el('div', null, c);
    function draw() {
      var M = d.measures.filter(function (x) { return x.id === cur; })[0], dp = M.dp, unit = M.unit || '';
      function gap(g) { var r = Math.abs(g).toFixed(dp); return +r === 0 ? 'same' : (g > 0 ? '+' : '−') + r + (unit === '%' ? ' pts' : ''); }   // a gap that rounds to 0 reads "same", never "+0" or "−0"
      h3.textContent = M.title; plot.replaceChildren(); tv.replaceChildren();
      tableView(tv, [d.rowLabel, d.groups[0].name, d.groups[1].name, 'Gap'], d.rows.map(function (s, i) { var g = M.a[i] - M.b[i]; return [s, M.a[i].toFixed(dp) + unit, M.b[i].toFixed(dp) + unit, gap(g)]; }));
      var W = plot.clientWidth, rh = 42, m = { t: 8, r: 78, b: 30, l: 58 }, H = m.t + m.b + rh * d.rows.length;
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': M.label + ' of ' + d.groups[0].name.toLowerCase() + ' and ' + d.groups[1].name.toLowerCase() + ', by ' + d.rowLabel.toLowerCase() }, plot);
      var tk = ticks(Math.max.apply(null, M.a.concat(M.b))), top = tk[tk.length - 1], x0 = m.l, x1 = W - m.r, x = function (v) { return x0 + (x1 - x0) * v / top; };
      tk.forEach(function (t) { sv('line', { x1: x(t), x2: x(t), y1: m.t, y2: H - m.b, class: 'grid' }, svg); sv('text', { x: x(t), y: H - 10, class: 'ax', 'text-anchor': 'middle' }, svg, t + unit); });
      d.rows.forEach(function (s, i) {
        var cy = m.t + rh * i + rh / 2, a = M.a[i], b = M.b[i], g = a - b, gg = sv('g', null, svg);
        sv('text', { x: 0, y: cy + 4, class: 'lbl' }, gg, s);
        sv('line', { x1: x(Math.min(a, b)), x2: x(Math.max(a, b)), y1: cy, y2: cy, stroke: '#C9D7EA', 'stroke-width': 5, 'stroke-linecap': 'round' }, gg);
        sv('circle', { cx: x(b), cy: cy, r: 7, fill: tok(d.groups[1].color), stroke: '#fff', 'stroke-width': 2 }, gg);
        sv('circle', { cx: x(a), cy: cy, r: 7, fill: tok(d.groups[0].color), stroke: '#fff', 'stroke-width': 2 }, gg);
        sv('text', { x: x(Math.max(a, b)) + 14, y: cy + 4, class: 'lbl2' }, gg, gap(g));
        hov(sv('rect', { x: 0, y: cy - rh / 2, width: W, height: rh, class: 'hit' }, gg), function () {
          return { t: s + ' · ' + M.label, r: [{ c: d.groups[0].color, v: a.toFixed(dp) + unit, l: d.groups[0].name }, { c: d.groups[1].color, v: b.toFixed(dp) + unit, l: d.groups[1].name }] };
        });
      });
    }
    responsive(draw);
  };

  /* ---------- 14 quote examples ---------- */
  /* d: {title, lede, cols: [{title, n, color, items: [{q, by}]}], foot}. Two columns of quotes. q: the words, by: who, where and when in one line */
  K.quotes = function (host, d) {
    var c = card(host, d.title);
    if (d.lede) rich(el('p', { class: 'lede' }, c), d.lede);
    var g = el('div', { class: 'qcols' }, c);
    d.cols.forEach(function (col) {
      var b = el('div', null, g), h = subH(b, col.title, col.n), s = el('i', { class: 'sw dot' });
      s.style.background = cv(col.color); s.style.alignSelf = 'center'; h.insertBefore(s, h.firstChild);
      col.items.forEach(function (q) { var x = el('div', { class: 'q' }, b); el('p', null, x, '“' + q.q + '”'); el('span', null, x, q.by); });
    });
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };

  /* ---------- 15 audience profile ---------- */
  /* genderAge: {title, n, boxes: [{v, l}], a: {name, share}, b: {name, share}, ages: [{name, a, b}], foot}. Three headline boxes and an age pyramid;
       every bar is a share of all followers, so the bars add up to 100. One group of followers: per platform, put it inside K.tabs.
     whereLives: {title, n, top: {v, l}, lists: [{title, n, items: [{name, v}]}]}. 100 squares with top.v filled, then bar lists. Per platform: kind 29.
     dotRows: {title, h3, head, series: [{name, color}], max, rows: [[label, v, v, ...]]}. One row per measure, one dot per series (platform), on a scale from 0 to max percent.
       For measures about different things; shares of one whole: kind 29 */
  K.genderAge = function (host, d) {
    var c = card(host, d.title, d.n), g = el('div', { class: 'ga' }, c), bx = el('div', { class: 'boxes' }, g), max = 0;
    d.boxes.forEach(function (b) { var x = el('div', { class: 'box' }, bx); el('b', null, x, b.v); el('span', null, x, b.l); });
    d.ages.forEach(function (a) { max = Math.max(max, a.a, a.b); });
    var p = el('div', { class: 'pyr', role: 'img' }, g);
    p.setAttribute('aria-label', 'Followers by age: ' + d.ages.map(function (a) { return a.name + ' ' + d.a.name.toLowerCase() + ' ' + pc(a.a) + ', ' + d.b.name.toLowerCase() + ' ' + pc(a.b); }).join('; '));
    el('span', null, p); var ha = el('div', { class: 'hd' }, p); ha.style.textAlign = 'right'; el('b', null, ha, pc(d.a.share)); ha.appendChild(document.createTextNode(d.a.name));
    el('span', null, p); var hb = el('div', { class: 'hd' }, p); el('b', null, hb, pc(d.b.share)); hb.appendChild(document.createTextNode(d.b.name)); el('span', null, p);
    d.ages.forEach(function (a) {
      el('span', { class: 'r' }, p, pc(a.a));
      el('i', null, el('div', { class: 'a' }, p)).style.width = a.a / max * 100 + '%';
      el('span', { class: 'mid' }, p, a.name);
      el('i', null, el('div', { class: 'b' }, p)).style.width = a.b / max * 100 + '%';
      el('span', { class: 'l' }, p, pc(a.b));
    });
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };
  K.whereLives = function (host, d) {
    var c = card(host, d.title, d.n), g = el('div', { class: 'wl' }, c), a = el('div', null, g), n = Math.round(d.top.v);
    var w = el('div', { class: 'waffle', role: 'img', 'aria-label': n + ' of 100 squares are filled' }, a);
    for (var i = 0; i < 100; i++) el('i', { class: i < n ? 'on' : '' }, w);
    el('div', { class: 'big' }, a, pc(d.top.v)); el('div', { class: 'cap' }, a, d.top.l);
    d.lists.forEach(function (l) { var b = el('div', null, g); subH(b, l.title, l.n); barList(b, l.items); });
  };
  K.dotRows = function (host, d) {
    var c = card(host, d.title);
    if (d.h3) el('h3', null, c, d.h3);
    legend(c, d.series, true);
    var plot = el('div', { class: 'plot' }, c);
    tableView(c, [d.head].concat(d.series.map(function (s) { return s.name; })), d.rows.map(function (r) { return [r[0]].concat(r.slice(1).map(function (v) { return v + '%'; })); }));
    responsive(function () {
      plot.replaceChildren();
      var W = plot.clientWidth, rh = 40, m = { t: 8, r: 20, b: 30, l: W < 520 ? 124 : 176 }, H = m.t + m.b + rh * d.rows.length;
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': d.head + ' for each measure, one dot per platform' }, plot);
      var x0 = m.l, x1 = W - m.r, top = d.max || 100, x = function (v) { return x0 + (x1 - x0) * v / top; };
      ticks(top).forEach(function (t) { if (t > top) return; sv('line', { x1: x(t), x2: x(t), y1: m.t, y2: H - m.b, class: 'grid' }, svg); sv('text', { x: x(t), y: H - 10, class: 'ax', 'text-anchor': 'middle' }, svg, t + '%'); });
      d.rows.forEach(function (r, i) {
        var cy = m.t + rh * i + rh / 2, g = sv('g', null, svg), vals = r.slice(1);
        sv('text', { x: 0, y: cy + 4, class: 'lbl' }, g, r[0]);
        sv('line', { x1: x(Math.min.apply(null, vals)), x2: x(Math.max.apply(null, vals)), y1: cy, y2: cy, stroke: tok('--line'), 'stroke-width': 2 }, g);
        d.series.forEach(function (s, si) { sv('circle', { cx: x(vals[si]), cy: cy, r: 6.5, fill: tok(s.color), stroke: '#fff', 'stroke-width': 2 }, g); });
        hov(sv('rect', { x: 0, y: cy - rh / 2, width: W, height: rh, class: 'hit' }, g), function () { return { t: r[0], r: d.series.map(function (s, si) { return { c: s.color, v: vals[si] + '%', l: s.name }; }) }; });
      });
    });
  };

  /* ---------- 16 creator list ---------- */
  /* d: {title, sizes: [names], trendLabel, erMax, creators: [{h, size, plat, fol, er, topic, tr: [n]}], foot}. Cards with search and size chips, and a switch to a table.
     h: the handle without @, fol: followers, er: engagement rate in percent (its bar runs to erMax), tr: the numbers of the small trend line */
  K.creatorCards = function (host, d) {
    var c = card(host, d.title), row = el('div', { class: 'row' }, c), q = '', size = 'All', view = 'cards', erMax = d.erMax || 9;
    var inp = el('input', { class: 'search', type: 'search', placeholder: 'Search a creator or topic', 'aria-label': 'Search a creator or topic' }, row);
    inp.addEventListener('input', function (e) { q = e.target.value.trim().toLowerCase(); draw(); });
    pick(row, 'Size', ['All'].concat(d.sizes), size, function (v) { size = v; draw(); });
    seg(el('div', { class: 'seg' }, ctl(row, 'View')), [{ id: 'cards', label: 'Cards' }, { id: 'rows', label: 'Table' }], view, function (v) { view = v; draw(); });
    var out = el('div', null, c);
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
    function draw() {
      out.replaceChildren();
      var list = d.creators.filter(function (x) { return (size === 'All' || x.size === size) && (!q || x.h.indexOf(q) > -1 || x.topic.toLowerCase().indexOf(q) > -1); }).sort(function (a, b) { return b.fol - a.fol; });
      if (!list.length) { el('div', { class: 'empty' }, out, 'No creator matches. Clear the search or pick another size.'); return; }
      if (view === 'cards') {
        var g = el('div', { class: 'cards' }, out);
        list.forEach(function (x) {
          var cc = el('div', { class: 'cc' }, g), who = el('div', { class: 'who' }, cc);
          el('span', { class: 'av' }, who, x.h.replace(/^[^.]*\./, '').slice(0, 2).toUpperCase());
          var w = el('div', null, who); el('div', { class: 'h' }, w, '@' + x.h); el('div', { class: 't' }, w, x.topic);
          var p = el('div', { class: 'pills' }, cc); el('span', { class: 'pill' }, p, x.size); platPill(p, x.plat);
          el('small', null, el('div', { class: 'big' }, cc, fk(x.fol)), 'followers');
          var er = el('div', { class: 'er' }, cc); el('span', null, er, 'Engagement rate'); el('b', null, er, x.er.toFixed(1) + '%');
          el('i', null, el('div', { class: 'track' }, er)).style.width = Math.min(100, x.er / erMax * 100) + '%';
          var sp = el('div', { class: 'sp' }, cc); el('span', null, sp, d.trendLabel); sp.appendChild(spark(x.tr, 84, 26));
        });
      } else {
        var mf = Math.max.apply(null, list.map(function (x) { return x.fol; }));
        table(out, {
          cols: [{ h: 'Creator', a: 'l' }, { h: 'Size', a: 'l' }, { h: 'Platform', a: 'l' }, { h: 'Followers' }, { h: '', a: 'l' }, { h: 'Engagement rate' }, { h: d.trendLabel, a: 'c' }],
          rows: list.map(function (x) { return [{ t: '@' + x.h, sub: x.topic }, x.size, { pill: x.plat, c: PC[x.plat] }, fk(x.fol), { bar: x.fol / mf, w: 120 }, x.er.toFixed(1) + '%', { mini: x.tr }]; })
        });
      }
    }
    draw();
  };

  /* ---------- 17 map ---------- */
  /* d: {title, pickLabel, tableTitle, options: [{id, label}], modes: [{id, label, of, head, count, lede}], data: {[option id]: {[mode id]: {n, states: {name: share}, cities: [[name, share]]}}}, foot}.
     A US map shaded by state; the page also needs us-states.js. options: the picker (topics). modes: the switch (creators, audience) */
  K.stateMap = function (host, d) {
    var c = card(host), head = el('div', { class: 'maph' }, c), opt = d.options[0].id, mode = d.modes[0].id;
    el('div', { class: 'card-h' }, head, d.title);
    var row = el('div', { class: 'row' }, head); row.style.margin = '0';
    var sel = el('select', { class: 'select', 'aria-label': d.pickLabel }, ctl(row, d.pickLabel));
    d.options.forEach(function (o) { el('option', { value: o.id }, sel, o.label); });
    sel.addEventListener('change', function () { opt = sel.value; draw(); });
    seg(el('div', { class: 'seg' }, ctl(row, 'Show')), d.modes, mode, function (v) { mode = v; draw(); });
    var lede = el('p', { class: 'lede' }, c); lede.style.margin = '12px 0 14px';
    var g = el('div', { class: 'mapg' }, c), left = el('div', null, g), right = el('div', null, g);
    var svg = sv('svg', { viewBox: '0 0 975 610', role: 'img' }, el('div', { class: 'map' }, left)), paths = {}, cur = {};
    window.US_STATES.forEach(function (s) {
      paths[s.name] = sv('path', { d: s.d }, svg);
      hov(paths[s.name], function () { return { t: s.name, r: [{ v: pc(cur.states[s.name] || 0), l: cur.of }] }; }, true);
    });
    var rp = el('div', { class: 'ramp' }, left); el('span', null, rp, 'Smaller share');
    Q.forEach(function (q) { el('i', null, rp).style.cssText = 'width:22px;height:10px;border-radius:3px;background:var(' + q + ')'; });
    el('span', null, rp, 'Larger share');
    var tv = el('div', null, left), below = el('div', null, c);
    function draw() {
      var o = d.options.filter(function (x) { return x.id === opt; })[0], M = d.modes.filter(function (x) { return x.id === mode; })[0];
      cur = { states: d.data[opt][mode].states, of: M.of };
      var names = Object.keys(cur.states).sort(function (a, b) { return cur.states[b] - cur.states[a]; });
      var vals = names.map(function (n) { return cur.states[n]; }).sort(function (a, b) { return a - b; }), cuts = [0.2, 0.4, 0.6, 0.8].map(function (q) { return vals[Math.floor(q * vals.length)]; });
      window.US_STATES.forEach(function (s) { var v = cur.states[s.name] || 0, b = 0; cuts.forEach(function (x) { if (v >= x) b++; }); paths[s.name].setAttribute('fill', tok(Q[b])); });
      svg.setAttribute('aria-label', 'Map of the United States shaded by ' + M.of + ', ' + o.label.toLowerCase());
      lede.replaceChildren(); rich(lede, [{ b: o.label }, ' · ' + M.lede + ' ', { b: names[0] }, ' leads with ', { b: pc(cur.states[names[0]]) }, ', then ' + names[1] + ' and ' + names[2] + '.']);
      right.replaceChildren();
      el('div', { class: 'card-h' }, right, 'Top states');
      barList(right, names.slice(0, 6).map(function (n) { return { name: n, v: cur.states[n] }; }));
      el('div', { class: 'card-h' }, right, 'Top cities');
      barList(right, d.data[opt][mode].cities.map(function (x) { return { name: x[0], v: x[1] }; }));
      tv.replaceChildren(); tableView(tv, ['State', M.head], names.map(function (n) { return [n, pc(cur.states[n])]; }));
      below.replaceChildren();
      el('div', { class: 'sub-h' }, below, d.tableTitle).style.marginTop = '22px';
      var base = d.data[d.options[0].id][mode].states;
      table(below, {
        cols: [{ h: d.pickLabel, a: 'l' }, { h: M.count }, { h: 'Largest state', a: 'l' }, { h: 'Share there' }, { h: '', a: 'l' }, { h: 'Stands out in', a: 'l' }, { h: 'Against ' + d.options[0].label.toLowerCase() }],
        rows: d.options.map(function (x, i) {
          var st = d.data[x.id][mode].states, ns = Object.keys(st).sort(function (a, b) { return st[b] - st[a]; });
          var out = Object.keys(st).filter(function (n) { return base[n] >= 1; }).sort(function (a, b) { return st[b] / base[b] - st[a] / base[a]; })[0];
          return [{ t: x.label }, f0(d.data[x.id][mode].n), ns[0], { v: pc(st[ns[0]]), lead: x.id === opt }, { bar: st[ns[0]] / 20, w: 120 }, i ? out : '', i ? (st[out] / base[out]).toFixed(1) + '×' : ''];
        })
      });
    }
    draw();
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };

  /* ---------- 30 world map ---------- */
  /* d: {title, pickLabel, tableTitle, options: [{id, label}], modes: [{id, label, of, head, count, lede}], views: [{id, label, lead, aria}], data: {[option id]: {[mode id]: {n, places: {country: share}}}}, foot}.
     A map of the world shaded by country, with a closer view of Europe; the page also needs world-countries.js. views: ids "world" and "europe", one or both; with one there is no switch.
     lead: words put before the leader in the sentence, such as "In Europe, ". A country with no share is drawn pale. One option or one mode: that control is left out */
  K.worldMap = function (host, d) {
    var c = card(host), head = el('div', { class: 'maph' }, c), opt = d.options[0].id, mode = d.modes[0].id;
    var views = d.views || [{ id: 'world', label: 'World', aria: 'the world' }], view = views[0].id;
    el('div', { class: 'card-h' }, head, d.title);
    var row = el('div', { class: 'row' }, head); row.style.margin = '0';
    if (d.options.length > 1) {
      var sel = el('select', { class: 'select', 'aria-label': d.pickLabel }, ctl(row, d.pickLabel));
      d.options.forEach(function (o) { el('option', { value: o.id }, sel, o.label); });
      sel.addEventListener('change', function () { opt = sel.value; draw(); });
    }
    if (d.modes.length > 1) seg(el('div', { class: 'seg' }, ctl(row, 'Show')), d.modes, mode, function (v) { mode = v; draw(); });
    if (views.length > 1) seg(el('div', { class: 'seg' }, ctl(row, 'View')), views, view, function (v) { view = v; build(); draw(); });
    var lede = el('p', { class: 'lede' }, c); lede.style.margin = '12px 0 14px';
    var g = el('div', { class: 'mapg' }, c), left = el('div', null, g), right = el('div', null, g);
    var holder = el('div', { class: 'map' }, left), svg, paths = {}, inView = [], cur = {};
    var rp = el('div', { class: 'ramp' }, left); el('span', null, rp, 'Smaller share');
    Q.forEach(function (q) { el('i', null, rp).style.cssText = 'width:22px;height:10px;border-radius:3px;background:var(' + q + ')'; });
    el('span', null, rp, 'Larger share');
    var tv = el('div', null, left), below = el('div', null, c);
    function build() {
      var V = window.WORLD_MAP[view];
      holder.replaceChildren(); paths = {}; inView = [];
      svg = sv('svg', { viewBox: '0 0 ' + V.box[0] + ' ' + V.box[1], role: 'img' }, holder);
      V.shapes.forEach(function (s) {
        var p = sv('path', { d: s.d }, svg);
        if (s.ctx) { p.setAttribute('class', 'ctx'); return; }
        paths[s.name] = p; inView.push(s.name);
        hov(p, function () { return { t: s.name, r: [{ v: pc(cur.places[s.name] || 0), l: cur.of }] }; }, true);
      });
    }
    function ranked(places) {
      var all = view === 'world';
      return Object.keys(places).filter(function (n) { return places[n] > 0 && (all || paths[n]); }).sort(function (a, b) { return places[b] - places[a]; });
    }
    function draw() {
      var o = d.options.filter(function (x) { return x.id === opt; })[0], M = d.modes.filter(function (x) { return x.id === mode; })[0], V = views.filter(function (x) { return x.id === view; })[0];
      cur = { places: d.data[opt][mode].places, of: M.of };
      var names = ranked(cur.places), vals = names.map(function (n) { return cur.places[n]; }).sort(function (a, b) { return a - b; });
      var cuts = [0.2, 0.4, 0.6, 0.8].map(function (q) { return vals[Math.floor(q * vals.length)]; });
      inView.forEach(function (n) { var v = cur.places[n] || 0, b = 0; cuts.forEach(function (x) { if (v >= x) b++; }); paths[n].setAttribute('fill', v > 0 ? tok(Q[b]) : tok('--line-soft')); });
      svg.setAttribute('aria-label', 'Map of ' + (V.aria || V.label) + ' shaded by ' + M.of + ', ' + o.label.toLowerCase());
      lede.replaceChildren(); rich(lede, [{ b: o.label }, ' · ' + M.lede + ' ' + (V.lead || ''), { b: names[0] }, ' leads with ', { b: pc(cur.places[names[0]]) }, ', then ' + names[1] + ' and ' + names[2] + '.']);
      right.replaceChildren();
      el('div', { class: 'card-h' }, right, 'Top countries' + (view === 'world' ? '' : ' in ' + V.label));
      barList(right, names.slice(0, 10).map(function (n) { return { name: n, v: cur.places[n] }; }));
      tv.replaceChildren(); tableView(tv, ['Country', M.head], names.map(function (n) { return [n, pc(cur.places[n])]; }));
      below.replaceChildren();
      if (d.options.length < 2) return;
      el('div', { class: 'sub-h' }, below, d.tableTitle + (view === 'world' ? '' : ', in ' + V.label)).style.marginTop = '22px';
      var base = d.data[d.options[0].id][mode].places, tops = d.options.map(function (x) { var st = d.data[x.id][mode].places; return st[ranked(st)[0]]; }), top = Math.max.apply(null, tops);
      table(below, {
        cols: [{ h: d.pickLabel, a: 'l' }, { h: M.count }, { h: 'Largest country', a: 'l' }, { h: 'Share there' }, { h: '', a: 'l' }, { h: 'Stands out in', a: 'l' }, { h: 'Against ' + d.options[0].label.toLowerCase() }],
        rows: d.options.map(function (x, i) {
          var st = d.data[x.id][mode].places, ns = ranked(st);
          var out = ns.filter(function (n) { return base[n] >= 1; }).sort(function (a, b) { return st[b] / base[b] - st[a] / base[a]; })[0];
          return [{ t: x.label }, f0(d.data[x.id][mode].n), ns[0], { v: pc(st[ns[0]]), lead: x.id === opt }, { bar: st[ns[0]] / top, w: 120 }, i ? out : '', i ? (st[out] / base[out]).toFixed(1) + '×' : ''];
        })
      });
    }
    build(); draw();
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };

  /* ---------- 18 local area ---------- */
  /* d: {title, lede, rings: [miles], centre: {name, x, y, creators, posts}, cities: [{name, x, y, creators, posts, left}], foot}. A bubble map around one place.
     x and y: miles east and north of the centre. left: true puts the name left of the bubble. lede: text with bold parts, as in kind 24 */
  K.localArea = function (host, d) {
    var c = card(host, d.title);
    rich(el('p', { class: 'lede' }, c), d.lede);
    var g = el('div', { class: 'mapg' }, c), plot = el('div', { class: 'plot' }, el('div', null, g)), right = el('div', null, g);
    var all = [d.centre].concat(d.cities), mx = Math.max.apply(null, all.map(function (x) { return x.creators; }));
    table(right, {
      cols: [{ h: 'Place', a: 'l' }, { h: 'Miles' }, { h: 'Creators' }, { h: 'Posts' }],
      rows: all.map(function (x, i) { return [{ t: x.name }, i ? String(Math.round(Math.sqrt(x.x * x.x + x.y * x.y))) : '0', f0(x.creators), f0(x.posts)]; })
    });
    if (d.foot) el('p', { class: 'fine' }, right, d.foot);
    responsive(function () {
      plot.replaceChildren();
      var W = plot.clientWidth, H = Math.max(300, Math.min(W * 0.86, 470)), R = d.rings[d.rings.length - 1] * 1.14, cx = W / 2, cy = H / 2, k = Math.min(W, H) / 2 / R, big = Math.min(46, Math.min(W, H) * 0.1);
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': 'Places around ' + d.centre.name + ' as circles sized by creators, with rings at ' + d.rings.join(' and ') + ' miles' }, plot);
      d.rings.forEach(function (r) {
        sv('circle', { cx: cx, cy: cy, r: r * k, fill: 'none', stroke: tok('--mute'), 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, svg);
        sv('text', { x: cx, y: cy - r * k - 6, class: 'ax', 'text-anchor': 'middle' }, svg, r + ' miles');
      });
      all.slice().sort(function (a, b) { return b.creators - a.creators; }).forEach(function (x) {
        var isC = x === d.centre, px = cx + (isC ? 0 : x.x) * k, py = cy - (isC ? 0 : x.y) * k, r = Math.max(5, Math.sqrt(x.creators / mx) * big);
        var b = sv('circle', { cx: px, cy: py, r: r, fill: tok(isC ? '--navy' : '--blue'), 'fill-opacity': isC ? 1 : 0.86, stroke: '#fff', 'stroke-width': 2 }, svg);
        hov(b, function () { return { t: x.name, r: [{ v: f0(x.creators), l: 'creators' }, { v: f0(x.posts), l: 'posts' }] }; });
        if (isC) { sv('text', { x: px, y: py - r - 8, class: 'lbl', 'text-anchor': 'middle' }, svg, x.name); return; }
        var rightSide = x.x >= 0 && !x.left, lw = x.name.length * 7.4, tx = px + (rightSide ? r + 6 : -r - 6);
        if (rightSide ? tx + lw > W - 2 : tx - lw < 2) sv('text', { x: Math.max(lw / 2 + 2, Math.min(px, W - lw / 2 - 2)), y: py - r - 7, class: 'lbl', 'text-anchor': 'middle' }, svg, x.name);
        else sv('text', { x: tx, y: py + 4, class: 'lbl', 'text-anchor': rightSide ? 'start' : 'end' }, svg, x.name);
      });
    });
  };

  /* ---------- 19 event comparison ---------- */
  /* d: {unit, verdict: {k, h, p}, events: [{name, dates, start, from, to, lift, normal, week, daily: [n], stats: [{k, v, share, s}], sentiment: {pos, neu, neg}}]}.
     A verdict card, then one card per event. daily: one value per day from start; from and to mark the event days (all YYYY-MM-DD).
     lift: percent over a normal week. normal and week: the two weekly counts. unit: what is counted ("posts") */
  function eventCard(host, e, unit) {
    var c = card(host), h = el('div', { class: 'evh' }, c);
    el('h3', null, h, e.name); el('span', { class: 'pill' }, h, e.dates);
    var top = el('div', { class: 'evtop' }, c), big = el('div', { class: 'evbig' }, top);
    el('b', null, big, (e.lift >= 0 ? '+' : '') + e.lift + '%'); el('span', null, big, unit + ' against a normal week');
    el('small', null, big, f0(e.week) + ' ' + unit + ' in the event week, ' + f0(e.normal) + ' in a normal week').style.marginTop = '8px';
    var right = el('div', null, top), cap = el('div', { class: 'evcap' }, right);
    el('span', null, cap, unit.charAt(0).toUpperCase() + unit.slice(1) + ' per day'); el('span', null, cap, 'Event days in blue');
    var plot = el('div', { class: 'plot' }, right), st = el('div', { class: 'evstats' }, c);
    e.stats.forEach(function (s) {
      var x = el('div', { class: 'evs' }, st); el('div', { class: 'k' }, x, s.k); el('div', { class: 'v' }, x, s.v);
      el('i', null, el('div', { class: 'track' }, x)).style.width = s.share + '%'; el('div', { class: 's' }, x, s.s);
    });
    var sn = el('div', null, c); sn.style.marginTop = '18px'; subH(sn, 'How the event posts read', f0(e.week) + ' ' + unit); K.sentBar(sn, e.sentiment);
    var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], p0 = e.start.split('-'), t0 = Date.UTC(+p0[0], +p0[1] - 1, +p0[2]);
    var days = e.daily.map(function (v, i) { var dt = new Date(t0 + i * 864e5), iso = dt.toISOString().slice(0, 10); return { v: v, lab: dt.getUTCDate() + ' ' + MN[dt.getUTCMonth()], on: iso >= e.from && iso <= e.to }; });
    var normalDay = e.normal / 7, first = -1, last = -1;
    days.forEach(function (x, i) { if (x.on) { if (first < 0) first = i; last = i; } });
    responsive(function () {
      plot.replaceChildren();
      var W = plot.clientWidth, H = 170, m = { t: 14, r: W < 520 ? 78 : 104, b: 22, l: 4 }, n = days.length, x0 = m.l, x1 = W - m.r, bw = (x1 - x0) / n, cw = Math.min(24, bw * 0.7);
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': unit + ' per day around ' + e.name + ', event days highlighted against a normal day' }, plot);
      var top2 = Math.max.apply(null, e.daily) * 1.08, y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / top2); };
      sv('line', { x1: x0, x2: x1, y1: y(0), y2: y(0), stroke: tok('--line'), 'stroke-width': 1 }, svg);
      days.forEach(function (x, i) {
        var cxx = x0 + bw * i + bw / 2;
        hov(sv('path', { d: colPath(cxx - cw / 2, y(x.v), cw, y(0) - y(x.v), 4), fill: tok(x.on ? '--blue' : '--q1') }, svg), function () { return { t: x.lab + (x.on ? ' · event day' : ''), r: [{ v: f0(x.v), l: unit }] }; }, true);
        if (i === 0 || i === first || i === last || i === n - 1) sv('text', { x: cxx, y: H - 6, class: x.on ? 'lbl' : 'ax', 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle' }, svg, x.lab);
      });
      sv('line', { x1: x0, x2: x1, y1: y(normalDay), y2: y(normalDay), class: 'ref' }, svg);
      sv('text', { x: x1 + 8, y: y(normalDay) - 2, class: 'lbl2' }, svg, 'Normal day');
      sv('text', { x: x1 + 8, y: y(normalDay) + 13, class: 'lbl' }, svg, f0(normalDay));
    });
    tableView(right, ['Day', unit.charAt(0).toUpperCase() + unit.slice(1), 'Event day'], days.map(function (x) { return [x.lab, f0(x.v), x.on ? 'Yes' : '']; }));
  }
  K.events = function (host, d) {
    var v = card(host), g = el('div', { class: 'verdict' }, v), a = el('div', null, g), b = el('div', null, g);
    el('div', { class: 'k' }, a, d.verdict.k); el('h3', null, a, d.verdict.h); rich(el('p', null, a), d.verdict.p);
    subH(b, d.unit.charAt(0).toUpperCase() + d.unit.slice(1) + ' against a normal week');
    barList(b, d.events.map(function (e) { return { name: e.name, v: e.lift, show: '+' + e.lift + '%' }; }), { stack: true, max: Math.max.apply(null, d.events.map(function (e) { return e.lift; })) * 1.25 });
    d.events.forEach(function (e) { eventCard(host, e, d.unit); });
  };

  /* ---------- 20 a creator group in focus ---------- */
  /* d: {tiles: [{k, v, s}], size: {title, n, items: [{name, sub, v}]}, brands: {title, n, items: [{name, v, sub}]}, reach: {title, n, hd, rows: [{name, v}], lines: [{k, v, s}]}}.
     Three tiles, then a different visual per stat: columns (size), bars (brands or topics), person icons out of ten (reach) */
  K.groupFocus = function (host, d) {
    K.totals(host, { cols: 3, items: d.tiles });
    var g = el('div', { class: 'cols3 blk' }, host);
    columns(card(g, d.size.title, d.size.n), d.size.items, 150);
    barList(card(g, d.brands.title, d.brands.n), d.brands.items, { stack: true });
    var r = el('div', { class: 'reach' }, card(g, d.reach.title, d.reach.n));
    el('div', { class: 'hd' }, r, d.reach.hd);
    d.reach.rows.forEach(function (x) {
      var pr = el('div', { class: 'pr' }, r); el('span', null, pr, x.name);
      var pp = el('div', { class: 'ppl', role: 'img', 'aria-label': Math.round(x.v / 10) + ' of 10 people' }, pr);
      for (var i = 0; i < 10; i++) pp.appendChild(person(tok(i < Math.round(x.v / 10) ? '--blue' : '--line')));
      el('b', null, pr, pc(x.v));
    });
    d.reach.lines.forEach(function (x) { var ln = el('div', { class: 'ln' }, r); el('span', null, ln, x.k); var w = el('div', null, ln); el('b', null, w, x.v); if (x.s) el('small', null, w, x.s); });
  };

  /* ---------- 21 target group fit ---------- */
  /* d: {title, h3, aName, bName, a: {n, cap}, b: {n, cap}, rows: [[trait, a, b]]}. a: the audience, b: what it is compared with (an average account).
     n: how many of 100 person icons are filled, cap: the line under them. rows: one bar per trait in percent, with b marked on it */
  K.targetFit = function (host, d) {
    var c = card(host, d.title);
    el('h3', null, c, d.h3);
    var f = el('div', { class: 'fit' }, c), people = el('div', { class: 'people' }, f), right = el('div', null, f), ms = el('div', { class: 'meters' }, right);
    [[d.a, '--blue'], [d.b, '--ink-3']].forEach(function (p) {
      var fg = el('figure', null, people), gr = el('div', { class: 'pg', role: 'img', 'aria-label': p[0].n + ' of 100 people' }, fg);
      for (var i = 0; i < 100; i++) gr.appendChild(person(tok(i < p[0].n ? p[1] : '--line')));
      var cp = el('figcaption', null, fg); el('b', null, cp, p[0].n + ' of 100'); cp.appendChild(document.createTextNode(p[0].cap));
    });
    d.rows.forEach(function (r) {
      var m = el('div', { class: 'meter' }, ms); el('div', { class: 'nm' }, m, r[0]);
      var vl = el('div', { class: 'vl' }, m); el('b', null, vl, r[1] + '%'); vl.appendChild(document.createTextNode(' · ' + (r[1] / r[2]).toFixed(1) + '× the average'));
      var tr = el('div', { class: 'track' }, m); el('i', null, tr).style.width = r[1] + '%'; el('u', null, tr).style.left = 'calc(' + r[2] + '% - 1px)';
      hov(tr, function () { return { t: r[0], r: [{ c: '--blue', v: r[1] + '%', l: d.aName }, { c: '--ink-3', v: r[2] + '%', l: d.bName }] }; });
    });
    el('p', { class: 'fine' }, right, 'Bar: ' + d.aName.toLowerCase() + '. Dark line: ' + d.bName.toLowerCase() + '.');
  };

  /* ---------- 22 outlier posts ---------- */
  /* d: {title, threshold, posts: [{x, h, p}], foot}. Each post a dot at x times its creator's normal. Posts at or over threshold are named. h: the handle, p: the platform */
  K.outlierStrip = function (host, d) {
    var c = card(host, d.title), TH = d.threshold, r = rng(7), named = [0.18, 0.5, 0.82], rest = [0.34, 0.66];
    var outs = d.posts.filter(function (p) { return p.x >= TH; }).sort(function (a, b) { return b.x - a.x; });
    var pts = d.posts.map(function (p) { var o = outs.indexOf(p); return { p: p, y: o < 0 ? 0.12 + r() * 0.76 : o < 3 ? named[o] : rest[o % 2], named: o > -1 && o < 3, top: o === 0 }; });
    el('h3', null, c, outs.length + ' of ' + d.posts.length + ' top posts are outliers: at least ' + TH + " times their creator's normal views");
    var plot = el('div', { class: 'plot' }, c);
    tableView(c, ['Creator', 'Platform', "Times the creator's normal views"], outs.map(function (p) { return ['@' + p.h, p.p, p.x + '×']; }));
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
    responsive(function () {
      plot.replaceChildren();
      var W = plot.clientWidth, H = 210, m = { t: 34, r: 24, b: 44, l: 16 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': "Each top post as a dot, placed by how many times above its creator's normal views it is" }, plot);
      var x0 = m.l, x1 = W - m.r, lo = Math.log(0.25), hi = Math.log(64), x = function (v) { return x0 + (x1 - x0) * (Math.log(v) - lo) / (hi - lo); }, y = function (t) { return m.t + (H - m.t - m.b) * t; };
      sv('rect', { x: x(TH), y: m.t, width: x1 - x(TH), height: H - m.t - m.b, fill: tok('--wash'), rx: 6 }, svg);
      [0.5, 1, 2, 5, 10, 20, 50].forEach(function (t) { sv('line', { x1: x(t), x2: x(t), y1: m.t, y2: H - m.b, class: 'grid' }, svg); sv('text', { x: x(t), y: H - m.b + 16, class: 'ax', 'text-anchor': 'middle' }, svg, t + '×'); });
      sv('text', { x: (x0 + x1) / 2, y: H - 6, class: 'ax', 'text-anchor': 'middle' }, svg, "Views, as a multiple of the creator's normal post");
      sv('line', { x1: x(TH), x2: x(TH), y1: m.t - 6, y2: H - m.b, class: 'ref' }, svg);
      sv('text', { x: x(TH) + 6, y: m.t - 12, class: 'lbl2' }, svg, 'Outlier line: ' + TH + '×');
      sv('line', { x1: x(1), x2: x(1), y1: m.t, y2: H - m.b, stroke: tok('--mute'), 'stroke-width': 1 }, svg);
      sv('text', { x: x(1), y: m.t - 12, class: 'lbl2', 'text-anchor': 'middle' }, svg, 'Normal');
      var dots = pts.map(function (q) {
        var out = q.p.x >= TH, px = x(Math.max(0.3, q.p.x)), py = y(q.y);
        return { q: q, px: px, py: py, c: sv('circle', { cx: px, cy: py, r: out ? 6 : 4, fill: tok(out ? '--blue' : '--mute'), stroke: '#fff', 'stroke-width': 2 }, svg) };
      });
      dots.forEach(function (dt) {
        if (!dt.q.named || W < 560) return;
        var leftSide = dt.px + 190 > x1;
        sv('text', { x: dt.px + (leftSide ? -11 : 11), y: dt.py + 4, class: 'lbl', 'text-anchor': leftSide ? 'end' : 'start' }, svg, dt.q.p.x + '× · @' + dt.q.p.h);
      });
      var hit = sv('rect', { x: 0, y: 0, width: W, height: H, class: 'hit' }, svg), cur = null;
      function at(e) {
        var b = svg.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top, best = null, bd = 28 * 28;
        dots.forEach(function (dt) { var qq = (dt.px - mx) * (dt.px - mx) + (dt.py - my) * (dt.py - my); if (qq < bd) { bd = qq; best = dt; } });
        if (cur && cur !== best) cur.c.setAttribute('stroke', '#fff');
        cur = best;
        if (!best) { hideTip(); return; }
        best.c.setAttribute('stroke', tok('--navy'));
        showTip(e.clientX, e.clientY, { t: '@' + best.q.p.h, r: [{ v: best.q.p.x + '×', l: "the creator's normal views" }, { v: best.q.p.p, l: '' }] });
      }
      hit.addEventListener('pointermove', at);
      hit.addEventListener('pointerleave', function () { if (cur) cur.c.setAttribute('stroke', '#fff'); cur = null; hideTip(); });
    });
  };

  /* ---------- 22 cross-platform creators ---------- */
  /* d: {title, h3, platforms: [names], count, rows: [{h, brand, v: [n]}], foot}. One row per creator, one dot per platform, larger for more. count: what v counts ("Brand posts") */
  K.crossPlatform = function (host, d) {
    var c = card(host, d.title);
    if (d.h3) el('h3', null, c, d.h3);
    table(c, {
      cols: [{ h: 'Creator', a: 'l' }, { h: 'Brand', a: 'l' }].concat(d.platforms.map(function (p) { return { h: p, a: 'c' }; })).concat([{ h: d.count }]),
      rows: d.rows.map(function (r) {
        return [{ t: '@' + r.h }, { pill: r.brand }].concat(r.v.map(function (v, i) { return { dot: v ? 1 : 0, tip: v ? v + ' posts on ' + d.platforms[i] : 'None on ' + d.platforms[i] }; })).concat([String(r.v.reduce(function (a, b) { return a + b; }, 0))]);
      })
    });
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };

  /* ---------- 23 top posts ---------- */
  /* d: {platforms, all: false to leave out the "All" chip, filter: {label, key, options}, orders: [{id, label, unit}] (an order no post has a figure for is left out), big, unit, rank: true, whyLabel, show, posts}
     a post: {h, plat, cap, [big]: n, and any of: x (times the creator's normal), badge, tier, pills: [text], rows: [[label, value]], why, url}. url: the post's address; without it "Open the post" is plain text, and with url: false the line is left out
     the big number is post[big] with its unit ("views" unless said). rank: the badge is the post's place in the chosen order */
  K.postCards = function (host, d) {
    var orders = d.orders || [{ id: 'views', label: 'Most views' }, { id: 'x', label: 'Furthest above normal' }], big = d.big || 'views', unit = d.unit || 'views';
    // an order that no post has a figure for is left out, so the switch never shows a choice that changes nothing
    var held = orders.filter(function (o) { return d.posts.some(function (p) { return p[o.id] != null; }); });
    if (held.length) orders = held;
    var c = card(host, d.title), row = el('div', { class: 'row' }, c), plat = d.all === false ? d.platforms[0] : 'All', sort = orders[0].id, filt = 'All', open = false;
    if (d.filter) {
      var sel = el('select', { class: 'select', 'aria-label': d.filter.label }, ctl(row, d.filter.label));
      el('option', { value: 'All' }, sel, 'All ' + d.filter.options.length + ' ' + d.filter.label.toLowerCase() + 's');
      d.filter.options.forEach(function (o) { el('option', { value: o }, sel, o); });
      sel.addEventListener('change', function () { filt = sel.value; open = false; draw(); });
    }
    if (d.platforms && d.platforms.length > 1) pick(row, 'Platform', (d.all === false ? [] : ['All']).concat(d.platforms), plat, function (v) { plat = v; open = false; draw(); }, PC);
    if (orders.length > 1) seg(el('div', { class: 'seg' }, ctl(row, 'Order')), orders, sort, function (v) { sort = v; draw(); });
    if (!row.children.length) row.remove();
    var out = el('div', { class: 'cards' }, c), more = el('div', null, c);
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
    function draw() {
      out.replaceChildren(); more.replaceChildren();
      var list = d.posts.filter(function (p) { return (plat === 'All' || p.plat === plat) && (filt === 'All' || p[d.filter.key] === filt); }).sort(function (a, b) { return b[sort] - a[sort]; });
      if (!list.length) { el('div', { class: 'empty' }, out, 'No post for this choice. Pick another one.'); return; }
      var shown = open || !d.show ? list : list.slice(0, d.show), by = orders.filter(function (o) { return o.id === sort; })[0];
      shown.forEach(function (p, i) {
        var a = el('article', { class: 'pc' }, out), th = el('div', { class: 'th' }, a);
        el('small', { class: unit.length > 8 ? 'long' : '' }, el('div', { class: 'v' }, th, fk(p[big])), unit);
        platPill(th, p.plat).style.background = '#fff';
        var bd = el('div', { class: 'bd' }, a);
        var badge = d.rank ? '#' + (i + 1) + (plat === 'All' ? '' : ' on ' + plat) + ' by ' + (by.unit || by.label.toLowerCase()) : p.x != null ? p.x + "× this creator's normal" : p.badge;
        if (badge) el('span', { class: 'x' }, bd, badge);
        el('div', { class: 'h' }, bd, '@' + p.h);
        el('p', { class: 'cap' }, bd, p.cap);
        if (p.tier || p.pills) {
          var pl = el('div', { class: 'pills' }, bd);
          if (p.tier) { var t = el('span', { class: 'pill' }, pl); el('i', { class: 'sw' }, t).style.background = cv(TC[p.tier]); t.appendChild(document.createTextNode(p.tier)); }
          (p.pills || []).forEach(function (x) { el('span', { class: 'pill' }, pl, x); });
        }
        if (p.rows) { var kv = el('div', { class: 'kv' }, bd); p.rows.forEach(function (r) { var x = el('div', null, kv); el('span', null, x, r[0]); el('b', null, x, r[1]); }); }
        var ft = el('div', { class: 'ft' }, bd);
        if (p.why) el('div', { class: 'why' }, ft, (d.whyLabel || 'On the page because of: ') + p.why);
        if (p.url) el('a', { class: 'go', href: p.url, target: '_blank', rel: 'noopener' }, ft, 'Open the post ↗'); else if (p.url !== false) el('div', { class: 'go' }, ft, 'Open the post ↗');
      });
      if (list.length > shown.length) el('button', { type: 'button', class: 'more' }, more, 'Show ' + (list.length - shown.length) + ' more').addEventListener('click', function () { open = true; draw(); });
    }
    draw();
  };

  /* ---------- 24 written analysis ---------- */
  /* d: {title, lede, items: [text]}. A text is a list of strings and {b: 'bold words'} parts */
  K.bullets = function (host, d) {
    var c = card(host, d.title);
    if (d.lede) rich(el('p', { class: 'lede' }, c), d.lede);
    var ul = el('ul', { class: 'bul' }, c);
    d.items.forEach(function (it) { rich(el('li', null, ul), it); });
  };

  /* ---------- 25 method and files ---------- */
  /* d: {title, rows: [[term, what it means]], files: {title, lede, cols: [three headings], rows: [[column, what it holds, example]]}}. files is optional */
  K.method = function (host, d) {
    var c = card(host, d.title), dl = el('dl', { class: 'method' }, c);
    d.rows.forEach(function (r) { el('dt', null, dl, r[0]); rich(el('dd', null, dl), r[1]); });
    if (!d.files) return;
    var c2 = card(host, d.files.title);
    if (d.files.lede) el('p', { class: 'lede' }, c2, d.files.lede);
    table(c2, { cols: d.files.cols.map(function (h) { return { h: h, a: 'l' }; }), rows: d.files.rows.map(function (r) { return r.map(function (x, i) { return { text: x, mono: i === 0, wrap: i === 1 }; }); }) });
  };

  /* ---------- 26 many names by month ---------- */
  /* one row per brand, kind or topic, one square per month, darker for more. For more names than the four lines of kind 8 can hold.
     d: {title, note, rowLabel, unit, months, full, dims, rows: [{name, v}], foot}
     dims are the controls above the grid, in order. {label, options: [{id, label}]} is a switch: one is picked.
     {label, options: ['Instagram', ...], all: true} are chips: "All" adds them up.
     a row's v is nested by each dim's options in that order and ends in one number per month. No dims: v is the list of months */
  K.monthGrid = function (host, d) {
    var dims = d.dims || [], cur = dims.map(function (m) { return m.all ? 'All' : m.options[0].id; }), n = d.months.length, unit = d.unit || 'posts';
    var c = card(host, d.title, d.note), row = el('div', { class: 'row' }, c);
    dims.forEach(function (m, mi) {
      if (m.all) pick(row, m.label, ['All'].concat(m.options), 'All', function (v) { cur[mi] = v; draw(); }, m.label === 'Platform' ? PC : null);
      else seg(el('div', { class: 'seg' }, ctl(row, m.label)), m.options, cur[mi], function (v) { cur[mi] = v; draw(); });
    });
    if (!dims.length) row.remove();
    var lg = el('div', { class: 'legend' }, c), l1 = el('span', null, lg, 'Fewer ' + unit);
    Q.forEach(function (q) { el('i', { class: 'sw' }, l1).style.cssText = 'width:14px;height:14px;background:var(' + q + ')'; });
    l1.appendChild(document.createTextNode('More ' + unit));
    var plot = el('div', { class: 'plot' }, c), tv = el('div', null, c);
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
    function val(node, mi, i) {
      if (mi === dims.length) return node[i];
      var m = dims[mi];
      if (m.all && cur[mi] === 'All') return m.options.reduce(function (a, o) { return a + val(node[o], mi + 1, i); }, 0);
      return val(node[cur[mi]], mi + 1, i);
    }
    function draw() {
      var rows = d.rows.map(function (b) {
        var v = d.months.map(function (_, i) { return val(b.v, 0, i); });
        return { name: b.name, v: v, t: v.reduce(function (a, x) { return a + x; }, 0) };
      }).sort(function (a, b) { return b.t - a.t; });
      var all = []; rows.forEach(function (r) { all = all.concat(r.v); }); all.sort(function (a, b) { return a - b; });
      /* five shades by rank. Equal counts share a shade; the lowest count is always the lightest and the highest the darkest */
      var mxv = all[all.length - 1], cuts = [0.2, 0.4, 0.6, 0.8].map(function (q) { return all[Math.floor(q * all.length)]; }).filter(function (x, i, a) { return a.indexOf(x) === i && x < mxv; });
      function bin(v) { var b = 0; cuts.forEach(function (x) { if (v > x) b++; }); return cuts.length ? Math.round(b * 4 / cuts.length) : 2; }
      tv.replaceChildren();
      tableView(tv, [d.rowLabel || 'Name'].concat(d.months).concat(['All ' + n + ' months']), rows.map(function (r) { return [r.name].concat(r.v.map(f0)).concat([f0(r.t)]); }));
      plot.replaceChildren();
      var W = plot.clientWidth, small = W < 520, longest = Math.max.apply(null, rows.map(function (r) { return r.name.length; }));
      var left = Math.min(small ? 96 : 190, 14 + longest * (small ? 6.4 : 7.4)), right = small ? 46 : 64, top = 22, gap = small ? 2 : 4, rh = small ? 26 : 34;
      var cw = (W - left - right) / n, H = top + rh * rows.length;
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': unit + ' per ' + (d.rowLabel || 'name').toLowerCase() + ' and month, darker squares mean more' }, plot);
      d.months.forEach(function (mm, i) { if (cw < 30 && i % 3) return; sv('text', { x: left + cw * i + (cw - gap) / 2, y: 12, class: 'ax', 'text-anchor': 'middle' }, svg, mm); });
      sv('text', { x: W, y: 12, class: 'ax', 'text-anchor': 'end' }, svg, 'Total');
      rows.forEach(function (r, ri) {
        var y = top + rh * ri, mid = y + (rh - gap) / 2 + 4, name = r.name, room = Math.floor((left - 10) / (small ? 6.4 : 7.4));
        sv('text', { x: 0, y: mid, class: 'lbl' }, svg, name.length > room ? name.slice(0, room - 1) + '…' : name);
        r.v.forEach(function (v, i) {
          var b = bin(v), x = left + cw * i;
          var rc = sv('rect', { x: x, y: y, width: cw - gap, height: rh - gap, rx: 4, fill: tok(Q[b]) }, svg);
          if (cw >= 44) sv('text', { x: x + (cw - gap) / 2, y: mid, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 500, fill: b >= 3 ? '#fff' : tok('--ink'), 'pointer-events': 'none' }, svg, v >= 1e5 ? fk(v) : f0(v));
          hov(rc, function () { return { t: r.name + ' · ' + d.full[i], r: [{ v: f0(v), l: unit }] }; }, true);
        });
        sv('text', { x: W, y: mid, class: 'lbl', 'text-anchor': 'end' }, svg, r.t >= 1e6 ? fk(r.t) : f0(r.t));
      });
    }
    responsive(draw);
  };

  /* ---------- 27 tier split by name ---------- */
  /* one bar per brand, split into the four tiers, with every share written out next to it so no number is ever hidden.
     d: {title, note, unit, groupLabel, groups: [{name, n, rows: [{name, n, all, v: [paid, campaign, likely, organic], s}]}], foot}
     s: the row's four shares as the workbook holds them, shown as they are. Without s the page works out whole percentages that add up to 100
     more than one group (the platforms) gets chips to switch between them. all: true marks the row for all names together */
  K.tierByName = function (host, d) {
    var tiers = d.tiers || Object.keys(TC).map(function (k) { return { name: k, color: TC[k] }; }), unit = d.unit || 'posts', cur = 0;
    var c = card(host, d.title, d.note);
    if (d.groups.length > 1) pick(el('div', { class: 'row' }, c), d.groupLabel || 'Platform', d.groups.map(function (g) { return g.name; }), d.groups[0].name, function (v) { d.groups.forEach(function (g, i) { if (g.name === v) cur = i; }); draw(); }, PC);
    var body = el('div', { class: 'tbb' }, c);
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
    function add(a, b) { return a + b; }
    /* whole percentages that add up to 100 */
    function shares(v) {
      var t = v.reduce(add, 0), raw = v.map(function (x) { return x / t * 100; }), fl = raw.map(Math.floor), left = 100 - fl.reduce(add, 0);
      raw.map(function (x, i) { return [x - fl[i], i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, left).forEach(function (x) { fl[x[1]]++; });
      return fl;
    }
    function draw() {
      body.replaceChildren();
      var g = d.groups[cur], hd = el('div', { class: 'r hd' }, body), dec = g.rows.some(function (r) { return r.s && r.s.some(function (x) { return x % 1; }); });
      el('span', null, hd, g.n || ''); el('span', null, hd);
      tiers.forEach(function (t) { var s = el('span', { class: 'th' }, hd); el('i', { class: 'sw' }, s).style.background = cv(t.color); s.appendChild(document.createTextNode(t.name)); });
      g.rows.forEach(function (r) {
        var sh = r.s ? given(r.s, dec) : shares(r.v), x = el('div', { class: 'r' + (r.all ? ' all' : '') }, body), nm = el('div', { class: 'n' }, x, r.name);
        el('small', null, nm, f0(r.n != null ? r.n : r.v.reduce(add, 0)) + ' ' + unit);
        var bar = el('div', { class: 'tbar', role: 'img' }, x);
        bar.setAttribute('aria-label', r.name + ': ' + tiers.map(function (t, i) { return t.name + ' ' + sh[i] + '%'; }).join(', '));
        tiers.forEach(function (t, i) {
          if (!r.v[i]) return;
          var b = el('i', null, bar); b.style.flex = r.v[i] + ' 1 0'; b.style.background = cv(t.color);
          hov(b, function () { return { t: r.name + ' · ' + t.name, r: [{ v: sh[i] + '%', l: f0(r.v[i]) + ' ' + unit }] }; }, true);
        });
        tiers.forEach(function (t, i) { var s = el('span', { class: 'num' + (i ? '' : ' lead') }, x); el('i', { class: 'sw' }, s).style.background = cv(t.color); s.appendChild(document.createTextNode(sh[i] + '%')); });
      });
    }
    draw();
  };

  /* ---------- 28 two groups over time ---------- */
  /* two groups month by month: one line each with the gap between them shaded, next to three plain facts about the gap.
     For months as rows; kind 13 is for rows that are sizes, platforms or other groups.
     d: {title, rows: [months], full, unit, switchLabel, shareText, groups: [{name, as, color}, {name, as, color}], measures: [{id, label, title, a: [], b: []}]}.
     as: the group's name as written inside a sentence ("client brands"); without it the name is used as it is.
     shareText: the words under the first fact; without it "of these [unit] are for [first group]".
     a and b are counts per month for the first and the second group. More than one measure: a switch (tiers, platforms).
     When both lines are far from zero the axis starts just under the lowest point */
  K.groupTrend = function (host, d) {
    var c = card(host, d.title), h3 = el('h3', null, c), row = el('div', { class: 'row' }, c), cur = d.measures[0].id, A = d.groups[0], B = d.groups[1], unit = d.unit || 'posts', an = A.as || A.name, bn = B.as || B.name;
    legend(row, d.groups, true).style.margin = '0';
    if (d.measures.length > 1) seg(el('div', { class: 'seg' }, ctl(row, d.switchLabel || 'Show')), d.measures, cur, function (v) { cur = v; draw(); });
    var g = el('div', { class: 'gt' }, c), plot = el('div', { class: 'plot' }, g), bx = el('div', { class: 'boxes' }, g), tv = el('div', null, c), n = d.rows.length;
    function add(x, y) { return x + y; }
    function full(i) { return d.full ? d.full[i] : d.rows[i]; }
    function draw() {
      var M = d.measures.filter(function (x) { return x.id === cur; })[0], a = M.a, b = M.b;
      h3.textContent = M.title || ''; h3.style.display = M.title ? '' : 'none';
      var ta = a.reduce(add, 0), tb = b.reduce(add, 0), share = Math.round(ta / (ta + tb) * 100), ahead = a.filter(function (v, i) { return v > b[i]; }).length;
      var gaps = a.map(function (v, i) { return Math.abs(v - b[i]); }), lo = gaps.indexOf(Math.min.apply(null, gaps)), hi = gaps.indexOf(Math.max.apply(null, gaps));
      bx.replaceChildren();
      var b1 = el('div', { class: 'box' }, bx); el('b', null, b1, share + '%'); el('span', null, b1, d.shareText || 'of these ' + unit + ' are for ' + an);
      var sb = el('div', { class: 'tbar', role: 'img', 'aria-label': A.name + ' ' + share + '%, ' + B.name + ' ' + (100 - share) + '%' }, b1); sb.style.cssText = 'height:10px;margin-top:9px';
      [[ta, A], [tb, B]].forEach(function (x) { var s = el('i', null, sb); s.style.flex = x[0] + ' 1 0'; s.style.background = cv(x[1].color); });
      var b2 = el('div', { class: 'box' }, bx); el('b', null, b2, ahead + ' of ' + n); el('span', null, b2, 'months with ' + an + ' ahead');
      var ms = el('div', { class: 'gt-months', role: 'img', 'aria-label': 'One square per month, in the colour of the group that was ahead' }, b2);
      a.forEach(function (v, i) { var s = el('i', null, ms); s.style.background = cv(v > b[i] ? A.color : v < b[i] ? B.color : '--mute'); hov(s, function () { return { t: full(i), r: [{ c: v >= b[i] ? A.color : B.color, v: (v >= b[i] ? A.name : B.name) + ' ahead', l: 'by ' + f0(gaps[i]) }] }; }, true); });
      var b3 = el('div', { class: 'box' }, bx); el('b', null, b3, full(lo)); el('span', null, b3, 'the closest month, ' + f0(gaps[lo]) + ' apart. The widest: ' + full(hi) + ', ' + f0(gaps[hi]) + ' apart');
      tv.replaceChildren();
      tableView(tv, ['Month', A.name, B.name, 'Gap'], d.rows.map(function (s, i) { var gp = a[i] - b[i]; return [full(i), f0(a[i]), f0(b[i]), (gp > 0 ? '+' : gp < 0 ? '−' : '') + f0(Math.abs(gp))]; }));
      plot.replaceChildren();
      var W = plot.clientWidth, small = W < 460, H = 300, m = { t: 14, r: small ? 14 : 132, b: 28, l: 44 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': unit + ' per month for ' + an + ' and ' + bn + ', the gap between them shaded' }, plot);
      var all = a.concat(b), mx = Math.max.apply(null, all), mn = Math.min.apply(null, all), tk = ticks(mx), step = tk[1] - tk[0], top = tk[tk.length - 1];
      var bot = 0;
      /* both lines far from zero: the axis starts just under the lowest point, on its own finer steps */
      if (mn > mx * 0.45) {
        var rng = mx - mn, p10 = Math.pow(10, Math.floor(Math.log(rng / 4) / Math.LN10)), fr = rng / 4 / p10;
        step = (fr <= 1 ? 1 : fr <= 2 ? 2 : fr <= 5 ? 5 : 10) * p10;
        bot = Math.max(0, Math.floor((mn - rng * 0.08) / step) * step); top = Math.ceil(mx / step) * step;
      }
      var x0 = m.l, x1 = W - m.r, x = function (i) { return x0 + (x1 - x0) * i / (n - 1); }, y = function (v) { return m.t + (H - m.t - m.b) * (1 - (v - bot) / (top - bot)); };
      for (var t = bot; t <= top + 1e-9; t += step) { sv('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), class: 'grid' }, svg); sv('text', { x: x0 - 8, y: y(t) + 4, class: 'ax', 'text-anchor': 'end' }, svg, fk(t)); }
      sv('path', { d: 'M' + a.map(function (v, i) { return x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join('L') + 'L' + b.map(function (v, i) { return x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).reverse().join('L') + 'Z', fill: '#DCE7F5', opacity: 0.7 }, svg);
      [[b, B], [a, A]].forEach(function (s) {
        sv('polyline', { points: s[0].map(function (v, i) { return x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' '), fill: 'none', stroke: tok(s[1].color), 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
        s[0].forEach(function (v, i) { sv('circle', { cx: x(i), cy: y(v), r: 3.5, fill: tok(s[1].color), stroke: '#fff', 'stroke-width': 1.5 }, svg); });
      });
      d.rows.forEach(function (s, i) { if (small && i % 3 && i !== n - 1) return; sv('text', { x: x(i), y: H - 8, class: 'ax', 'text-anchor': i === 0 ? 'start' : i === n - 1 && small ? 'end' : 'middle' }, svg, s); });
      if (!small) {
        var ya = y(a[n - 1]), yb = y(b[n - 1]);
        if (Math.abs(ya - yb) < 30) { var mid = (ya + yb) / 2, up = ya <= yb; ya = mid + (up ? -15 : 15); yb = mid + (up ? 15 : -15); }
        [[A, a, ya], [B, b, yb]].forEach(function (s) { sv('text', { x: x1 + 12, y: s[2] - 1, class: 'lbl' }, svg, f0(s[1][n - 1])); sv('text', { x: x1 + 12, y: s[2] + 13, class: 'lbl2' }, svg, s[0].name); });
      }
      d.rows.forEach(function (s, i) {
        var w = (x1 - x0) / (n - 1), gp = a[i] - b[i];
        hov(sv('rect', { x: x(i) - w / 2, y: m.t, width: w, height: H - m.t - m.b, class: 'hit' }, svg), function () {
          return { t: full(i), r: [{ c: A.color, v: f0(a[i]), l: A.name }, { c: B.color, v: f0(b[i]), l: B.name }, { v: (gp > 0 ? '+' : gp < 0 ? '−' : '') + f0(Math.abs(gp)), l: 'gap' }] };
        }, true);
      });
    }
    responsive(draw);
  };

  /* ---------- 29 where the audience lives, per platform ---------- */
  /* 100 squares per platform, coloured by country, the biggest share as a headline and the list next to the squares.
     Works for any shares of one whole: countries, age groups, languages. For measures about different things, kind 15 dotRows.
     d: {title, n, h3, groups: [{name, n, lead, of, items: [{name, v}]}], foot}. Two or three groups. The items are shares in percent,
     largest first; what is left to 100 is drawn as "Other". lead: the words after the big share. of: the words in the hover */
  K.whereSquares = function (host, d) {
    var c = card(host, d.title, d.n), RAMP = ['#12305C', '#1F56A8', '#3483E1', '#7DB3F0', '#BCD6F6'], REST = '#E6EBF1';
    if (d.h3) el('h3', null, c, d.h3);
    var g = el('div', { class: 'wsq' + (d.groups.length > 2 ? ' n3' : '') }, c);
    d.groups.forEach(function (gr) {
      var items = gr.items.slice(), sum = items.reduce(function (a, i) { return a + i.v; }, 0);
      if (sum < 99.5) items.push({ name: 'Other', v: Math.round((100 - sum) * 10) / 10, rest: true });
      var fl = items.map(function (i) { return Math.floor(i.v); }), left = 100 - fl.reduce(function (a, b) { return a + b; }, 0);
      items.map(function (it, i) { return [it.v - fl[i], i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, Math.max(0, left)).forEach(function (x) { fl[x[1]]++; });
      var col = function (i) { return items[i].rest ? REST : RAMP[Math.min(i, RAMP.length - 1)]; };
      var b = el('div', { class: 'wsq-g' }, g), h = subH(b, gr.name, gr.n);
      if (PC[gr.name]) { var dot = el('i', { class: 'sw dot' }); dot.style.cssText = 'background:' + cv(PC[gr.name]) + ';align-self:center'; h.insertBefore(dot, h.firstChild); }
      var in2 = el('div', { class: 'wsq-in' }, b), w = el('div', { class: 'waffle', role: 'img' }, in2);
      w.setAttribute('aria-label', '100 squares: ' + items.map(function (it) { return it.name + ' ' + pc(it.v); }).join(', '));
      items.forEach(function (it, i) { for (var k = 0; k < fl[i]; k++) { var s = el('i', null, w); s.style.background = col(i); hov(s, function () { return { t: it.name, r: [{ v: pc(it.v), l: gr.of || 'of followers' }] }; }, true); } });
      var r = el('div', { class: 'wsq-l' }, in2), bs = el('div', { class: 'bigshare' }, r); el('b', null, bs, pc(items[0].v)); el('span', null, bs, gr.lead || items[0].name);
      var kv = el('div', { class: 'kv' }, r);
      items.slice(1).forEach(function (it, i) { var x = el('div', null, kv), l = el('span', null, x); el('i', { class: 'sw' }, l).style.cssText = 'background:' + col(i + 1) + ';margin-right:8px'; l.appendChild(document.createTextNode(it.name)); el('b', null, x, pc(it.v)); });
    });
    if (d.foot) el('p', { class: 'fine' }, c, d.foot);
  };

  /* ---------- a switch around any kind ---------- */
  /* one block for several platforms: chips on top, the kind drawn below for the chosen one. For a kind that has no switch of its own,
     when the platforms are never added together. Not a kind: the block keeps the data-kind of the kind inside.
     d: {label, kit, options: [{name, data}]}. kit: the kind's function name ("creatorProfile"). data: that kind's own data for this choice.
     label: "Platform" unless said; the choice can be anything (countries, brands) */
  K.tabs = function (host, d) {
    var bar = el('div', { class: 'tabs' }, host), body = el('div', null, host), cur = 0, mine = [];
    pick(bar, d.label || 'Platform', d.options.map(function (o) { return o.name; }), d.options[0].name, function (v) { d.options.forEach(function (o, i) { if (o.name === v) cur = i; }); draw(); }, PC);
    function draw() { body.replaceChildren(); mine = K.u.capture(function () { K[d.kit](body, d.options[cur].data); }); }
    draw();
    responsive(function () { mine.forEach(function (f) { f(); }); });
  };
})(window.KIT);
