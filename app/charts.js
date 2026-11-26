// Small SVG chart helpers, drawn from the site's own data files. No library, no network:
// each function returns an SVG string the views drop into the page.

const NS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// A "nice" axis ceiling: round up to the next step of 1 / 1.25 / 1.5 / 2 / 2.5 / 3 / 4 / 5 / 7.5 × 10^n.
function niceCeil(v) {
  if (v <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(v));
  const n = v / pow;
  const steps = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10];
  const step = steps.find((s) => n <= s) ?? 10;
  return step * pow;
}

function ticks(max, count = 4) {
  const out = [];
  for (let i = 0; i <= count; i++) out.push((max / count) * i);
  return out;
}

// Vertical bar chart for [x, y] pairs. opts: { width, height, yFormat, xEvery, color, label }
export function barChart(points, opts = {}) {
  const width = opts.width ?? 720;
  const height = opts.height ?? 300;
  const padL = 58, padR = 10, padT = 14, padB = 30;
  const iw = width - padL - padR, ih = height - padT - padB;
  const max = niceCeil(Math.max(...points.map((p) => p[1])) * 1.05);
  const fmt = opts.yFormat ?? ((v) => String(Math.round(v)));
  const bw = iw / points.length;
  let s = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label ?? 'Bar chart')}">`;
  for (const t of ticks(max)) {
    const y = padT + ih - (t / max) * ih;
    s += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" class="grid"/>`;
    s += `<text x="${padL - 6}" y="${y + 4}" class="tick" text-anchor="end">${esc(fmt(t))}</text>`;
  }
  points.forEach(([x, y], i) => {
    const bh = (y / max) * ih;
    const bx = padL + i * bw + bw * 0.14;
    s += `<rect x="${bx.toFixed(1)}" y="${(padT + ih - bh).toFixed(1)}" width="${(bw * 0.72).toFixed(1)}" height="${bh.toFixed(1)}" class="bar"><title>${esc(x)}: ${esc(fmt(y))}</title></rect>`;
    const every = opts.xEvery ?? Math.ceil(points.length / 8);
    if (i % every === 0 || i === points.length - 1) {
      s += `<text x="${(padL + i * bw + bw / 2).toFixed(1)}" y="${height - 8}" class="tick" text-anchor="middle">${esc(x)}</text>`;
    }
  });
  s += '</svg>';
  return s;
}

// Line chart for [x, y] pairs, with optional zero baseline handling for negative values.
// opts.floor sets a non-zero axis floor for series whose variation a zero baseline would
// flatten (life expectancy, say); the headroom above the data is then measured from the floor.
export function lineChart(points, opts = {}) {
  const width = opts.width ?? 720;
  const height = opts.height ?? 300;
  const padL = 58, padR = 12, padT = 14, padB = 30;
  const iw = width - padL - padR, ih = height - padT - padB;
  const ys = points.map((p) => p[1]);
  let lo = opts.floor ?? Math.min(0, ...ys);
  let hi = opts.floor != null
    ? lo + niceCeil((Math.max(...ys) - lo) * 1.08)
    : niceCeil(Math.max(...ys) * 1.08);
  if (lo < 0) lo = -niceCeil(-lo * 1.2);
  const fmt = opts.yFormat ?? ((v) => String(Math.round(v)));
  const xs = points.map((p) => p[0]);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  const X = (x) => padL + ((x - xMin) / (xMax - xMin)) * iw;
  const Y = (y) => padT + ih - ((y - lo) / (hi - lo)) * ih;
  let s = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label ?? 'Line chart')}">`;
  for (const t of ticks(hi - lo)) {
    const v = lo + t;
    const y = Y(v);
    s += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" class="${v === 0 ? 'zero' : 'grid'}"/>`;
    s += `<text x="${padL - 6}" y="${y + 4}" class="tick" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  // X labels: every `step`-th point plus the last one — but if the last label would sit on
  // top of its neighbour (dense final years), drop the neighbour instead of overprinting.
  const step = Math.max(1, Math.round(points.length / 7));
  const labelIdx = points.map((_, i) => i).filter((i) => i % step === 0);
  const last = points.length - 1;
  if (labelIdx[labelIdx.length - 1] !== last) {
    while (labelIdx.length && X(points[last][0]) - X(points[labelIdx[labelIdx.length - 1]][0]) < 36) labelIdx.pop();
    labelIdx.push(last);
  }
  for (const i of labelIdx) {
    s += `<text x="${X(points[i][0]).toFixed(1)}" y="${height - 8}" class="tick" text-anchor="middle">${esc(points[i][0])}</text>`;
  }
  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
  s += `<path d="${path}" class="line" fill="none"/>`;
  for (const [x, y] of points) {
    s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="2.6" class="dot"><title>${esc(x)}: ${esc(fmt(y))}</title></circle>`;
  }
  s += '</svg>';
  return s;
}

// Horizontal share bars for [{ name, share }] rows, share in percent of the whole.
export function shareBars(rows, opts = {}) {
  const max = Math.max(...rows.map((r) => r.share));
  let s = '<div class="sharebars">';
  for (const r of rows) {
    const w = Math.max(1.5, (r.share / max) * 100);
    s += `<div class="sharebar"><span class="sharebar-name">${esc(r.name)}</span>` +
      `<span class="sharebar-track"><span class="sharebar-fill" style="width:${w.toFixed(1)}%"></span></span>` +
      `<span class="sharebar-value">${esc(opts.format ? opts.format(r.share) : `${r.share}%`)}</span></div>`;
  }
  s += '</div>';
  return s;
}

export { NS };
