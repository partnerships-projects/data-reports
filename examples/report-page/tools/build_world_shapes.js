// Builds world-countries.js: country shapes for a world view and a Europe view, already projected.
// Source: the public world-atlas package (Natural Earth shapes, public domain).
//
// Run it outside the repo, in a folder that has the four packages:
//   npm install world-atlas d3-geo topojson-client topojson-simplify
//   NODE_PATH=[that folder]/node_modules node build_world_shapes.js [out file] [share of points kept for Europe, default 0.12]
//
// Another region (Latin America, Asia): copy the Europe block below with that region's countries,
// corner points and projection, add it to the object written at the end, and add a view for it
// to the block's data (`views`) on the page.
const fs = require('fs'), path = require('path');
const topo = require('topojson-client'), simp = require('topojson-simplify'), geo = require('d3-geo');
const out = process.argv[2], W = 975;
const RENAME = { 'United States of America': 'United States', 'Bosnia and Herz.': 'Bosnia and Herzegovina', 'Central African Rep.': 'Central African Republic',
  'Dem. Rep. Congo': 'DR Congo', 'Dominican Rep.': 'Dominican Republic', 'Eq. Guinea': 'Equatorial Guinea', 'Falkland Is.': 'Falkland Islands',
  'N. Cyprus': 'Northern Cyprus', 'S. Sudan': 'South Sudan', 'Solomon Is.': 'Solomon Islands', 'W. Sahara': 'Western Sahara', 'eSwatini': 'Eswatini',
  'Macedonia': 'North Macedonia', 'Faeroe Is.': 'Faroe Islands', 'Åland': 'Åland Islands' };
const DROP = ['Antarctica', 'Fr. S. Antarctic Lands'];
const EUROPE = ['Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France',
  'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland', 'Italy', 'Kosovo', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta', 'Moldova', 'Monaco', 'Montenegro', 'Netherlands',
  'North Macedonia', 'Norway', 'Poland', 'Portugal', 'Romania', 'Russia', 'San Marino', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine', 'United Kingdom'];
const nm = (f) => RENAME[f.properties.name] || f.properties.name;
const feats = (file, tol) => {
  let w = JSON.parse(fs.readFileSync(require.resolve('world-atlas/' + file), 'utf8'));
  if (tol) { const ps = simp.presimplify(w); w = simp.simplify(ps, simp.quantile(ps, tol)); }
  return topo.feature(w, w.objects.countries).features.filter((f) => !DROP.includes(f.properties.name));
};
const round = (d, n) => d.replace(/-?\d+\.\d+/g, (x) => String(+(+x).toFixed(n))).replace(/([ML])(-?\d+,-?\d+)(?:L\2)+(?=[LZM]|$)/g, '$1$2').replace(/L(-?\d+,-?\d+)(?=L\1(?:[LZM]|$))/g, '');

// World: Equal Earth, every country but Antarctica
const wf = feats('countries-110m.json', 0);
const wp = geo.geoEqualEarth().rotate([-11, 0]);
wp.fitWidth(W, { type: 'FeatureCollection', features: wf });
const wb = geo.geoPath(wp).bounds({ type: 'FeatureCollection', features: wf });
const WH = Math.ceil(wb[1][1]);
const world = wf.map((f) => ({ name: nm(f), d: round(geo.geoPath(wp)(f) || '', 0) })).filter((s) => s.d);

// Europe: a conic view from Iceland to the Urals; neighbours are kept as context
const ef = feats('countries-50m.json', +process.argv[3] || 0.12);
const box = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[-24.5, 63.5], [-10, 36], [10, 34.7], [35, 34.7], [50, 44], [52, 60], [40, 68], [26, 71.2], [5, 62], [-11, 52]] } };
const ep = geo.geoConicConformal().parallels([40, 62]).rotate([-13, 0]).center([0, 52]);
ep.fitWidth(W, box);
const eb = geo.geoPath(ep).bounds(box), EH = Math.ceil(eb[1][1] - eb[0][1]);
ep.translate([ep.translate()[0], ep.translate()[1] - eb[0][1]]).clipExtent([[0, 0], [W, EH]]);
const europe = ef.map((f) => { const n = nm(f), d = round(geo.geoPath(ep)(f) || '', 0); return EUROPE.includes(n) ? { name: n, d } : { name: n, d, ctx: 1 }; }).filter((s) => s.d && (!s.ctx || /L/.test(s.d)));

const js = '/* The shapes of the world\'s countries for the map, in two views: the world (' + W + ' by ' + WH + ') and Europe (' + W + ' by ' + EH + '). ' +
  'Made from the public world-atlas map package (Natural Earth shapes, public domain), simplified. Only needed when a report has a world or Europe map. ' +
  'In the Europe view, ctx marks a neighbour that is drawn as background and not counted. */\n' +
  'window.WORLD_MAP = ' + JSON.stringify({ world: { box: [W, WH], shapes: world }, europe: { box: [W, EH], shapes: europe } }) + ';\n';
fs.writeFileSync(out, js);
console.log('world', world.length, 'shapes, box', W, WH, '| europe', europe.length, 'shapes (' + europe.filter((s) => !s.ctx).length + ' in Europe), box', W, EH, '| file', Math.round(js.length / 1024) + ' KB');
console.log('europe members missing a shape:', EUROPE.filter((n) => !europe.some((s) => s.name === n && !s.ctx)).join(', ') || 'none');
console.log('europe context:', europe.filter((s) => s.ctx).map((s) => s.name).join(', '));
console.log('world names with a dot:', world.filter((s) => /\./.test(s.name)).map((s) => s.name).join(', ') || 'none');
