// Japan in Numbers — the five pages: overview, population, economy,
// society, and the sources behind every figure.

const JNViews = (() => {
  const D = JNData;
  const { lineChart, shareBars, barSeries } = JNCharts;

  function indicatorCards(list) {
    return `<section class="cards">${list.map(i => `
      <div class="card"><span class="card-label">${i.label}</span><strong>${i.value}</strong>
      <span class="card-note">${i.note}</span><span class="card-src">${i.source}</span></div>`).join('')}</section>`;
  }

  function overview() {
    const top5 = [...D.PREFECTURES].sort((a, b) => b.population - a.population).slice(0, 5);
    return `
    <section class="page-head"><h2>Japan at a glance</h2><span class="asof">Latest published figures, November 2026</span></section>
    ${indicatorCards(D.INDICATORS)}
    <section class="grid-2">
      <div class="panel">
        <h3>Population since 1920</h3>
        ${lineChart(D.POPULATION_TREND, { unit: ' M' })}
        <p class="fineprint">Census counts to 2020 and the October 2024 estimate. The population peaked in 2008 at 128.1 million and has fallen every year since. Source: Statistics Bureau, Census &amp; Population Estimates.</p>
      </div>
      <div class="panel">
        <h3>Who lives here — by age</h3>
        ${shareBars(D.AGE_GROUPS)}
        <p class="fineprint">October 2024. Nearly three in ten people are 65 or over — the highest share of any country. Groups sum to 123.9 M on rounding. Source: Statistics Bureau, Population Estimates 2024.</p>
        <h3 class="sub">Largest prefectures</h3>
        <table class="mini">
          <tbody>${top5.map((p, i) => `<tr><td>${i + 1}. ${p.name}</td><td class="num">${(p.population / 1e6).toFixed(2)} M</td></tr>`).join('')}</tbody>
        </table>
        <p class="fineprint">2020 Census. Tokyo alone holds 11% of the country. <a href="#/population">All prefectures →</a></p>
      </div>
    </section>`;
  }

  function population(state) {
    const series = state.zoom ? D.POPULATION_TREND.filter(p => p[0] >= 1990) : D.POPULATION_TREND;
    return `
    <section class="page-head"><h2>Population</h2>
      <div class="chips" role="group" aria-label="Chart range">
        <button data-zoom="full" class="${!state.zoom ? 'on' : ''}">1920 – 2024</button>
        <button data-zoom="recent" class="${state.zoom ? 'on' : ''}">1990 – 2024</button>
      </div>
    </section>
    <section class="panel">
      <h3>A century of growth, then decline</h3>
      ${lineChart(series, { unit: ' M' })}
      <p>Japan counted 56.0 million people in its first modern census in 1920. Post-war growth carried the total past 100 million in 1967 and to a peak of 128.1 million in 2008. The October 2024 estimate is 123.8 million — 4.3 million below the peak, with the fall steepening: 898,000 in the last year alone.</p>
      <p class="fineprint">Source: Statistics Bureau, Population Census (1920–2020) and Population Estimates (2024).</p>
    </section>
    <section class="grid-2">
      <div class="panel">
        <h3>Births, deaths and the natural balance</h3>
        <table class="data">
          <thead><tr><th></th><th class="num">2023</th><th class="num">2024</th></tr></thead>
          <tbody>${D.VITAL.map(v => `<tr><td>${v.label}</td><td class="num">${v.y2023}</td><td class="num">${v.y2024}</td></tr>`).join('')}</tbody>
        </table>
        <p class="fineprint">Deaths have outnumbered births every year since 2007. The 2024 fertility rate of 1.15 is among the lowest recorded anywhere. Source: MHLW, Vital Statistics.</p>
      </div>
      <div class="panel">
        <h3>An ageing country</h3>
        ${shareBars(D.AGE_GROUPS)}
        <p>The median age is about 50. One worker-age adult now supports a far larger retired generation than in 1970, when the 65+ share was 7.1%. The working-age group (15–64) shrank by about 840,000 in the year to October 2024.</p>
        <p class="fineprint">Source: Statistics Bureau, Population Estimates 2024.</p>
      </div>
    </section>
    <section class="panel">
      <h3>Prefectures — largest and smallest</h3>
      <p class="lede-sm">The 2020 Census counted people in all 47 prefectures. Click a column heading to sort the thirteen shown here.</p>
      <table class="data" id="pref-table">
        <thead><tr>
          <th><button class="sort" data-sort="name">Prefecture</button></th>
          <th><button class="sort" data-sort="capital">Capital</button></th>
          <th class="num"><button class="sort" data-sort="population">Population (2020)</button></th>
          <th class="num">Share of Japan</th>
        </tr></thead>
        <tbody></tbody>
      </table>
      <p class="fineprint">Tokyo, the largest, has 25 times the people of Tottori, the smallest. Source: Statistics Bureau, Population Census 2020.</p>
    </section>`;
  }

  function bindPopulation(root, state, rerender) {
    root.querySelectorAll('[data-zoom]').forEach(btn => {
      btn.addEventListener('click', () => { state.zoom = btn.dataset.zoom === 'recent'; rerender(); });
    });
    const tbody = root.querySelector('#pref-table tbody');
    const total = 126146099; // 2020 Census national total
    function draw() {
      const rows = [...D.PREFECTURES].sort((a, b) => {
        const k = state.sortKey;
        return k === 'population' ? state.sortDir * (a.population - b.population) : state.sortDir * String(a[k]).localeCompare(String(b[k]));
      });
      tbody.innerHTML = rows.map(p => `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.population.toLocaleString('en-US')}</td><td class="num">${(p.population / total * 100).toFixed(1)}%</td></tr>`).join('');
    }
    root.querySelectorAll('[data-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.sort;
        if (state.sortKey === k) state.sortDir *= -1;
        else { state.sortKey = k; state.sortDir = k === 'population' ? -1 : 1; }
        draw();
      });
    });
    draw();
  }

  function economy(state) {
    const isCpi = state.chart !== 'unemployment';
    return `
    <section class="page-head"><h2>Economy</h2></section>
    ${indicatorCards(D.ECONOMY_CARDS)}
    <section class="panel">
      <h3>${isCpi ? 'Consumer prices — annual change' : 'Unemployment rate — annual average'}</h3>
      <div class="chips" role="group" aria-label="Choose series">
        <button data-chart="cpi" class="${isCpi ? 'on' : ''}">Prices (CPI)</button>
        <button data-chart="unemployment" class="${!isCpi ? 'on' : ''}">Unemployment</button>
      </div>
      ${barSeries(isCpi ? D.CPI_SERIES : D.UNEMPLOYMENT_SERIES, { color: isCpi ? '#c73e2c' : '#1f2a5a' })}
      <p>${isCpi
        ? 'After a quarter-century of flat prices, inflation returned in 2022 on energy and food costs and peaked at 3.2% in 2023. The Bank of Japan ended negative interest rates in March 2024.'
        : 'Unemployment barely moved through the pandemic — a peak of 2.8% — and eased back to 2.5% in 2024, among the lowest rates in the OECD. Employers report chronic labour shortages, especially in care, construction and hospitality.'}</p>
      <p class="fineprint">Source: Statistics Bureau, Consumer Price Index and Labour Force Survey, annual averages.</p>
    </section>
    <section class="panel">
      <h3>Reading the trade figures</h3>
      <p>Exports reached a record ¥104.9 trillion in 2024 on cars, machinery and semiconductors, but imports of ¥112.4 trillion — energy above all — left a goods trade deficit of ¥7.5 trillion, the fourth in a row. Tourism runs the other way: 36.87 million visitors spent a record amount in Japan in 2024, making travel one of the country’s largest export earners.</p>
      <p class="fineprint">Sources: Ministry of Finance, Trade Statistics 2024; JNTO, Visitor Arrivals 2024.</p>
    </section>`;
  }

  function bindEconomy(root, state, rerender) {
    root.querySelectorAll('[data-chart]').forEach(btn => {
      btn.addEventListener('click', () => { state.chart = btn.dataset.chart; rerender(); });
    });
  }

  function society() {
    return `
    <section class="page-head"><h2>Society</h2></section>
    ${indicatorCards(D.SOCIETY)}
    <section class="grid-2">
      <div class="panel">
        <h3>Households are shrinking</h3>
        <p>The 2020 Census counted 55.70 million households — and 38.0% of them are a single person living alone, the largest household type in the country. The average household now has 2.21 people, down from 3.41 in 1970. In Tokyo, more than half of households are one person.</p>
        <p class="fineprint">Source: Statistics Bureau, Population Census 2020.</p>
      </div>
      <div class="panel">
        <h3>Long lives</h3>
        <p>A girl born in 2023 can expect to live 87.14 years, a boy 81.09 — among the longest lives on earth. 95,119 people were aged 100 or over in September 2024, and 88% of them are women. Longevity is the backdrop to everything else on this site: the pension system, the care workforce and the 29.3% aged 65+.</p>
        <p class="fineprint">Sources: MHLW, Abridged Life Tables 2023 and Centenarian Survey 2024.</p>
      </div>
    </section>
    <section class="panel">
      <h3>A more international Japan</h3>
      <p>Foreign residents reached 3.77 million at the end of 2024 — 3.0% of everyone living in Japan, and the highest number ever recorded. The largest communities are from China (873,000), Vietnam (634,000) and South Korea (409,000); the fastest growth is among workers from Nepal, Indonesia and Myanmar. Foreign workers staff much of the convenience-store, care and factory workforce, and the resident count has risen every year since 2021.</p>
      <p class="fineprint">Source: Immigration Services Agency, residency statistics, end of 2024.</p>
    </section>`;
  }

  function sources() {
    return `
    <section class="page-head"><h2>Sources &amp; methods</h2></section>
    <p class="lede">Every figure on this site comes from a published official series. This page names each one, what it is used for, and how to read it. Figures are reproduced as published; where a page rounds (123.8 M), the source series holds the exact count.</p>
    <section class="panel">
      <table class="data">
        <thead><tr><th>Series</th><th>Publisher</th><th>Used for</th><th>Notes</th></tr></thead>
        <tbody>${D.SOURCES.map(s => `<tr><td><strong>${s.series}</strong></td><td>${s.publisher}</td><td>${s.used}</td><td>${s.note}</td></tr>`).join('')}</tbody>
      </table>
    </section>
    <section class="panel">
      <h3>How to cite a figure from this site</h3>
      <p>Name the series, the publisher and the year — for example: “Population of Japan, 123.8 million (Statistics Bureau, Population Estimates, October 2024).” Estimates are revised as new benchmarks arrive; the census, taken every five years, is the anchor every other series is adjusted to.</p>
    </section>`;
  }

  return { overview, population, bindPopulation, economy, bindEconomy, society, sources };
})();
