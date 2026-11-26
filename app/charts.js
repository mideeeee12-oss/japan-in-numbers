// Japan in Numbers — the charts, drawn as inline SVG from data.js:
// a population line over a century and annual series bars.

const JNCharts = (() => {
  // A labelled line chart for a [year, value] series.
  function lineChart(series, { width = 640, height = 300, unit = '', color = '#1f2a5a', min = null, max = null } = {}) {
    const padL = 44, padR = 14, padT = 16, padB = 28;
    const values = series.map(p => p[1]);
    const lo = min ?? Math.floor(Math.min(...values) * 0.92);
    const hi = max ?? Math.ceil(Math.max(...values) * 1.03);
    const x0 = series[0][0], x1 = series[series.length - 1][0];
    const X = yr => padL + ((yr - x0) / (x1 - x0)) * (width - padL - padR);
    const Y = v => padT + (1 - (v - lo) / (hi - lo)) * (height - padT - padB);
    const pts = series.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    const grid = [0, 0.5, 1].map(f => {
      const v = lo + (hi - lo) * f;
      const y = Y(v);
      return `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" class="grid"/><text x="${padL - 7}" y="${y + 4}" class="axis num-l">${Math.round(v)}${unit}</text>`;
    }).join('');
    const dots = series.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.2" fill="${color}"><title>${p[0]}: ${p[1]}${unit}</title></circle>`).join('');
    const labelPts = series.filter((_, i) => i % Math.ceil(series.length / 6) === 0 || i === series.length - 1);
    if (labelPts.length > 1) {
      const lastPt = labelPts[labelPts.length - 1];
      const prevPt = labelPts[labelPts.length - 2];
      if (X(lastPt[0]) - X(prevPt[0]) < 46) labelPts.splice(labelPts.length - 2, 1);
    }
    const labels = labelPts
      .map(p => `<text x="${X(p[0])}" y="${height - 8}" class="axis num-c">${p[0]}</text>`).join('');
    return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart">
      ${grid}<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.4"/>${dots}${labels}
    </svg>`;
  }

  // Horizontal share bars for grouped figures.
  function shareBars(groups) {
    return groups.map(g => `
      <div class="share-row">
        <span class="share-label">${g.label}</span>
        <div class="share-track"><div class="share-fill" style="width:${g.share}%;background:${g.color}"></div></div>
        <span class="share-val">${g.millions.toFixed(1)} M · ${g.share}%</span>
      </div>`).join('');
  }

  // Vertical bars for a short annual series (CPI, unemployment).
  function barSeries(series, { color = '#c73e2c', unit = '%' } = {}) {
    const max = Math.max(...series.map(p => p[1]), 0);
    const min = Math.min(...series.map(p => p[1]), 0);
    const range = max - min || 1;
    return `<div class="bars">${series.map(([yr, v]) => {
      const h = 18 + ((v - min) / range) * 82;
      return `<div class="bar-col"><span class="bar-val">${v}${unit}</span><div class="bar-block" style="height:${h}%;background:${color}" title="${yr}: ${v}${unit}"></div><span class="bar-yr">${yr}</span></div>`;
    }).join('')}</div>`;
  }

  return { lineChart, shareBars, barSeries };
})();
