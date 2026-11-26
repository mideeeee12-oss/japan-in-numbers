// Japan in Numbers — the router. One shell page, five views reached by
// links in the header; each view renders from data.js and binds its own
// controls (chart range, series switch, table sorting).

(() => {
  const state = { zoom: false, chart: 'cpi', sortKey: 'population', sortDir: -1 };
  const viewEl = document.getElementById('view');

  const ROUTES = {
    '/': { render: () => JNViews.overview(), bind: () => {}, nav: 'overview' },
    '/population': { render: s => JNViews.population(s), bind: (root, s, again) => JNViews.bindPopulation(root, s, again), nav: 'population' },
    '/economy': { render: s => JNViews.economy(s), bind: (root, s, again) => JNViews.bindEconomy(root, s, again), nav: 'economy' },
    '/society': { render: () => JNViews.society(), bind: () => {}, nav: 'society' },
    '/sources': { render: () => JNViews.sources(), bind: () => {}, nav: 'sources' },
  };

  function currentPath() {
    const hash = location.hash.replace(/^#/, '');
    return ROUTES[hash] ? hash : '/';
  }

  function render() {
    const route = ROUTES[currentPath()];
    viewEl.innerHTML = route.render(state);
    document.querySelectorAll('nav a').forEach(a => {
      a.classList.toggle('on', a.dataset.nav === route.nav);
    });
    route.bind(viewEl, state, render);
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  render();
})();
