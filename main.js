// Jimon Lab — 資産推移グラフ(外部ライブラリなし)
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  function man(yen) { return Math.round(yen / 10000).toLocaleString('ja-JP') + '万'; }

  // rows: [{year, total, dividend}] 年の昇順でなくてもよい
  function renderAssetChart(target, rows) {
    try {
      if (!target) return;
      if (!rows || !rows.length) throw new Error('no data');
      rows.forEach(function (r) { if (!isFinite(r.year) || !isFinite(r.total) || (r.dividend != null && !isFinite(r.dividend))) throw new Error('bad row'); });
      rows = rows.slice().sort(function (a, b) { return a.year - b.year; });
      var W = Math.max(300, Math.min(640, Math.round(target.clientWidth || 640))), L = 56, R = 20, n = rows.length, pw = W - L - R;
      var y0 = rows[0].year, span = rows[n - 1].year - y0;
      var x = function (i) { return L + (span === 0 ? pw / 2 : (pw * (rows[i].year - y0)) / span); };
      function nice(v) { var st = Math.pow(10, Math.floor(Math.log10(v || 1))); return Math.ceil((v * 1.15) / st) * st || st; }
      // 上段: 資産総額(折れ線) 下段: 年間配当(棒)。目盛りはそれぞれ別
      var P1 = { t: 24, h: 170, top: nice(Math.max.apply(null, rows.map(function (r) { return r.total; }))) };
      var P2 = { t: 238, h: 80, top: nice(Math.max.apply(null, rows.map(function (r) { return r.dividend || 0; }))) };
      var H = P2.t + P2.h + 30;
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': '資産総額と年間配当の推移(年ごと)' });
      function axis(P, ticks, title) {
        svg.appendChild(el('text', { x: L, y: P.t - 10, 'font-size': 12, 'font-weight': 700, fill: '#5A6680' }, title));
        for (var g = 0; g <= ticks; g++) {
          var gv = (P.top * g) / ticks, gy = P.t + P.h - (P.h * gv) / P.top;
          svg.appendChild(el('line', { x1: L, x2: W - R, y1: gy, y2: gy, stroke: '#e3e8ee' }));
          svg.appendChild(el('text', { x: L - 6, y: gy + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#7A869E' }, man(gv)));
        }
        return function (v) { return P.t + P.h - (P.h * v) / P.top; };
      }
      var y1 = axis(P1, 4, '資産総額');
      if (n > 1) {
        var d = rows.map(function (r, i) { return (i ? 'L' : 'M') + x(i) + ' ' + y1(r.total); }).join(' ');
        svg.appendChild(el('path', { d: d, fill: 'none', stroke: '#2BB3A3', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      }
      rows.forEach(function (r, i) {
        svg.appendChild(el('circle', { cx: x(i), cy: y1(r.total), r: 5, fill: '#fff', stroke: '#2BB3A3', 'stroke-width': 3 }));
        if (W < 480 && n > 4 && i !== 0 && i !== n - 1 && i % 2) return; // 狭い画面ではラベルを間引く
        svg.appendChild(el('text', { x: x(i), y: y1(r.total) - 12, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#1E2A4A' }, man(r.total)));
      });
      var y2 = axis(P2, 2, '年間配当');
      var bw = Math.max(6, Math.min(28, pw / (span + 1) / 2.2));
      rows.forEach(function (r, i) {
        svg.appendChild(el('text', { x: x(i), y: H - 8, 'text-anchor': 'middle', 'font-size': 12, fill: '#5A6680' }, String(r.year).slice(n > 5 && W < 480 ? 2 : 0)));
        if (r.dividend == null) return;
        var yy = y2(r.dividend);
        svg.appendChild(el('rect', { x: x(i) - bw / 2, y: yy, width: bw, height: P2.t + P2.h - yy, rx: 3, fill: '#F5B25C' }));
        svg.appendChild(el('text', { x: x(i), y: yy - 5, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#1E2A4A' }, man(r.dividend)));
      });
      target.textContent = '';
      target.appendChild(svg);
    } catch (e) {
      if (target) target.innerHTML = '<p class="chart-error">グラフを表示できませんでした(最新の金額は上をご覧ください)</p>';
    }
  }

  window.renderAssetChart = renderAssetChart;
  document.addEventListener('DOMContentLoaded', function () {
    var box = document.getElementById('asset-chart');
    if (box) renderAssetChart(box, window.ASSET_HISTORY);
  });
})();
