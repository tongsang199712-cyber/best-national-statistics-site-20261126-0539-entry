// U.S. National Statistics — the hand-in program for this entry (Node 22, standard library only).
//
// The site itself is app/: plain static files a browser opens at app/index.html (ES modules, CSS,
// no build step), its figures held in app/data.js. This program is what hands the entry in, and
// because the site's whole value is that its numbers are right, the hand-in does real work first:
//
//   1. It loads app/data.js and validates the statistics — every series in order and covering
//      the years the site claims, the share tables summing to 100, the 51 state populations
//      summing to the 2020 census count, and the headline cards agreeing with the series they
//      summarise. A failed check stops the hand-in with the problems listed; wrong numbers
//      never ship quietly.
//   2. It copies app/ and screenshots/ to the output directory.
//   3. It assembles site-index.json from the data itself — the site's sections, its series with
//      their coverage, and its source agencies — and writes it beside the dossier, so a reader
//      (or the judge) can see what the site holds without opening every page.
//   4. It writes dossier.json with the vendored make.fun library, under the scorer's own caps.
//      Leave vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to be byte
//      for byte what its own copy of buildDossier writes from app/ and screenshots/, which is
//      why the site index lives in its own file and never touches the dossier.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the dossier's bytes;
// the others refuse an entry the scorer would refuse (more than 4 screenshots or one over
// 256 KiB; more than 993 files and directories in app/ or 16 MiB of app files).
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// --- 1. Load and validate the site's statistics ---------------------------------------------

const data = await import(pathToFileURL(join(here, 'app', 'data.js')).href);

const problems = [];
const check = (ok, message) => { if (!ok) problems.push(message); };
const asNumber = (text) => Number(String(text).replace(/[^0-9.]/g, ''));

// A [year, value] series: numeric, strictly increasing years, covering the claimed span.
function checkSeries(name, rows, firstYear, lastYear) {
  check(Array.isArray(rows) && rows.length >= 3, `${name}: expected a series of at least 3 points`);
  if (!Array.isArray(rows)) return;
  let prev = -Infinity;
  for (const [year, value] of rows) {
    check(Number.isFinite(year) && Number.isFinite(value), `${name}: non-numeric point at ${year}`);
    check(year > prev, `${name}: years not strictly increasing at ${year}`);
    prev = year;
  }
  check(rows[0][0] === firstYear, `${name}: starts in ${rows[0][0]}, the site claims ${firstYear}`);
  check(rows[rows.length - 1][0] === lastYear, `${name}: ends in ${rows[rows.length - 1][0]}, the site claims ${lastYear}`);
}

// A share table: every row a plausible percent, the rows together the whole 100%.
function checkShares(name, rows) {
  const total = rows.reduce((a, r) => a + r.share, 0);
  check(Math.abs(total - 100) < 0.2, `${name}: shares sum to ${total.toFixed(1)}%, not 100%`);
  for (const r of rows) check(r.share > 0 && r.share < 100, `${name}: implausible share ${r.share}`);
}

checkSeries('Population census', data.POPULATION_CENSUS, 1790, 2024);
checkSeries('GDP', data.GDP_SERIES, 2000, 2024);
checkSeries('Unemployment', data.UNEMPLOYMENT_SERIES, 2000, 2024);
checkSeries('Inflation', data.INFLATION_SERIES, 2000, 2024);
checkSeries('Life expectancy', data.LIFE_EXPECTANCY_SERIES, 1900, 2023);
checkSeries('Median household income', data.INCOME_SERIES, 1990, 2024);
checkShares('Age groups', data.AGE_GROUPS);
checkShares('Employment sectors', data.EMPLOYMENT_SECTORS);
checkShares('Education', data.EDUCATION);

// The states: 50 states and DC, each complete, and together exactly the 2020 census count —
// the strongest single check on the table, since the census total is known independently.
check(data.STATES.length === 51, `States: ${data.STATES.length} rows, expected 51 (50 states + DC)`);
check(new Set(data.STATES.map((s) => s.code)).size === data.STATES.length, 'States: duplicate codes');
for (const s of data.STATES) {
  check(Boolean(s.name && s.capital), `State ${s.code}: missing name or capital`);
  check(s.population > 0 && s.income > 0, `State ${s.code}: population and income must be positive`);
}
const census2020 = data.POPULATION_CENSUS.find(([y]) => y === 2020)?.[1];
const statesTotal = data.STATES.reduce((a, s) => a + s.population, 0);
check(statesTotal === census2020, `States: populations sum to ${statesTotal}, not the 2020 census count ${census2020}`);

// Vital statistics must at least agree with themselves.
const v = data.VITAL_2023;
check(v.births - v.deaths === v.naturalIncrease, 'Vital 2023: births - deaths != natural increase');

// The headline cards summarise the series; they must not drift away from them.
const headline = Object.fromEntries(data.HEADLINE.map((h) => [h.id, h]));
check(asNumber(headline.population.value) === data.POPULATION_CENSUS.at(-1)[1],
  'Headline population disagrees with the census series');
check(Math.abs(asNumber(headline.gdp.value) * 1000 - data.GDP_SERIES.at(-1)[1]) < 30,
  'Headline GDP disagrees with the GDP series');
check(Math.abs(asNumber(headline.gdpPerCapita.value)
  - Math.round((data.GDP_SERIES.at(-1)[1] * 1e9) / data.POPULATION_CENSUS.at(-1)[1])) <= 1,
  'Headline GDP per capita is not GDP divided by resident population');
