// HTML for each page of the site, built from data.js. Every value is escaped before it goes into the page.
import {
  HEADLINE, POPULATION_CENSUS, VITAL_2023, AGE_GROUPS, GDP_SERIES, UNEMPLOYMENT_SERIES,
  INFLATION_SERIES, EMPLOYMENT_SECTORS, LIFE_EXPECTANCY_SERIES, EDUCATION, INCOME_SERIES,
  SOCIETY, STATES, SOURCES,
} from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const commas = (n) => n.toLocaleString('en-US');
const millions = (n) => `${(n / 1e6).toFixed(1)}M`;
// Axis ticks land on fractions (2.5, 7.5): show the decimal instead of rounding it away.
const tickNum = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

function kpiCards() {
  return `<div class="kpis">${HEADLINE.map((h) => `
    <article class="kpi">
      <p class="kpi-label">${esc(h.label)}</p>
      <p class="kpi-value">${esc(h.value)}</p>
      <p class="kpi-unit">${esc(h.unit)}</p>
      <p class="kpi-note">${esc(h.note)} · ${esc(h.source)}</p>
    </article>`).join('')}
  </div>`;
}

function sectionLinks() {
  const items = [
    ['#/population', 'Population', 'Every census since 1790, births and deaths, the age structure of the country.'],
    ['#/economy', 'Economy', 'GDP, jobs and prices — three charts you can switch between, plus who works where.'],
    ['#/society', 'Society & health', 'Life expectancy, education, income, poverty and housing in one place.'],
    ['#/states', 'States explorer', 'All 50 states and DC: search the table, sort it, open any state for its own page.'],
    ['#/sources', 'Sources & methods', 'Where every figure comes from, and what to watch for when you read it.'],
  ];
  return `<div class="cards">${items.map(([href, title, blurb]) => `
    <a class="card" href="${href}"><h3>${esc(title)}</h3><p>${esc(blurb)}</p><span class="card-go">Open →</span></a>`).join('')}
  </div>`;
}

export function overview() {
  const recent = POPULATION_CENSUS.slice(-9);
  return `
  <section class="hero">
    <h1>The United States, in numbers</h1>
    <p class="lede">The country's official statistics — population, economy, health and society —
    collected from the federal agencies that publish them, with the source and the year on every figure.
    No tracking, no sign-up: pick a section and explore.</p>
  </section>
  ${kpiCards()}
  <section>
    <h2>Population growth, 1950 to today</h2>
    <p>The resident population at each decennial census, and the latest estimate. The United States has
    added roughly 9 to 28 million people every decade since 1950.</p>
    ${barChart(recent, { yFormat: millions, xEvery: 1, label: 'Population by census year' })}
    <p class="fig-note">Figure: U.S. Census Bureau, decennial censuses 1950–2020 and the 2024 population estimate.
    Full series back to 1790 on the <a href="#/population">Population page</a>.</p>
  </section>
  <section>
    <h2>Explore the statistics</h2>
    ${sectionLinks()}
  </section>`;
}

