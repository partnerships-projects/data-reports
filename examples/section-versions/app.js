/* New section versions: made-up data, one render function per card. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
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
  function $(id) { return document.getElementById(id); }
  function tok(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function f0(n) { return Math.round(n).toLocaleString('en-US'); }
  function fk(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (n >= 1e4) return Math.round(n / 1e3) + 'K';
    return f0(n);
  }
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

  /* tooltip */
  var tip = el('div', { class: 'tip', role: 'status' }, document.body);
  function showTip(x, y, d) {
    tip.replaceChildren();
    if (d.t) el('div', { class: 'tip-t' }, tip, d.t);
    (d.r || []).forEach(function (r) {
      var row = el('div', { class: 'tip-r' }, tip);
      if (r.c) { var k = el('span', { class: 'tip-k' }, row); k.style.background = r.c; }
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
  function hideTip() { tip.style.display = 'none'; }
  function hov(node, fn) {
    node.addEventListener('pointerenter', function (e) { showTip(e.clientX, e.clientY, fn()); });
    node.addEventListener('pointermove', function (e) { showTip(e.clientX, e.clientY, fn()); });
    node.addEventListener('pointerleave', hideTip);
    node.setAttribute('tabindex', '0');
    node.addEventListener('focus', function () { var b = node.getBoundingClientRect(); showTip(b.left + b.width / 2, b.top + b.height / 2, fn()); });
    node.addEventListener('blur', hideTip);
  }
  addEventListener('scroll', hideTip, { passive: true });

  /* small controls */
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
  }
  function tableView(host, head, rows) {
    host.replaceChildren();
    var d = el('details', { class: 'tv' }, host);
    el('summary', null, d, 'Show as a table');
    var w = el('div', { class: 'tw' }, d), t = el('table', null, w), tr = el('tr', null, el('thead', null, t));
    head.forEach(function (h) { el('th', null, tr, h); });
    var tb = el('tbody', null, t);
    rows.forEach(function (r) { var x = el('tr', null, tb); r.forEach(function (c) { el('td', null, x, c); }); });
  }
  function spark(values, w, h) {
    var s = sv('svg', { width: w, height: h, 'aria-hidden': 'true' });
    var mx = Math.max.apply(null, values), mn = Math.min.apply(null, values), pad = 4;
    var pts = values.map(function (v, i) {
      return [pad + (w - 2 * pad) * i / (values.length - 1), h - pad - (h - 2 * pad) * (mx === mn ? 0.5 : (v - mn) / (mx - mn))];
    });
    sv('polyline', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'none', stroke: tok('--mute'), 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
    var last = pts[pts.length - 1];
    sv('circle', { cx: last[0], cy: last[1], r: 3.5, fill: tok('--blue'), stroke: '#fff', 'stroke-width': 1.5 }, s);
    return s;
  }

  var MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  var MFULL = ['December 2025', 'January 2026', 'February 2026', 'March 2026', 'April 2026', 'May 2026', 'June 2026', 'July 2026', 'August 2026', 'September 2026', 'October 2026', 'November 2026'];
  var renders = [];

  /* ---------- 4 recent months ---------- */
  (function () {
    var data = [41200, 36800, 33100, 34900, 31200, 29800, 28400, 27900, 30600, 38700, 47300, 52100];
    var base = data.slice(0, 9).reduce(function (a, b) { return a + b; }, 0) / 9;
    var recent = data.slice(9).reduce(function (a, b) { return a + b; }, 0) / 3;
    var lift = Math.round((recent / base - 1) * 100);
    $('k4-big').textContent = (lift >= 0 ? '+' : '') + lift + '%';
    $('k4-cap').textContent = 'Baking posts in the last three months, against an average month before them.';
    $('k4-fine').textContent = 'Average month: the mean of the nine months before, ' + f0(base) + ' posts.';
    tableView($('k4-table'), ['Month', 'Posts', 'Against the average month'], data.map(function (v, i) {
      return [MFULL[i], f0(v), (v >= base ? '+' : '') + Math.round((v / base - 1) * 100) + '%'];
    }));
    renders.push(function () {
      var root = $('k4-plot'); root.replaceChildren();
      var W = root.clientWidth, H = 270, m = { t: 26, r: W < 520 ? 84 : 118, b: 28, l: 42 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': 'Baking posts per month for twelve months, with the last three months highlighted against the average month' }, root);
      var tk = ticks(Math.max.apply(null, data)), top = tk[tk.length - 1];
      var x0 = m.l, x1 = W - m.r, bw = (x1 - x0) / 12, cw = Math.min(24, bw * 0.62);
      var y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / top); };
      tk.forEach(function (t) {
        sv('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), class: 'grid' }, svg);
        sv('text', { x: x0 - 8, y: y(t) + 4, class: 'ax', 'text-anchor': 'end' }, svg, fk(t));
      });
      data.forEach(function (v, i) {
        var isR = i >= 9, cx = x0 + bw * i + bw / 2, d = Math.round((v / base - 1) * 100);
        var p = sv('path', { d: colPath(cx - cw / 2, y(v), cw, y(0) - y(v), 4), fill: tok(isR ? '--blue' : '--q1') }, svg);
        hov(p, function () { return { t: MFULL[i], r: [{ v: f0(v), l: 'posts' }, { v: (d >= 0 ? '+' : '') + d + '%', l: 'against the average month' }] }; });
        sv('text', { x: cx, y: H - 8, class: isR ? 'lbl' : 'ax', 'text-anchor': 'middle' }, svg, MONTHS[i]);
        if (isR) sv('text', { x: cx, y: y(v) - 7, class: 'lbl', 'text-anchor': 'middle' }, svg, (d >= 0 ? '+' : '') + d + '%');
      });
      sv('line', { x1: x0, x2: x1, y1: y(base), y2: y(base), class: 'ref' }, svg);
      sv('text', { x: x1 + 8, y: y(base) - 2, class: 'lbl2' }, svg, 'Average month');
      sv('text', { x: x1 + 8, y: y(base) + 13, class: 'lbl' }, svg, f0(base));
    });
  })();

  /* ---------- 8 brand comparison ---------- */
  (function () {
    var brands = [
      { id: 'crumb', name: 'Crumb', c: '--b0', v: [820, 760, 700, 730, 690, 650, 640, 660, 720, 880, 1010, 1090] },
      { id: 'hearth', name: 'Hearth', c: '--b1', v: [610, 590, 540, 560, 500, 470, 455, 440, 520, 700, 1180, 930] },
      { id: 'dolcella', name: 'Dolcella', c: '--b2', v: [480, 470, 455, 470, 440, 430, 425, 415, 430, 470, 520, 560] },
      { id: 'tarrow', name: 'Tarrow', c: '--b3', v: [150, 170, 190, 230, 260, 300, 340, 395, 450, 560, 690, 840] }
    ];
    var on = { crumb: true, hearth: true, dolcella: true, tarrow: true }, measure = 'posts';
    var totals = MONTHS.map(function (_, i) { return brands.reduce(function (a, b) { return a + b.v[i]; }, 0); });
    function val(b, i) {
      if (measure === 'posts') return b.v[i];
      if (measure === 'share') return b.v[i] / totals[i] * 100;
      return 1 + brands.filter(function (o) { return o.v[i] > b.v[i]; }).length;
    }
    function show(b, i) {
      var v = val(b, i);
      if (measure === 'posts') return f0(v);
      if (measure === 'share') return Math.round(v) + '%';
      return ['1st', '2nd', '3rd', '4th'][v - 1];
    }
    var host = $('k8-brands');
    brands.forEach(function (b) {
      var c = el('button', { type: 'button', class: 'chip tg', 'aria-pressed': 'true' }, host);
      var s = el('i', { class: 'sw dot' }, c); s.style.background = 'var(' + b.c + ')';
      c.appendChild(document.createTextNode(b.name));
      c.addEventListener('click', function () { on[b.id] = !on[b.id]; c.setAttribute('aria-pressed', String(on[b.id])); draw(); });
    });
    seg($('k8-measure'), [{ id: 'posts', label: 'Posts' }, { id: 'share', label: 'Share of posts' }, { id: 'rank', label: 'Rank' }], measure, function (v) { measure = v; draw(); });
    tableView($('k8-table'), ['Month'].concat(brands.map(function (b) { return b.name; })), MONTHS.map(function (_, i) {
      return [MFULL[i]].concat(brands.map(function (b) { return f0(b.v[i]); }));
    }));
    function draw() {
      var root = $('k8-plot'); root.replaceChildren();
      var W = root.clientWidth, H = 310, m = { t: 16, r: W < 520 ? 92 : 124, b: 28, l: measure === 'rank' ? 36 : 42 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': 'Posts that mention each of four brands, month by month' }, root);
      var x0 = m.l, x1 = W - m.r, x = function (i) { return x0 + (x1 - x0) * i / 11; }, y, tk;
      if (measure === 'rank') {
        y = function (v) { return m.t + 18 + (H - m.t - m.b - 36) * (v - 1) / 3; };
        [1, 2, 3, 4].forEach(function (r) {
          sv('line', { x1: x0, x2: x1, y1: y(r), y2: y(r), class: 'grid' }, svg);
          sv('text', { x: x0 - 10, y: y(r) + 4, class: 'ax', 'text-anchor': 'end' }, svg, ['1st', '2nd', '3rd', '4th'][r - 1]);
        });
      } else {
        var mx = 0; brands.forEach(function (b) { for (var i = 0; i < 12; i++) mx = Math.max(mx, val(b, i)); });
        tk = ticks(mx); var top = tk[tk.length - 1];
        y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / top); };
        tk.forEach(function (t) {
          sv('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), class: 'grid' }, svg);
          sv('text', { x: x0 - 8, y: y(t) + 4, class: 'ax', 'text-anchor': 'end' }, svg, measure === 'share' ? t + '%' : fk(t));
        });
      }
      MONTHS.forEach(function (mm, i) { sv('text', { x: x(i), y: H - 8, class: 'ax', 'text-anchor': 'middle' }, svg, mm); });
      var order = brands.filter(function (b) { return !on[b.id]; }).concat(brands.filter(function (b) { return on[b.id]; }));
      var ends = [];
      order.forEach(function (b) {
        var sel = on[b.id], col = sel ? tok(b.c) : tok('--mute');
        var pts = b.v.map(function (_, i) { return x(i).toFixed(1) + ',' + y(val(b, i)).toFixed(1); }).join(' ');
        sv('polyline', { points: pts, fill: 'none', stroke: col, 'stroke-width': sel ? 2 : 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
        if (sel && measure === 'rank') b.v.forEach(function (_, i) { sv('circle', { cx: x(i), cy: y(val(b, i)), r: 4.5, fill: col, stroke: '#fff', 'stroke-width': 2 }, svg); });
        if (sel) { sv('circle', { cx: x(11), cy: y(val(b, 11)), r: 5, fill: col, stroke: '#fff', 'stroke-width': 2 }, svg); ends.push({ b: b, y: y(val(b, 11)) }); }
      });
      ends.sort(function (a, b) { return a.y - b.y; });
      ends.forEach(function (e) { e.ly = e.y; });
      for (var k = 1; k < ends.length; k++) if (ends[k].ly - ends[k - 1].ly < 30) ends[k].ly = ends[k - 1].ly + 30;
      var over = ends.length ? ends[ends.length - 1].ly - (H - m.b - 8) : 0;
      if (over > 0) ends.forEach(function (e) { e.ly -= over; });
      ends.forEach(function (e) {
        if (Math.abs(e.ly - e.y) > 3) sv('line', { x1: x(11) + 7, y1: e.y, x2: x1 + 12, y2: e.ly - 3, stroke: tok('--mute'), 'stroke-width': 1 }, svg);
        sv('text', { x: x1 + 16, y: e.ly - 1, class: 'lbl' }, svg, e.b.name);
        sv('text', { x: x1 + 16, y: e.ly + 13, class: 'lbl2' }, svg, show(e.b, 11));
      });
      var cross = sv('line', { y1: m.t, y2: H - m.b, stroke: tok('--ink-3'), 'stroke-width': 1, visibility: 'hidden' }, svg);
      var hit = sv('rect', { x: x0 - 10, y: m.t, width: x1 - x0 + 20, height: H - m.t - m.b, class: 'hit' }, svg);
      function at(e) {
        var r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(11, Math.round((e.clientX - r.left - x0) / (x1 - x0) * 11)));
        cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('visibility', 'visible');
        var rows = brands.filter(function (b) { return on[b.id]; }).sort(function (a, b) { return b.v[i] - a.v[i]; }).map(function (b) { return { c: tok(b.c), v: show(b, i), l: b.name }; });
        showTip(e.clientX, e.clientY, { t: MFULL[i], r: rows.length ? rows : [{ v: 'No brand chosen', l: '' }] });
      }
      hit.addEventListener('pointermove', at); hit.addEventListener('pointerenter', at);
      hit.addEventListener('pointerleave', function () { cross.setAttribute('visibility', 'hidden'); hideTip(); });
    }
    renders.push(draw);
  })();

  /* ---------- 9 tiers over time + calendar ---------- */
  (function () {
    var tiers = [
      { id: 'paid', name: 'Paid', c: '--t0', v: [60, 55, 48, 52, 45, 40, 38, 36, 44, 70, 150, 110] },
      { id: 'campaign', name: 'Campaign', c: '--t1', v: [90, 85, 70, 75, 66, 60, 58, 55, 68, 110, 260, 170] },
      { id: 'likely', name: 'Likely', c: '--t2', v: [120, 118, 110, 112, 100, 96, 92, 90, 104, 140, 230, 190] },
      { id: 'organic', name: 'Organic', c: '--t3', v: [340, 332, 312, 321, 289, 274, 267, 259, 304, 380, 540, 460] }
    ];
    var mode = 'count', focus = null;
    var tot = MONTHS.map(function (_, i) { return tiers.reduce(function (a, t) { return a + t.v[i]; }, 0); });
    var host = $('k9-tiers'), chips = {};
    tiers.forEach(function (t) {
      var c = el('button', { type: 'button', class: 'chip tg', 'aria-pressed': 'true' }, host);
      var s = el('i', { class: 'sw' }, c); s.style.background = 'var(' + t.c + ')';
      c.appendChild(document.createTextNode(t.name));
      c.addEventListener('click', function () {
        focus = focus === t.id ? null : t.id;
        tiers.forEach(function (o) { chips[o.id].setAttribute('aria-pressed', String(!focus || focus === o.id)); });
        draw();
      });
      chips[t.id] = c;
    });
    seg($('k9-mode'), [{ id: 'count', label: 'Posts' }, { id: 'share', label: 'Share' }], mode, function (v) { mode = v; draw(); });
    tableView($('k9-table'), ['Month'].concat(tiers.map(function (t) { return t.name; })).concat(['All']), MONTHS.map(function (_, i) {
      return [MFULL[i]].concat(tiers.map(function (t) { return f0(t.v[i]); })).concat([f0(tot[i])]);
    }));
    function draw() {
      var root = $('k9-plot'); root.replaceChildren();
      var W = root.clientWidth, H = 290, m = { t: 14, r: 12, b: 28, l: 42 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': 'Brand posts per month, stacked by tier: paid, campaign, likely and organic' }, root);
      var tk = mode === 'share' ? [0, 25, 50, 75, 100] : ticks(Math.max.apply(null, tot)), top = tk[tk.length - 1];
      var x0 = m.l, x1 = W - m.r, bw = (x1 - x0) / 12, cw = Math.min(24, bw * 0.62);
      var y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / top); };
      tk.forEach(function (t) {
        sv('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), class: 'grid' }, svg);
        sv('text', { x: x0 - 8, y: y(t) + 4, class: 'ax', 'text-anchor': 'end' }, svg, mode === 'share' ? t + '%' : fk(t));
      });
      MONTHS.forEach(function (mm, i) {
        var cx = x0 + bw * i + bw / 2, acc = 0, g = sv('g', null, svg);
        tiers.forEach(function (t, ti) {
          var v = mode === 'share' ? t.v[i] / tot[i] * 100 : t.v[i], yb = y(acc), yt = y(acc + v), last = ti === tiers.length - 1;
          var h = yb - yt - (last ? 0 : 2), yy = yt + (last ? 0 : 2);
          var attrs = { fill: tok(t.c), opacity: !focus || focus === t.id ? 1 : 0.16 };
          if (last) { attrs.d = colPath(cx - cw / 2, yy, cw, h, 4); sv('path', attrs, g); }
          else { attrs.x = cx - cw / 2; attrs.y = yy; attrs.width = cw; attrs.height = Math.max(0, h); sv('rect', attrs, g); }
          acc += v;
        });
        var hit = sv('rect', { x: cx - bw / 2, y: m.t, width: bw, height: H - m.t - m.b, class: 'hit' }, g);
        hov(hit, function () {
          return { t: MFULL[i] + ' · ' + f0(tot[i]) + ' posts', r: tiers.slice().reverse().map(function (t) { return { c: tok(t.c), v: f0(t.v[i]), l: t.name + ' · ' + Math.round(t.v[i] / tot[i] * 100) + '%' }; }) };
        });
        sv('text', { x: cx, y: H - 8, class: 'ax', 'text-anchor': 'middle' }, svg, mm);
      });
    }
    renders.push(draw);

    /* calendar */
    var r = rng(11), days = [], start = Date.UTC(2026, 8, 1);
    for (var d = 0; d < 91; d++) {
      var dt = new Date(start + d * 864e5), wd = (dt.getUTCDay() + 6) % 7, mo = dt.getUTCMonth(), day = dt.getUTCDate();
      var v = 900 + d * 6 + (wd >= 5 ? 420 : 0) + r() * 260;
      var ev = mo === 9 && day >= 12 && day <= 18;
      if (ev) v *= 1.75;
      days.push({ dt: dt, wd: wd, v: Math.round(v), ev: ev });
    }
    var sorted = days.map(function (x) { return x.v; }).sort(function (a, b) { return a - b; });
    var cuts = [0.2, 0.4, 0.6, 0.8].map(function (q) { return sorted[Math.floor(q * sorted.length)]; });
    var Q = ['--q0', '--q1', '--q2', '--q3', '--q4'];
    function bin(v) { var b = 0; cuts.forEach(function (c) { if (v >= c) b++; }); return b; }
    var leg = $('k9-cal-leg');
    var l1 = el('span', null, leg, 'Fewer posts');
    Q.forEach(function (q) { var s = el('i', { class: 'sw' }, l1); s.style.background = 'var(' + q + ')'; s.style.width = '14px'; s.style.height = '14px'; });
    l1.appendChild(document.createTextNode('More posts'));
    var l2 = el('span', null, leg); var ring = el('i', { class: 'sw' }, l2); ring.style.cssText = 'width:14px;height:14px;background:transparent;box-shadow:inset 0 0 0 2px var(--navy)';
    l2.appendChild(document.createTextNode('National Baking Week, 12 to 18 October'));
    var DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], MN = ['September', 'October', 'November'];
    renders.push(function () {
      var root = $('k9-cal'); root.replaceChildren();
      var W = root.clientWidth, left = 38, topPad = 22, weeks = 14, gap = 3;
      var cs = Math.max(12, Math.min(30, Math.floor((W - left) / weeks) - gap)), H = topPad + 7 * (cs + gap);
      var svg = sv('svg', { width: Math.min(W, left + weeks * (cs + gap)), height: H, role: 'img', 'aria-label': 'Calendar of baking posts per day from September to November 2026, darker squares mean more posts' }, root);
      [0, 2, 4, 6].forEach(function (i) { sv('text', { x: 0, y: topPad + i * (cs + gap) + cs / 2 + 4, class: 'ax' }, svg, DOW[i]); });
      var off = days[0].wd, seen = {};
      days.forEach(function (x, i) {
        var col = Math.floor((i + off) / 7), px = left + col * (cs + gap), py = topPad + x.wd * (cs + gap), mo = x.dt.getUTCMonth();
        if (!seen[mo]) { seen[mo] = 1; sv('text', { x: px, y: 12, class: 'lbl2' }, svg, MN[mo - 8]); }
        var rc = sv('rect', { x: px, y: py, width: cs, height: cs, rx: 4, fill: tok(Q[bin(x.v)]) }, svg);
        if (x.ev) { rc.setAttribute('stroke', tok('--navy')); rc.setAttribute('stroke-width', 2); }
        hov(rc, function () {
          return { t: DOW[x.wd] + ' ' + x.dt.getUTCDate() + ' ' + MN[mo - 8], r: [{ v: f0(x.v), l: 'posts' }].concat(x.ev ? [{ v: 'National Baking Week', l: '' }] : []) };
        });
      });
    });
  })();

  /* ---------- 10 tier rules as a sieve ---------- */
  (function () {
    var total = 12480;
    var steps = [
      { name: 'Paid', c: '--t0', n: 1120, q: "Does it carry the platform's paid label?", eg: '"Paid partnership with example.hearth"' },
      { name: 'Campaign', c: '--t1', n: 1870, q: 'Does it use a campaign hashtag or a discount code?', eg: '#hearthathome · code BAKE15' },
      { name: 'Likely', c: '--t2', n: 2620, q: 'Does it tag the brand and use gifting words?', eg: '@example.hearth + "gifted", "thanks for sending"' },
      { name: 'Organic', c: '--t3', n: 6870, q: 'Everything that is left', eg: 'Names the brand, with no sign of a deal' }
    ];
    $('k10-title').textContent = 'How ' + f0(total) + ' brand posts split into four tiers';
    var bar = $('k10-bar'), box = $('k10-steps'), left = total;
    bar.setAttribute('role', 'img');
    bar.setAttribute('aria-label', steps.map(function (s) { return s.name + ' ' + Math.round(s.n / total * 100) + '%'; }).join(', '));
    steps.forEach(function (s, i) {
      var pct = Math.round(s.n / total * 100);
      var b = el('div', { class: i === 3 ? 'dark' : '' }, bar, pct + '%');
      b.style.background = 'var(' + s.c + ')'; b.style.flex = s.n + ' 1 0';
      hov(b, function () { return { t: s.name, r: [{ v: f0(s.n), l: 'posts' }, { v: pct + '%', l: 'of all brand posts' }] }; });
      var c = el('div', { class: 'step' }, box);
      el('div', { class: 'k' }, c, i < 3 ? 'Check ' + (i + 1) : 'No check passed');
      el('p', { class: 'q' }, c, s.q);
      var t = el('div', { class: 'tier' }, c); var sw = el('i', { class: 'sw' }, t); sw.style.background = 'var(' + s.c + ')';
      t.appendChild(document.createTextNode((i < 3 ? 'Yes: ' : '') + s.name));
      var n = el('div', { class: 'n' }, c, f0(s.n)); el('small', null, n, pct + '% of posts');
      el('code', null, c, s.eg);
      left -= s.n;
      if (i < 3) el('div', { class: 'on' }, c, 'No: ' + f0(left) + ' posts go on to ' + (i < 2 ? 'check ' + (i + 2) : 'organic'));
    });
  })();

  /* ---------- 11 how a brand is matched ---------- */
  (function () {
    var post = $('k11-post'), who = el('div', { class: 'who' }, post);
    el('span', { class: 'av' }, who, 'ES');
    var w2 = el('div', null, who); el('div', null, w2, '@example.sourdough'); el('div', { class: 'meta' }, w2, 'Instagram reel · 14 October 2026');
    function mk(parent, text, n) { var m = el('mark', null, parent, text); el('span', { class: 'bn' }, m, String(n)); return m; }
    var pl = el('p', null, post); mk(pl, 'Paid partnership with example.hearth', 4);
    var cap = el('p', null, post);
    cap.appendChild(document.createTextNode('Sunday loaf with the new '));
    mk(cap, '@example.hearth', 1);
    cap.appendChild(document.createTextNode(' strong white. Third bake this month and the crumb is finally open. '));
    mk(cap, 'Hearth', 3);
    cap.appendChild(document.createTextNode(' flour, you never let me down. '));
    mk(cap, '#hearthbakes', 2);
    cap.appendChild(document.createTextNode(' #sourdough #homebaking'));
    var total = 4210, sig = [
      { n: 1, name: "Tags the brand's account", v: 1940 }, { n: 2, name: 'Uses a brand hashtag', v: 1600 },
      { n: 3, name: 'Names the brand in the caption', v: 1310 }, { n: 4, name: 'Paid label names the brand', v: 380 }
    ], host = $('k11-meters');
    sig.forEach(function (s) {
      var pct = Math.round(s.v / total * 100), m = el('div', { class: 'meter' }, host);
      var nm = el('div', { class: 'nm' }, m, s.name); el('span', { class: 'bn' }, nm, String(s.n));
      var vl = el('div', { class: 'vl' }, m); el('b', null, vl, pct + '%'); vl.appendChild(document.createTextNode(' · ' + f0(s.v) + ' posts'));
      var tr = el('div', { class: 'track' }, m); el('i', null, tr).style.width = pct + '%';
    });
    var tags = [['#hearthbakes', 820], ['#hearthathome', 410], ['#bakewithhearth', 240], ['#hearthflour', 130], ['#hearthkitchen', 64], ['#hearthstrongwhite', 41], ['#teamhearth', 22], ['#hearthsourdough', 17]];
    var th = $('k11-tags'), open = false;
    function drawTags() {
      th.replaceChildren();
      tags.slice(0, open ? tags.length : 4).forEach(function (t) { var x = el('span', { class: 'tag' }, th, t[0]); el('b', null, x, f0(t[1])); });
      var b = el('button', { type: 'button', class: 'more' }, th, open ? 'Show fewer' : '+' + (tags.length - 4) + ' more');
      b.addEventListener('click', function () { open = !open; drawTags(); });
    }
    drawTags();
    [['#hearth', 'a common word'], ['hearthstone', 'a different word'], ['Hearth & Home', 'a shop with a similar name']].forEach(function (x) {
      var t = el('span', { class: 'tag no' }, $('k11-no')); el('s', null, t, x[0]); el('em', null, t, x[1]);
    });
  })();

  /* ---------- 13 group against group ---------- */
  (function () {
    var sizes = ['Nano', 'Micro', 'Mid', 'Macro', 'Mega'];
    var M = {
      er: { label: 'Engagement rate', unit: '%', dp: 1, sp: [5.1, 3.9, 2.8, 2.1, 1.9], org: [6.4, 4.8, 3.3, 2.3, 1.6], title: 'Sponsored baking posts get less engagement at every creator size except the largest' },
      cm: { label: 'Comments per 1,000 views', unit: '', dp: 1, sp: [9.2, 6.8, 4.9, 3.6, 2.9], org: [12.1, 8.9, 6.0, 4.1, 2.7], title: 'Sponsored baking posts draw fewer comments, except from the largest creators' },
      vd: { label: 'Share that is video', unit: '%', dp: 0, sp: [72, 78, 83, 88, 91], org: [58, 61, 70, 79, 86], title: 'Sponsored baking posts are more often video, at every creator size' }
    }, cur = 'er';
    seg($('k13-measure'), Object.keys(M).map(function (k) { return { id: k, label: M[k].label }; }), cur, function (v) { cur = v; draw(); });
    function draw() {
      var d = M[cur], root = $('k13-plot'); root.replaceChildren();
      $('k13-title').textContent = d.title;
      tableView($('k13-table'), ['Creator size', 'Sponsored', 'Normal', 'Gap'], sizes.map(function (s, i) {
        var g = d.sp[i] - d.org[i];
        return [s, d.sp[i].toFixed(d.dp) + d.unit, d.org[i].toFixed(d.dp) + d.unit, (g > 0 ? '+' : '') + g.toFixed(d.dp)];
      }));
      var W = root.clientWidth, rh = 42, m = { t: 8, r: 78, b: 30, l: 58 }, H = m.t + m.b + rh * sizes.length;
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': d.label + ' of sponsored and normal posts, by creator size' }, root);
      var tk = ticks(Math.max.apply(null, d.sp.concat(d.org))), top = tk[tk.length - 1], x0 = m.l, x1 = W - m.r;
      var x = function (v) { return x0 + (x1 - x0) * v / top; };
      tk.forEach(function (t) {
        sv('line', { x1: x(t), x2: x(t), y1: m.t, y2: H - m.b, class: 'grid' }, svg);
        sv('text', { x: x(t), y: H - 10, class: 'ax', 'text-anchor': 'middle' }, svg, t + d.unit);
      });
      sizes.forEach(function (s, i) {
        var cy = m.t + rh * i + rh / 2, a = d.sp[i], b = d.org[i], g = a - b, gg = sv('g', null, svg);
        sv('text', { x: 0, y: cy + 4, class: 'lbl' }, gg, s);
        sv('line', { x1: x(Math.min(a, b)), x2: x(Math.max(a, b)), y1: cy, y2: cy, stroke: '#C9D7EA', 'stroke-width': 5, 'stroke-linecap': 'round' }, gg);
        sv('circle', { cx: x(b), cy: cy, r: 7, fill: tok('--org'), stroke: '#fff', 'stroke-width': 2 }, gg);
        sv('circle', { cx: x(a), cy: cy, r: 7, fill: tok('--sp'), stroke: '#fff', 'stroke-width': 2 }, gg);
        sv('text', { x: x(Math.max(a, b)) + 14, y: cy + 4, class: 'lbl2' }, gg, (g > 0 ? '+' : '−') + Math.abs(g).toFixed(d.dp) + (d.unit === '%' ? ' pts' : ''));
        var hit = sv('rect', { x: 0, y: cy - rh / 2, width: W, height: rh, class: 'hit' }, gg);
        hov(hit, function () {
          return { t: s + ' creators · ' + d.label.toLowerCase(), r: [{ c: tok('--sp'), v: a.toFixed(d.dp) + d.unit, l: 'Sponsored' }, { c: tok('--org'), v: b.toFixed(d.dp) + d.unit, l: 'Normal' }] };
        });
      });
    }
    renders.push(draw);
  })();

  /* ---------- 15 audience by platform ---------- */
  (function () {
    var rows = [['Women', 71, 64, 52], ['Aged 18 to 24', 22, 41, 18], ['Aged 25 to 34', 38, 31, 33], ['Live in the UK', 44, 36, 29], ['Live in Germany', 17, 21, 12]];
    var P = [['Instagram', '--ig'], ['TikTok', '--tt'], ['YouTube', '--yt']];
    tableView($('k15-table'), ['Share of followers', 'Instagram', 'TikTok', 'YouTube'], rows.map(function (r) { return [r[0], r[1] + '%', r[2] + '%', r[3] + '%']; }));
    renders.push(function () {
      var root = $('k15-plot'); root.replaceChildren();
      var W = root.clientWidth, rh = 40, m = { t: 8, r: 20, b: 30, l: W < 520 ? 104 : 128 }, H = m.t + m.b + rh * rows.length;
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': 'Share of followers for five audience measures on Instagram, TikTok and YouTube' }, root);
      var x0 = m.l, x1 = W - m.r, x = function (v) { return x0 + (x1 - x0) * v / 80; };
      [0, 20, 40, 60, 80].forEach(function (t) {
        sv('line', { x1: x(t), x2: x(t), y1: m.t, y2: H - m.b, class: 'grid' }, svg);
        sv('text', { x: x(t), y: H - 10, class: 'ax', 'text-anchor': 'middle' }, svg, t + '%');
      });
      rows.forEach(function (r, i) {
        var cy = m.t + rh * i + rh / 2, g = sv('g', null, svg), vals = r.slice(1);
        sv('text', { x: 0, y: cy + 4, class: 'lbl' }, g, r[0]);
        sv('line', { x1: x(Math.min.apply(null, vals)), x2: x(Math.max.apply(null, vals)), y1: cy, y2: cy, stroke: tok('--line'), 'stroke-width': 2 }, g);
        P.forEach(function (p, pi) { sv('circle', { cx: x(vals[pi]), cy: cy, r: 6.5, fill: tok(p[1]), stroke: '#fff', 'stroke-width': 2 }, g); });
        var hit = sv('rect', { x: 0, y: cy - rh / 2, width: W, height: rh, class: 'hit' }, g);
        hov(hit, function () { return { t: r[0], r: P.map(function (p, pi) { return { c: tok(p[1]), v: vals[pi] + '%', l: p[0] }; }) }; });
      });
    });
  })();

  /* ---------- 16 creator list ---------- */
  var CREATORS = [
    ['example.sourdough', 'Micro', 'Instagram', 84200, 5.6, 'Sourdough', [6, 7, 5, 8, 7, 6, 7, 9, 8, 11, 14, 12]],
    ['example.crumbshot', 'Mid', 'TikTok', 412000, 4.1, 'Quick bakes', [10, 12, 11, 9, 12, 13, 12, 14, 15, 18, 22, 21]],
    ['example.flourfern', 'Nano', 'Instagram', 7900, 7.8, 'Vegan baking', [3, 4, 3, 4, 5, 4, 4, 3, 5, 6, 7, 8]],
    ['example.ovenlight', 'Macro', 'YouTube', 1260000, 2.4, 'Bread tutorials', [4, 4, 5, 4, 4, 3, 4, 4, 5, 5, 6, 6]],
    ['example.piecrimp', 'Micro', 'TikTok', 56300, 6.2, 'Pies and tarts', [8, 7, 6, 7, 6, 5, 6, 6, 7, 10, 13, 15]],
    ['example.bakedbylena', 'Mid', 'Instagram', 238000, 3.7, 'Celebration cakes', [9, 9, 8, 10, 9, 8, 8, 7, 9, 10, 12, 11]],
    ['example.ryehouse', 'Nano', 'YouTube', 9400, 6.9, 'Rye and seeded bread', [2, 2, 3, 2, 3, 3, 2, 3, 3, 4, 4, 5]],
    ['example.sugarbench', 'Macro', 'TikTok', 980000, 3.1, 'Decorating', [14, 15, 13, 14, 12, 12, 13, 12, 14, 17, 20, 19]],
    ['example.doughdiary', 'Micro', 'Instagram', 31800, 5.9, 'Beginner bread', [5, 5, 6, 6, 5, 5, 6, 6, 7, 8, 9, 9]],
    ['example.tinbake', 'Mid', 'YouTube', 301000, 3.3, 'Traybakes', [3, 4, 4, 3, 4, 4, 3, 4, 4, 5, 6, 5]],
    ['example.laminated', 'Micro', 'TikTok', 72500, 6.6, 'Croissants and pastry', [6, 6, 7, 7, 8, 7, 8, 9, 9, 11, 12, 14]],
    ['example.glutenfreeguy', 'Nano', 'Instagram', 5200, 8.3, 'Gluten-free baking', [4, 4, 4, 5, 4, 5, 5, 5, 6, 6, 8, 7]]
  ].map(function (c) { return { h: c[0], size: c[1], plat: c[2], fol: c[3], er: c[4], topic: c[5], tr: c[6] }; });
  var PC = { Instagram: '--ig', TikTok: '--tt', YouTube: '--yt' };
  (function () {
    var q = '', size = 'All', view = 'cards', host = $('k16-size'), chips = [];
    ['All', 'Nano', 'Micro', 'Mid', 'Macro'].forEach(function (s) {
      var c = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(s === size) }, host, s);
      c.addEventListener('click', function () { size = s; chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); }); draw(); });
      chips.push(c);
    });
    seg($('k16-view'), [{ id: 'cards', label: 'Cards' }, { id: 'rows', label: 'Table' }], view, function (v) { view = v; draw(); });
    $('k16-q').addEventListener('input', function (e) { q = e.target.value.trim().toLowerCase(); draw(); });
    function platPill(parent, p) { var x = el('span', { class: 'pill' }, parent); var s = el('i', { class: 'sw dot' }, x); s.style.background = 'var(' + PC[p] + ')'; x.appendChild(document.createTextNode(p)); }
    function draw() {
      var out = $('k16-out'); out.replaceChildren();
      var list = CREATORS.filter(function (c) { return (size === 'All' || c.size === size) && (!q || c.h.indexOf(q) > -1 || c.topic.toLowerCase().indexOf(q) > -1); })
        .sort(function (a, b) { return b.fol - a.fol; });
      if (!list.length) { el('div', { class: 'empty' }, out, 'No creator matches. Clear the search or pick another size.'); return; }
      if (view === 'cards') {
        var g = el('div', { class: 'cards' }, out);
        list.forEach(function (c) {
          var card = el('div', { class: 'cc' }, g), who = el('div', { class: 'who' }, card);
          el('span', { class: 'av' }, who, c.h.split('.')[1].slice(0, 2).toUpperCase());
          var w = el('div', null, who); el('div', { class: 'h' }, w, '@' + c.h); el('div', { class: 't' }, w, c.topic);
          var p = el('div', { class: 'pills' }, card); el('span', { class: 'pill' }, p, c.size); platPill(p, c.plat);
          var big = el('div', { class: 'big' }, card, fk(c.fol)); el('small', null, big, 'followers');
          var er = el('div', { class: 'er' }, card); el('span', null, er, 'Engagement rate'); el('b', null, er, c.er.toFixed(1) + '%');
          var tr = el('div', { class: 'track' }, er); el('i', null, tr).style.width = Math.min(100, c.er / 9 * 100) + '%';
          var sp = el('div', { class: 'sp' }, card); el('span', null, sp, 'Baking posts per month'); sp.appendChild(spark(c.tr, 84, 26));
        });
      } else {
        var w2 = el('div', { class: 'tw' }, out), t = el('table', null, w2), hr = el('tr', null, el('thead', null, t));
        [['Creator', 'l'], ['Size', 'l'], ['Platform', 'l'], ['Followers', 'l'], ['Engagement rate', 'l'], ['Posts per month', 'l']].forEach(function (h) { el('th', { class: h[1] }, hr, h[0]); });
        var tb = el('tbody', null, t), mf = Math.max.apply(null, list.map(function (c) { return c.fol; }));
        list.forEach(function (c) {
          var r = el('tr', null, tb);
          el('td', { class: 'l' }, r, '@' + c.h); el('td', { class: 'l' }, r, c.size);
          platPill(el('td', { class: 'l' }, r), c.plat);
          var f = el('td', { class: 'l' }, r); el('span', { class: 'inbar' }, f).style.width = Math.max(3, c.fol / mf * 110) + 'px'; f.appendChild(document.createTextNode(fk(c.fol)));
          var e = el('td', { class: 'l' }, r); el('span', { class: 'inbar' }, e).style.width = (c.er / 9 * 70) + 'px'; e.appendChild(document.createTextNode(c.er.toFixed(1) + '%'));
          el('td', { class: 'l' }, r).appendChild(spark(c.tr, 84, 24));
        });
      }
    }
    draw();
  })();

  /* ---------- 21 target group fit ---------- */
  (function () {
    function person(fill) {
      var s = sv('svg', { viewBox: '0 0 10 14', 'aria-hidden': 'true' });
      sv('circle', { cx: 5, cy: 3, r: 2.6, fill: fill }, s);
      sv('path', { d: 'M1 14V9.5a4 4 0 0 1 8 0V14Z', fill: fill }, s);
      return s;
    }
    function grid(parent, n, col, big, cap) {
      var f = el('figure', null, parent), g = el('div', { class: 'pg', role: 'img', 'aria-label': n + ' of 100 people' }, f);
      for (var i = 0; i < 100; i++) g.appendChild(person(i < n ? tok(col) : tok('--line')));
      var c = el('figcaption', null, f); el('b', null, c, big); c.appendChild(document.createTextNode(cap));
    }
    var host = $('k21-people');
    grid(host, 58, '--blue', '58 of 100', 'followers of baking creators are women aged 25 to 44');
    grid(host, 41, '--ink-3', '41 of 100', 'on an average account');
    var rows = [['Women aged 25 to 44', 58, 41], ['Live in the UK', 44, 30], ['Follow food and home accounts', 63, 35], ['Parents', 34, 27]], mh = $('k21-meters');
    rows.forEach(function (r) {
      var m = el('div', { class: 'meter' }, mh);
      el('div', { class: 'nm' }, m, r[0]);
      var vl = el('div', { class: 'vl' }, m); el('b', null, vl, r[1] + '%'); vl.appendChild(document.createTextNode(' · ' + (r[1] / r[2]).toFixed(1) + '× the average'));
      var tr = el('div', { class: 'track' }, m); el('i', null, tr).style.width = r[1] + '%'; el('u', null, tr).style.left = 'calc(' + r[2] + '% - 1px)';
      hov(tr, function () { return { t: r[0], r: [{ c: tok('--blue'), v: r[1] + '%', l: 'Followers of baking creators' }, { c: tok('--ink-3'), v: r[2] + '%', l: 'An average account' }] }; });
    });
  })();

  /* ---------- 22 outliers + cross-platform ---------- */
  (function () {
    var r = rng(7), pts = [], named = [[48, 'example.crumbshot', 'TikTok'], [27, 'example.piecrimp', 'TikTok'], [16, 'example.sourdough', 'Instagram']];
    named.forEach(function (n, i) { pts.push({ x: n[0], h: n[1], p: n[2], y: [0.2, 0.5, 0.8][i] }); });
    [[5.6, 0.62, 3], [6.4, 0.3, 5], [7.3, 0.84, 8], [8.9, 0.42, 10], [11.5, 0.7, 7]].forEach(function (o) { pts.push({ x: o[0], y: o[1], h: CREATORS[o[2]].h, p: CREATORS[o[2]].plat }); });
    for (var i = 0; i < 62; i++) {
      var v = Math.exp((r() + r() + r() - 1.5) * 1.25) * 1.1, c = CREATORS[Math.floor(r() * CREATORS.length)];
      pts.push({ x: Math.max(0.3, Math.min(4.6, v)), h: c.h, p: c.plat, y: 0.12 + r() * 0.76 });
    }
    var TH = 5, n = pts.filter(function (p) { return p.x >= TH; }).length;
    $('k22-title').textContent = n + ' of ' + pts.length + ' top posts are outliers: at least ' + TH + ' times their creator\'s normal views';
    renders.push(function () {
      var root = $('k22-plot'); root.replaceChildren();
      var W = root.clientWidth, H = 210, m = { t: 34, r: 24, b: 44, l: 16 };
      var svg = sv('svg', { width: W, height: H, role: 'img', 'aria-label': 'Each top post as a dot, placed by how many times above its creator\'s normal views it is' }, root);
      var x0 = m.l, x1 = W - m.r, lo = Math.log(0.25), hi = Math.log(64);
      var x = function (v) { return x0 + (x1 - x0) * (Math.log(v) - lo) / (hi - lo); }, y = function (t) { return m.t + (H - m.t - m.b) * t; };
      sv('rect', { x: x(TH), y: m.t, width: x1 - x(TH), height: H - m.t - m.b, fill: tok('--wash'), rx: 6 }, svg);
      [0.5, 1, 2, 5, 10, 20, 50].forEach(function (t) {
        sv('line', { x1: x(t), x2: x(t), y1: m.t, y2: H - m.b, class: 'grid' }, svg);
        sv('text', { x: x(t), y: H - m.b + 16, class: 'ax', 'text-anchor': 'middle' }, svg, t + '×');
      });
      sv('text', { x: (x0 + x1) / 2, y: H - 6, class: 'ax', 'text-anchor': 'middle' }, svg, "Views, as a multiple of the creator's normal post");
      sv('line', { x1: x(TH), x2: x(TH), y1: m.t - 6, y2: H - m.b, class: 'ref' }, svg);
      sv('text', { x: x(TH) + 6, y: m.t - 12, class: 'lbl2' }, svg, 'Outlier line: 5×');
      sv('line', { x1: x(1), x2: x(1), y1: m.t, y2: H - m.b, stroke: tok('--mute'), 'stroke-width': 1 }, svg);
      sv('text', { x: x(1), y: m.t - 12, class: 'lbl2', 'text-anchor': 'middle' }, svg, 'Normal');
      var dots = pts.map(function (p) {
        var out = p.x >= TH;
        var c = sv('circle', { cx: x(p.x), cy: y(p.y), r: out ? 6 : 4, fill: tok(out ? '--blue' : '--mute'), stroke: '#fff', 'stroke-width': 2 }, svg);
        return { p: p, c: c, px: x(p.x), py: y(p.y) };
      });
      named.forEach(function (nm, i) {
        var d = dots[i], right = i < 2;
        sv('text', { x: d.px + (right ? -10 : 10), y: d.py - 9, class: 'lbl', 'text-anchor': right ? 'end' : 'start' }, svg, nm[0] + '× · @' + nm[1]);
      });
      var hit = sv('rect', { x: 0, y: 0, width: W, height: H, class: 'hit' }, svg), cur = null;
      function at(e) {
        var b = svg.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top, best = null, bd = 28 * 28;
        dots.forEach(function (d) { var q = (d.px - mx) * (d.px - mx) + (d.py - my) * (d.py - my); if (q < bd) { bd = q; best = d; } });
        if (cur && cur !== best) cur.c.setAttribute('stroke', '#fff');
        cur = best;
        if (!best) { hideTip(); return; }
        best.c.setAttribute('stroke', tok('--navy'));
        showTip(e.clientX, e.clientY, { t: '@' + best.p.h, r: [{ v: best.p.x.toFixed(1) + '×', l: "the creator's normal views" }, { v: best.p.p, l: '' }] });
      }
      hit.addEventListener('pointermove', at);
      hit.addEventListener('pointerleave', function () { if (cur) cur.c.setAttribute('stroke', '#fff'); cur = null; hideTip(); });
    });

    var rows = [
      ['example.crumbshot', 'Crumb', [9, 14, 3]], ['example.bakedbylena', 'Dolcella', [7, 5, 2]], ['example.sourdough', 'Hearth', [11, 4, 0]],
      ['example.sugarbench', 'Crumb', [0, 12, 4]], ['example.laminated', 'Tarrow', [6, 9, 0]], ['example.tinbake', 'Hearth', [3, 0, 5]],
      ['example.piecrimp', 'Tarrow', [2, 8, 0]], ['example.ovenlight', 'Dolcella', [4, 0, 6]]
    ], host = $('k22-matrix'), t = el('table', null, host), hr = el('tr', null, el('thead', null, t));
    [['Creator', 'l'], ['Brand', 'l'], ['Instagram', 'c'], ['TikTok', 'c'], ['YouTube', 'c'], ['Brand posts', '']].forEach(function (h) { el('th', { class: h[1] }, hr, h[0]); });
    var tb = el('tbody', null, t), PN = ['Instagram', 'TikTok', 'YouTube'];
    rows.forEach(function (rw) {
      var tr = el('tr', null, tb);
      el('td', { class: 'l' }, tr, '@' + rw[0]);
      el('span', { class: 'pill' }, el('td', { class: 'l' }, tr), rw[1]);
      rw[2].forEach(function (v, i) {
        var d = el('span', { class: 'dotc' + (v ? '' : ' off'), role: 'img', 'aria-label': v ? v + ' posts on ' + PN[i] : 'None on ' + PN[i] }, el('td', { class: 'c' }, tr));
        hov(d, function () { return { t: '@' + rw[0] + ' · ' + PN[i], r: [{ v: v ? String(v) : 'None', l: v ? 'posts about ' + rw[1] : '' }] }; });
      });
      el('td', null, tr, String(rw[2].reduce(function (a, b) { return a + b; }, 0)));
    });
  })();

  /* ---------- 23 top posts ---------- */
  (function () {
    var posts = [
      ['example.crumbshot', 'TikTok', 4800000, 48, 'Three-ingredient flatbread, no oven, no scales. Save this one.', 'Campaign', '--t1', 'campaign hashtag'],
      ['example.ovenlight', 'YouTube', 2100000, 3.2, 'The only sandwich loaf recipe you need, start to finish in real time.', 'Organic', '--t3', 'names the brand'],
      ['example.piecrimp', 'TikTok', 1650000, 27, 'Crimping a pie edge five ways. Number four took me a year to learn.', 'Organic', '--t3', 'names the brand'],
      ['example.sugarbench', 'TikTok', 1240000, 1.9, 'Piping practice on a cake board before the real thing.', 'Paid', '--t0', 'paid label'],
      ['example.sourdough', 'Instagram', 910000, 16, 'Sunday loaf with the new strong white. The crumb is finally open.', 'Paid', '--t0', 'paid label'],
      ['example.bakedbylena', 'Instagram', 640000, 4.4, 'Birthday cake for forty, baked in a flat with one small oven.', 'Likely', '--t2', 'brand tag and gifting words'],
      ['example.laminated', 'TikTok', 580000, 8.1, 'Croissant cross-section after three days of folding.', 'Organic', '--t3', 'names the brand'],
      ['example.tinbake', 'YouTube', 402000, 2.6, 'Five traybakes from one batch of batter.', 'Campaign', '--t1', 'discount code']
    ].map(function (p) { return { h: p[0], plat: p[1], views: p[2], x: p[3], cap: p[4], tier: p[5], tc: p[6], why: p[7] }; });
    var plat = 'All', sort = 'views', host = $('k23-plat'), chips = [];
    ['All', 'Instagram', 'TikTok', 'YouTube'].forEach(function (s) {
      var c = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(s === plat) }, host);
      if (s !== 'All') { var d = el('i', { class: 'sw dot' }, c); d.style.background = 'var(' + PC[s] + ')'; }
      c.appendChild(document.createTextNode(s));
      c.addEventListener('click', function () { plat = s; chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); }); draw(); });
      chips.push(c);
    });
    seg($('k23-sort'), [{ id: 'views', label: 'Most views' }, { id: 'x', label: 'Furthest above normal' }], sort, function (v) { sort = v; draw(); });
    function draw() {
      var out = $('k23-out'); out.replaceChildren();
      posts.filter(function (p) { return plat === 'All' || p.plat === plat; }).sort(function (a, b) { return b[sort] - a[sort]; }).forEach(function (p) {
        var c = el('article', { class: 'pc' }, out), th = el('div', { class: 'th' }, c);
        var v = el('div', { class: 'v' }, th, fk(p.views)); el('small', null, v, 'views');
        var pp = el('span', { class: 'pill' }, th); pp.style.background = '#fff'; var d = el('i', { class: 'sw dot' }, pp); d.style.background = 'var(' + PC[p.plat] + ')'; pp.appendChild(document.createTextNode(p.plat));
        var bd = el('div', { class: 'bd' }, c);
        el('span', { class: 'x' }, bd, p.x + "× this creator's normal");
        el('div', { class: 'h' }, bd, '@' + p.h);
        el('p', { class: 'cap' }, bd, p.cap);
        var t = el('span', { class: 'pill' }, bd); t.style.alignSelf = 'flex-start'; var s = el('i', { class: 'sw' }, t); s.style.background = 'var(' + p.tc + ')'; t.appendChild(document.createTextNode(p.tier));
        el('div', { class: 'why' }, bd, 'On the page because of: ' + p.why);
        el('div', { class: 'go' }, bd, 'Open the post ↗');
      });
    }
    draw();
  })();

  /* render and re-render on resize */
  function renderAll() { hideTip(); renders.forEach(function (f) { f(); }); }
  var lastW = 0, timer = null;
  renderAll(); lastW = innerWidth;
  addEventListener('resize', function () {
    if (innerWidth === lastW) return;
    lastW = innerWidth; clearTimeout(timer); timer = setTimeout(renderAll, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderAll);
})();
