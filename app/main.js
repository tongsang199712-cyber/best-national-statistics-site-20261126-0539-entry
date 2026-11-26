// A national statistics site on hash routes. The data is in data.js, the pages in views.js,
// the charts in charts.js — the site needs no network and no build step.
//
//   #/                 overview          #/economy          GDP chart
//   #/population       population        #/economy/jobs     unemployment chart
//   #/society          society & health  #/economy/prices   inflation chart
//   #/states           states explorer   #/state/<CODE>     one state
//   #/sources          sources & methods
import { STATES } from './data.js';
import * as views from './views.js';

const app = document.getElementById('app');
const commas = (n) => n.toLocaleString('en-US');
const TOTAL_POP = STATES.reduce((a, s) => a + s.population, 0);

const TITLES = {
  '': 'The United States, in numbers',
  population: 'Population',
  economy: 'Economy',
  society: 'Society & health',
  states: 'States explorer',
  sources: 'Sources & methods',
};

function route() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  let html;
  let title = 'National Statistics';
  if (parts.length === 0) {
    html = views.overview();
    title = TITLES[''];
  } else if (parts[0] === 'population') {
    html = views.population();
    title = TITLES.population;
  } else if (parts[0] === 'economy') {
    const tab = parts[1] === 'jobs' ? 'jobs' : parts[1] === 'prices' ? 'prices' : 'gdp';
    html = views.economy(tab);
    title = TITLES.economy;
  } else if (parts[0] === 'society') {
    html = views.society();
    title = TITLES.society;
  } else if (parts[0] === 'states') {
    html = views.states();
    title = TITLES.states;
  } else if (parts[0] === 'state' && parts[1]) {
    html = views.stateDetail(parts[1].toUpperCase()) ?? views.notFound(location.hash);
    const st = STATES.find((s) => s.code === parts[1].toUpperCase());
    title = st ? st.name : 'Not found';
  } else if (parts[0] === 'sources') {
    html = views.sources();
    title = TITLES.sources;
  } else {
    html = views.notFound(location.hash);
  }
  document.title = `${title} · U.S. National Statistics`;
  app.innerHTML = html;
  markActiveNav(parts[0] ?? '');
  if (parts[0] === 'states') wireStatesTable();
  window.scrollTo(0, 0);
}

function markActiveNav(section) {
  document.querySelectorAll('nav.main-nav a').forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '').split('/')[0];
    a.classList.toggle('active', target === (section ?? ''));
  });
}

// --- States explorer: search filter + sortable columns ---------------------

let stateQuery = '';
let sortKey = 'population';
let sortDir = -1;

function wireStatesTable() {
  const input = document.getElementById('state-search');
  const tbody = document.querySelector('#states-table tbody');
  const count = document.getElementById('state-count');
  if (!input || !tbody) return;
  input.value = stateQuery;

  const render = () => {
    const q = stateQuery.trim().toLowerCase();
    let rows = STATES.filter((s) => !q || s.name.toLowerCase().includes(q) || s.capital.toLowerCase().includes(q));
    rows = [...rows].sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb));
      return cmp * sortDir;
    });
    tbody.innerHTML = rows.map((s) => `
      <tr>
        <td><a href="#/state/${s.code}">${s.name}</a></td>
        <td>${s.capital}</td>
        <td class="num">${commas(s.population)}</td>
        <td class="num">${((s.population / TOTAL_POP) * 100).toFixed(2)}%</td>
        <td class="num">$${commas(s.income)}</td>
      </tr>`).join('');
    count.textContent = q
      ? `${rows.length} of ${STATES.length} states match “${stateQuery.trim()}”.`
      : `${STATES.length} states and districts, sorted by ${sortKey === 'population' ? 'population' : sortKey}. Click a state for its page.`;
    document.querySelectorAll('#states-table th').forEach((th) => {
      th.classList.toggle('sorted', th.dataset.key === sortKey);
      th.dataset.dir = th.dataset.key === sortKey ? (sortDir === 1 ? 'asc' : 'desc') : '';
    });
  };

  input.addEventListener('input', () => { stateQuery = input.value; render(); });
  document.querySelectorAll('#states-table th').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      if (key === sortKey) sortDir *= -1;
      else { sortKey = key; sortDir = key === 'name' || key === 'capital' ? 1 : -1; }
      render();
    });
  });
  render();
}

window.addEventListener('hashchange', route);
route();