export function population() {
  const v = VITAL_2023;
  const rows = [...POPULATION_CENSUS].reverse().map(([y, n], i, a) => {
    const prev = a[i + 1];
    const growth = prev ? (((n - prev[1]) / prev[1]) * 100).toFixed(1) + '%' : '—';
    return `<tr><td>${y}${y === 2024 ? ' (estimate)' : ''}</td><td class="num">${commas(n)}</td><td class="num">${growth}</td></tr>`;
  }).join('');
  return `
  <section class="hero"><h1>Population</h1>
  <p class="lede">340.1 million people on January 1, 2025 — and a census that has counted them every ten years since 1790.</p></section>
  <section>
    <h2>Every census since 1790</h2>
    ${barChart(POPULATION_CENSUS, { yFormat: millions, label: 'Population at each census, 1790 to 2024' })}
    <div class="table-scroll"><table class="data-table"><thead><tr><th>Year</th><th class="num">Resident population</th><th class="num">Growth since previous</th></tr></thead>
    <tbody>${rows}</tbody></table></div>
    <p class="fig-note">Figure: U.S. Census Bureau, decennial censuses 1790–2020; 2024 is the Bureau's annual estimate.
    Growth for 2024 is measured from the 2020 census.</p>
  </section>
  <section>
    <h2>Births, deaths and migration, 2023</h2>
    <div class="stat-grid">
      <div class="stat"><p class="stat-value">${commas(v.births)}</p><p class="stat-label">Births</p></div>
      <div class="stat"><p class="stat-value">${commas(v.deaths)}</p><p class="stat-label">Deaths</p></div>
      <div class="stat"><p class="stat-value">${commas(v.naturalIncrease)}</p><p class="stat-label">Natural increase</p></div>
      <div class="stat"><p class="stat-value">${commas(v.netMigration)}</p><p class="stat-label">Net international migration</p></div>
      <div class="stat"><p class="stat-value">${v.crudeBirthRate}</p><p class="stat-label">Births per 1,000 people</p></div>
      <div class="stat"><p class="stat-value">${v.totalFertilityRate}</p><p class="stat-label">Children per woman (TFR)</p></div>
      <div class="stat"><p class="stat-value">${v.infantMortality}</p><p class="stat-label">Infant deaths per 1,000 births</p></div>
      <div class="stat"><p class="stat-value">${v.medianAge} years</p><p class="stat-label">Median age</p></div>
    </div>
    <p class="fig-note">Figures: CDC / National Center for Health Statistics (births, deaths) and U.S. Census Bureau
    (migration, median age), 2023.</p>
  </section>
  <section>
    <h2>Age structure, 2023</h2>
    <p>More than one resident in six is 65 or older; the median age of 38.9 years is the highest ever recorded.</p>
    ${shareBars(AGE_GROUPS.map((a) => ({ name: a.group, share: a.share })))}
    <p class="fig-note">Figure: U.S. Census Bureau, 2023 population estimates. Shares are of the resident population and round to 100%.</p>
  </section>`;
}

const ECONOMY_TABS = [
  ['gdp', 'Gross domestic product', '#/economy'],
  ['jobs', 'Unemployment', '#/economy/jobs'],
  ['prices', 'Inflation', '#/economy/prices'],
];

export function economy(tab = 'gdp') {
  const tabs = `<nav class="tabs" aria-label="Economy charts">${ECONOMY_TABS.map(([id, label, href]) =>
    `<a href="${href}" class="tab${id === tab ? ' active' : ''}">${label}</a>`).join('')}</nav>`;
  let chart = '';
  if (tab === 'gdp') {
    chart = `<h2>GDP, 2000–2024</h2>
    <p>The total value of goods and services produced, in current dollars. Output shrank in 2009 after the
    financial crisis and again in 2020, then grew faster than at any time since the 1980s.</p>
    ${lineChart(GDP_SERIES, { yFormat: (v) => `$${(v / 1000).toFixed(0)}T`, label: 'GDP in trillions of dollars' })}
    <p class="fig-note">Figure: Bureau of Economic Analysis, gross domestic product, current dollars.</p>`;
  } else if (tab === 'jobs') {
    chart = `<h2>Unemployment rate, 2000–2024</h2>
    <p>The share of the labour force without a job but looking for one, annual average. The rate peaked at
    9.6% in 2010 after the Great Recession and at 8.1% in 2020, the pandemic year.</p>
    ${lineChart(UNEMPLOYMENT_SERIES, { yFormat: (v) => `${tickNum(v)}%`, label: 'Unemployment rate in percent' })}
    <p class="fig-note">Figure: Bureau of Labor Statistics, Current Population Survey, annual averages.</p>`;
  } else {
    chart = `<h2>Inflation, 2000–2024</h2>
    <p>The annual change in consumer prices. Prices fell in 2009 — the only deflation year in the series —
    and rose 8.0% in 2022, the fastest in four decades, before easing back under 3%.</p>
    ${lineChart(INFLATION_SERIES, { yFormat: (v) => `${tickNum(v)}%`, label: 'Inflation in percent' })}
    <p class="fig-note">Figure: Bureau of Labor Statistics, Consumer Price Index for All Urban Consumers, annual percent change.</p>`;
  }
  return `
  <section class="hero"><h1>Economy</h1>
  <p class="lede">A $29.7 trillion economy in 2024. Switch between output, jobs and prices — the three numbers
  every budget in the country is built on.</p></section>
  ${tabs}
  <section>${chart}</section>
  <section>
    <h2>Who works where, 2024</h2>
    <p>Share of the 161 million people on nonfarm payrolls, by industry.</p>
    ${shareBars(EMPLOYMENT_SECTORS.map((s) => ({ name: s.sector, share: s.share })))}
    <p class="fig-note">Figure: Bureau of Labor Statistics, Current Employment Statistics, 2024 annual averages. Shares round to 100%.</p>
  </section>`;
}