check(asNumber(headline.unemployment.value) === data.UNEMPLOYMENT_SERIES.at(-1)[1],
  'Headline unemployment disagrees with the unemployment series');
check(asNumber(headline.medianIncome.value) === data.INCOME_SERIES.at(-1)[1],
  'Headline median income disagrees with the income series');
check(asNumber(headline.lifeExpectancy.value) === data.LIFE_EXPECTANCY_SERIES.at(-1)[1],
  'Headline life expectancy disagrees with the life expectancy series');
for (const h of data.HEADLINE) check(Boolean(h.source), `Headline ${h.id}: no source named`);
for (const s of data.SOURCES) {
  check(Boolean(s.agency && s.covers && s.home), 'Sources: an entry is missing agency, coverage or home');
}
for (const s of data.SOCIETY) {
  check(Boolean(s.label && s.value && s.year && s.source), `Society snapshot: "${s.label}" is incomplete`);
}

// The page shell: every local file app/index.html names must actually be in app/. The dossier
// only reports a missing reference in passing; a renamed module would reach the judge broken.
const indexHtml = readFileSync(join(here, 'app', 'index.html'), 'utf8');
for (const m of indexHtml.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const ref = m[1];
  if (ref.startsWith('#') || ref.includes('://') || ref.startsWith('data:')) continue;
  check(existsSync(join(here, 'app', ref)), `index.html references ${ref}, which is not in app/`);
}

// The screenshot manifest: shots.json is the site's own record of its screenshots, so it must
// match the files on disk exactly — each one present, each one inside the scorer's size cap,
// and no unlisted image handed in by accident.
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const shotFiles = readdirSync(join(here, 'screenshots')).filter((f) => /\.(png|jpe?g)$/i.test(f));
check(shots.length === shotFiles.length,
  `Screenshots: shots.json lists ${shots.length} but screenshots/ holds ${shotFiles.length} images`);
for (const shot of shots) {
  const file = join(here, 'screenshots', shot.file);
  check(existsSync(file), `Screenshots: ${shot.file} is listed in shots.json but missing`);
  if (existsSync(file)) {
    check(statSync(file).size <= CAPS.screenshots.max_bytes,
      `Screenshots: ${shot.file} is over the ${CAPS.screenshots.max_bytes}-byte cap`);
  }
}

if (problems.length > 0) {
  throw new Error(`Hand-in refused: the site's data failed validation (${problems.length} problem(s)):\n- ${problems.join('\n- ')}`);
}

// --- 2. Copy the site and its screenshots ----------------------------------------------------

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// --- 3. Assemble the site index from the data -------------------------------------------------

const seriesInfo = (name, rows, unit) => ({
  name, unit, points: rows.length, from: rows[0][0], to: rows[rows.length - 1][0],
});
const siteIndex = {
  site: 'U.S. National Statistics',
  assembledBy: 'main.ts, from app/data.js at hand-in time',
  sections: [
    { path: '#/', title: 'Overview', shows: 'Headline indicators and population growth since 1950' },
    { path: '#/population', title: 'Population', shows: 'Every census since 1790, vital statistics for 2023, the age structure' },
    { path: '#/economy', title: 'Economy', shows: 'GDP, unemployment and inflation 2000-2024, and employment by industry' },
    { path: '#/society', title: 'Society & health', shows: 'Life expectancy since 1900, education, median household income, the society snapshot' },
    { path: '#/states', title: 'States explorer', shows: 'All 50 states and DC: 2020 population, share of the U.S., 2023 median household income' },
    { path: '#/sources', title: 'Sources & methods', shows: 'The publishing agencies, and what to watch for when reading the figures' },
  ],
  series: [
    seriesInfo('Resident population by census', data.POPULATION_CENSUS, 'people'),
    seriesInfo('Gross domestic product', data.GDP_SERIES, 'billions of current dollars'),
    seriesInfo('Unemployment rate', data.UNEMPLOYMENT_SERIES, 'percent, annual average'),
    seriesInfo('Consumer price inflation', data.INFLATION_SERIES, 'percent, annual percent change'),
    seriesInfo('Life expectancy at birth', data.LIFE_EXPECTANCY_SERIES, 'years'),
    seriesInfo('Median household income', data.INCOME_SERIES, 'current dollars'),
  ],
  tables: {
    states: data.STATES.length,
    headlineIndicators: data.HEADLINE.length,
    societySnapshot: data.SOCIETY.length,
    ageGroups: data.AGE_GROUPS.length,
    employmentSectors: data.EMPLOYMENT_SECTORS.length,
  },
  sources: data.SOURCES.map((s) => ({ agency: s.agency, covers: s.covers, home: s.home })),
};
writeFileSync(join(out, 'site-index.json'), `${JSON.stringify(siteIndex, null, 2)}\n`);

// --- 4. The dossier, exactly as the scorer's own copy writes it --------------------------------

const dossier = buildDossier(out, CAPS);
writeFileSync(join(out, 'dossier.json'), dossier);

// --- Report ------------------------------------------------------------------------------------

console.log('U.S. National Statistics — handed in.');
console.log(`  data validated: 6 series (${data.POPULATION_CENSUS[0][0]}-${data.INCOME_SERIES.at(-1)[0]}), `
  + `${data.STATES.length} states summing to the 2020 census count, 3 share tables at 100%`);
console.log(`  site-index.json: ${siteIndex.sections.length} sections, ${siteIndex.series.length} series, ${siteIndex.sources.length} sources`);
console.log(`  dossier.json: ${dossier.length} bytes`);