export function society() {
  return `
  <section class="hero"><h1>Society &amp; health</h1>
  <p class="lede">How long Americans live, what they learn, what they earn — and the gaps the averages hide.</p></section>
  <section>
    <h2>Life expectancy at birth</h2>
    <p>A child born in 1900 could expect to live 47 years. Life expectancy then rose almost every decade
    of the twentieth century, stalled in the 2010s, fell sharply in 2020–2021, and by 2023 had recovered
    to 78.5 years. The axis starts at 40 so the changes stay visible.</p>
    ${lineChart(LIFE_EXPECTANCY_SERIES, { yFormat: tickNum, floor: 40, label: 'Life expectancy in years' })}
    <p class="fig-note">Figure: CDC / National Center for Health Statistics, United States life tables.</p>
  </section>
  <section>
    <h2>Education, population 25 and over, 2023</h2>
    ${shareBars(EDUCATION.map((e) => ({ name: e.level, share: e.share })))}
    <p class="fig-note">Figure: U.S. Census Bureau, Current Population Survey, 2023. 37.7% hold a bachelor's degree or higher.</p>
  </section>
  <section>
    <h2>Median household income</h2>
    <p>The middle household's income in current dollars — half of households earn more, half earn less.</p>
    ${lineChart(INCOME_SERIES, { yFormat: (v) => `$${Math.round(v / 1000)}k`, label: 'Median household income in dollars' })}
    <p class="fig-note">Figure: U.S. Census Bureau, Income in the United States series. Current dollars, not adjusted for inflation.</p>
  </section>
  <section>
    <h2>The society snapshot</h2>
    <div class="stat-grid">${SOCIETY.map((s) => `
      <div class="stat"><p class="stat-value">${esc(s.value)}</p><p class="stat-label">${esc(s.label)}</p>
      <p class="stat-src">${esc(s.year)} · ${esc(s.source)}</p></div>`).join('')}
    </div>
  </section>`;
}

export function states() {
  return `
  <section class="hero"><h1>States explorer</h1>
  <p class="lede">All 50 states and the District of Columbia. Search by name or capital, click a column
  heading to sort, and open any state for its own page.</p></section>
  <div class="controls">
    <label class="search">Search <input id="state-search" type="search" placeholder="Try “Texas” or “Austin”" autocomplete="off"></label>
    <p class="count" id="state-count"></p>
  </div>
  <div class="table-scroll"><table class="data-table sortable" id="states-table">
    <thead><tr>
      <th data-key="name" class="sortable-th">State</th>
      <th data-key="capital" class="sortable-th">Capital</th>
      <th data-key="population" class="num sortable-th">Population (2020)</th>
      <th class="num">Share of U.S.</th>
      <th data-key="income" class="num sortable-th">Median household income (2023)</th>
    </tr></thead>
    <tbody></tbody>
  </table></div>
  <p class="fig-note">Figures: U.S. Census Bureau — 2020 decennial census counts and 2023 American Community Survey
  1-year estimates of median household income. Population share is of the 50 states and DC combined.</p>`;
}

export function stateDetail(code) {
  const st = STATES.find((s) => s.code === code);
  if (!st) return null;
  const total = STATES.reduce((a, s) => a + s.population, 0);
  const byPop = [...STATES].sort((a, b) => b.population - a.population);
  const byIncome = [...STATES].sort((a, b) => b.income - a.income);
  const popRank = byPop.findIndex((s) => s.code === code) + 1;
  const incomeRank = byIncome.findIndex((s) => s.code === code) + 1;
  const share = ((st.population / total) * 100).toFixed(2);
  const nationalIncome = 77719;
  const vsUs = ((st.income / nationalIncome) * 100 - 100).toFixed(0);
  const top = byPop.slice(0, 5);
  const inTop = top.some((s) => s.code === code);
  const chartRows = inTop ? top : [...top, st];
  const avgPop = total / STATES.length;
  const popRatio = (st.population / avgPop).toFixed(1);
  const richest = byIncome[0];
  const poorest = byIncome[byIncome.length - 1];
  const incomeRows = [
    { name: `${st.name} (this ${code === 'DC' ? 'district' : 'state'})`, share: st.income },
    { name: 'U.S. median', share: nationalIncome },
    ...(richest.code !== code ? [{ name: `Highest: ${richest.name}`, share: richest.income }] : []),
    ...(poorest.code !== code ? [{ name: `Lowest: ${poorest.name}`, share: poorest.income }] : []),
  ];
  return `
  <p class="crumb"><a href="#/states">← All states</a></p>
  <section class="hero"><h1>${esc(st.name)}</h1>
  <p class="lede">Capital: ${esc(st.capital)}. ${esc(st.name)} ranks ${ordinal(popRank)} of the 50 states and DC
  by population, home to ${share}% of the people the 2020 census counted.</p></section>
  <div class="stat-grid">
    <div class="stat"><p class="stat-value">${commas(st.population)}</p><p class="stat-label">Population, 2020 census</p><p class="stat-src">Rank ${popRank} of 51</p></div>
    <div class="stat"><p class="stat-value">$${commas(st.income)}</p><p class="stat-label">Median household income, 2023</p><p class="stat-src">Rank ${incomeRank} of 51</p></div>
    <div class="stat"><p class="stat-value">${share}%</p><p class="stat-label">Share of U.S. population</p><p class="stat-src">50 states + DC</p></div>
    <div class="stat"><p class="stat-value">${vsUs >= 0 ? '+' : ''}${vsUs}%</p><p class="stat-label">Income vs U.S. median ($77,719)</p><p class="stat-src">2023, Census Bureau</p></div>
  </div>
  <section>
    <h2>The five largest states${inTop ? '' : `, and ${esc(st.name)}`}</h2>
    ${shareBars(chartRows.map((s) => ({ name: s.name, share: (s.population / total) * 100, })),
      { format: (v) => `${v.toFixed(1)}% of U.S.` })}
    <p class="fig-note">Figure: U.S. Census Bureau, 2020 census. California, Texas and Florida together hold
    more than a quarter of the country's people.${inTop ? '' : ` ${esc(st.name)} is added below them, in last place on this chart, so its size stays in view.`}</p>
  </section>
  <section>
    <h2>How ${esc(st.name)} compares</h2>
    <p>With ${commas(st.population)} people, ${esc(st.name)} has ${popRatio}× the population of the average
    state (${commas(Math.round(avgPop))}). Its median household earns ${vsUs >= 0 ? `${vsUs}% more` : `${Math.abs(vsUs)}% less`}
    than the U.S. median — the bars put that income next to the national figure and the two extremes:</p>
    ${shareBars(incomeRows, { format: (v) => `$${commas(v)}` })}
    <p class="fig-note">Figure: U.S. Census Bureau, 2023 American Community Survey 1-year estimates.</p>
  </section>
  <section>
    <h2>Keep exploring</h2>
    <p><a href="#/states">Back to the full table</a> — or jump to the
    <a href="#/state/${byPop[(popRank) % byPop.length].code}">next state by population, ${esc(byPop[(popRank) % byPop.length].name)}</a>.</p>
  </section>`;
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function sources() {
  return `
  <section class="hero"><h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site was published by a U.S. federal statistical agency.
  Nothing here is estimated by the site itself.</p></section>
  <section>
    <div class="table-scroll"><table class="data-table"><thead><tr><th>Agency</th><th>What it publishes here</th><th>Find it at</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td>${esc(s.agency)}</td><td>${esc(s.covers)}</td><td>${esc(s.home)}</td></tr>`).join('')}</tbody></table></div>
  </section>
  <section>
    <h2>Reading the figures</h2>
    <ul class="notes">
      <li><strong>Census counts vs estimates.</strong> The decennial census counts everyone; the years between are
      estimates, and the 2024 population figure on this site is the Census Bureau's annual estimate, not a count.</li>
      <li><strong>Current dollars.</strong> GDP and income are shown in the dollars of their year, not adjusted for
      inflation — a 1990 dollar bought more than a 2024 dollar, so long income charts flatter recent years.</li>
      <li><strong>Annual averages.</strong> Unemployment and inflation are annual averages; single months can look
      very different (unemployment touched 14.7% in April 2020, inside an 8.1% year).</li>
      <li><strong>Medians.</strong> A median is the middle household or person, not the average — it is not pulled
      up by very high incomes.</li>
      <li><strong>Rounding.</strong> State incomes are rounded to the nearest dollar from the published ACS figures;
      shares may not sum to exactly 100%.</li>
    </ul>
  </section>`;
}

export function notFound(path) {
  return `<section class="hero"><h1>Page not found</h1>
  <p class="lede">There is no page at ${esc(path)}. Try the <a href="#/">overview</a> or the
  <a href="#/states">states explorer</a>.</p></section>`;
}
