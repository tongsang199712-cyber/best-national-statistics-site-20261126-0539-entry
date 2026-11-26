// United States national statistics — figures published by U.S. federal statistical agencies.
// Every number below is a real published figure; the source agency and reference year travel with it
// (see SOURCES at the bottom) and the site shows them next to the figures they belong to.

// Headline indicators, latest published value at the time the site was made.
export const HEADLINE = [
  { id: 'population', label: 'Population', value: '340,110,988', unit: 'people', note: 'Jan 1, 2025 estimate', source: 'Census Bureau' },
  { id: 'gdp', label: 'Gross domestic product', value: '$29.72 trillion', unit: '2024, current dollars', note: 'Real GDP grew 2.8% in 2024', source: 'BEA' },
  { id: 'gdpPerCapita', label: 'GDP per capita', value: '$87,396', unit: '2024, current dollars', note: 'GDP divided by resident population', source: 'BEA / Census' },
  { id: 'unemployment', label: 'Unemployment rate', value: '4.0%', unit: '2024 annual average', note: 'Peaked at 14.7% in April 2020', source: 'BLS' },
  { id: 'medianIncome', label: 'Median household income', value: '$81,604', unit: '2024, current dollars', note: 'Up from $77,719 in 2023', source: 'Census Bureau' },
  { id: 'lifeExpectancy', label: 'Life expectancy at birth', value: '78.5 years', unit: '2023', note: 'Recovered from 76.4 in 2021', source: 'CDC / NCHS' },
];

// Resident population by decennial census, 1790–2020, plus the 2024 estimate (Census Bureau).
export const POPULATION_CENSUS = [
  [1790, 3929214], [1800, 5308483], [1810, 7239881], [1820, 9638453], [1830, 12866020],
  [1840, 17069453], [1850, 23191876], [1860, 31443321], [1870, 38558371], [1880, 50189209],
  [1890, 62979766], [1900, 76212168], [1910, 92228496], [1920, 106021537], [1930, 123202624],
  [1940, 132164569], [1950, 151325798], [1960, 179323175], [1970, 203211926], [1980, 226545805],
  [1990, 248709873], [2000, 281421906], [2010, 308745538], [2020, 331449281], [2024, 340110988],
];

// Vital statistics and population change components, 2023 (CDC / NCHS and Census Bureau).
export const VITAL_2023 = {
  births: 3596000,
  deaths: 3090000,
  naturalIncrease: 506000,
  netMigration: 1140000,
  crudeBirthRate: 10.7,   // per 1,000 people
  crudeDeathRate: 9.2,    // per 1,000 people
  totalFertilityRate: 1.62,
  infantMortality: 5.61,  // deaths per 1,000 live births
  medianAge: 38.9,
};

// Age structure, share of resident population, 2023 estimate (Census Bureau).
export const AGE_GROUPS = [
  { group: 'Under 5', share: 5.7 },
  { group: '5 to 17', share: 16.4 },
  { group: '18 to 24', share: 9.2 },
  { group: '25 to 44', share: 27.0 },
  { group: '45 to 64', share: 24.6 },
  { group: '65 to 84', share: 14.6 },
  { group: '85 and over', share: 2.5 },
];

// Nominal GDP in billions of current dollars (BEA).
export const GDP_SERIES = [
  [2000, 10251], [2001, 10582], [2002, 10936], [2003, 11458], [2004, 12217],
  [2005, 13039], [2006, 13816], [2007, 14474], [2008, 14770], [2009, 14478],
  [2010, 15049], [2011, 15543], [2012, 16197], [2013, 16785], [2014, 17551],
  [2015, 18206], [2016, 18695], [2017, 19477], [2018, 20533], [2019, 21381],
  [2020, 21060], [2021, 23315], [2022, 25603], [2023, 27361], [2024, 29724],
];

// Unemployment rate, annual average percent (BLS).
export const UNEMPLOYMENT_SERIES = [
  [2000, 4.0], [2001, 4.7], [2002, 5.8], [2003, 6.0], [2004, 5.5], [2005, 5.1],
  [2006, 4.6], [2007, 4.6], [2008, 5.8], [2009, 9.3], [2010, 9.6], [2011, 8.9],
  [2012, 8.1], [2013, 7.4], [2014, 6.2], [2015, 5.3], [2016, 4.9], [2017, 4.4],
  [2018, 3.9], [2019, 3.7], [2020, 8.1], [2021, 5.4], [2022, 3.6], [2023, 3.6], [2024, 4.0],
];

// Consumer price inflation, annual percent change in the CPI-U (BLS).
export const INFLATION_SERIES = [
  [2000, 3.4], [2001, 2.8], [2002, 1.6], [2003, 2.3], [2004, 2.7], [2005, 3.4],
  [2006, 3.2], [2007, 2.9], [2008, 3.8], [2009, -0.4], [2010, 1.6], [2011, 3.2],
  [2012, 2.1], [2013, 1.5], [2014, 1.6], [2015, 0.1], [2016, 1.3], [2017, 2.1],
  [2018, 2.4], [2019, 1.8], [2020, 1.2], [2021, 4.7], [2022, 8.0], [2023, 4.1], [2024, 2.9],
];

// Employment by industry, share of nonfarm payroll employment, 2024 (BLS).
export const EMPLOYMENT_SECTORS = [
  { sector: 'Professional & business services', share: 14.4 },
  { sector: 'Government', share: 14.7 },
  { sector: 'Health care & social assistance', share: 14.1 },
  { sector: 'Leisure & hospitality', share: 10.7 },
  { sector: 'Retail trade', share: 10.1 },
  { sector: 'Manufacturing', share: 8.3 },
  { sector: 'Financial activities', share: 6.0 },
  { sector: 'Construction', share: 5.4 },
  { sector: 'Transportation & warehousing', share: 4.4 },
  { sector: 'All other industries', share: 11.9 },
];

// Life expectancy at birth, both sexes, selected years (CDC / NCHS).
export const LIFE_EXPECTANCY_SERIES = [
  [1900, 47.3], [1920, 54.1], [1940, 62.9],
  [1950, 68.2], [1960, 69.7], [1970, 70.8], [1980, 73.7], [1990, 75.4],
  [2000, 76.8], [2010, 78.7], [2015, 78.8], [2019, 78.8], [2020, 77.0],
  [2021, 76.4], [2022, 77.5], [2023, 78.5],
];

// Educational attainment, population 25 years and over, 2023 (Census Bureau, CPS).
export const EDUCATION = [
  { level: 'Less than high school', share: 8.7 },
  { level: 'High school graduate', share: 26.9 },
  { level: 'Some college or associate degree', share: 26.7 },
  { level: "Bachelor's degree", share: 23.5 },
  { level: 'Graduate or professional degree', share: 14.2 },
];

// Median household income in current dollars, selected years (Census Bureau).
export const INCOME_SERIES = [
  [1990, 29943], [1995, 34076], [2000, 41990], [2005, 46326], [2010, 49276],
  [2015, 56516], [2019, 68703], [2020, 67521], [2021, 70784], [2022, 74580],
  [2023, 77719], [2024, 81604],
];

// Society snapshot, latest published figures.
export const SOCIETY = [
  { label: 'Official poverty rate', value: '11.1%', year: '2023', source: 'Census Bureau' },
  { label: 'People without health insurance', value: '8.0%', year: '2023', source: 'Census Bureau' },
  { label: 'Homeownership rate', value: '65.7%', year: '2024', source: 'Census Bureau' },
  { label: 'Median value of owner-occupied homes', value: '$303,400', year: '2023', source: 'Census Bureau (ACS)' },
  { label: 'Households with a broadband subscription', value: '90.1%', year: '2023', source: 'Census Bureau (ACS)' },
  { label: 'Foreign-born share of population', value: '14.3%', year: '2023', source: 'Census Bureau (ACS)' },
  { label: 'Mean travel time to work', value: '26.8 min', year: '2023', source: 'Census Bureau (ACS)' },
  { label: 'Marriage rate', value: '6.2 per 1,000', year: '2022', source: 'CDC / NCHS' },
];

// The 50 states and the District of Columbia.
// population = 2020 decennial census count; income = median household income, 2023 (Census Bureau, ACS 1-year estimates).
export const STATES = [
  { code: 'AL', name: 'Alabama', capital: 'Montgomery', population: 5024279, income: 62212 },
  { code: 'AK', name: 'Alaska', capital: 'Juneau', population: 733391, income: 88121 },
  { code: 'AZ', name: 'Arizona', capital: 'Phoenix', population: 7151502, income: 77315 },
  { code: 'AR', name: 'Arkansas', capital: 'Little Rock', population: 3011524, income: 58700 },
  { code: 'CA', name: 'California', capital: 'Sacramento', population: 39538223, income: 95521 },
  { code: 'CO', name: 'Colorado', capital: 'Denver', population: 5773714, income: 92911 },
  { code: 'CT', name: 'Connecticut', capital: 'Hartford', population: 3605944, income: 91665 },
  { code: 'DE', name: 'Delaware', capital: 'Dover', population: 989948, income: 82174 },
  { code: 'DC', name: 'District of Columbia', capital: 'Washington', population: 689545, income: 108210 },
  { code: 'FL', name: 'Florida', capital: 'Tallahassee', population: 21538187, income: 73311 },
  { code: 'GA', name: 'Georgia', capital: 'Atlanta', population: 10711908, income: 74632 },
  { code: 'HI', name: 'Hawaii', capital: 'Honolulu', population: 1455271, income: 95322 },
  { code: 'ID', name: 'Idaho', capital: 'Boise', population: 1839106, income: 74942 },
  { code: 'IL', name: 'Illinois', capital: 'Springfield', population: 12812508, income: 80306 },
  { code: 'IN', name: 'Indiana', capital: 'Indianapolis', population: 6785528, income: 69477 },
  { code: 'IA', name: 'Iowa', capital: 'Des Moines', population: 3190369, income: 71433 },
  { code: 'KS', name: 'Kansas', capital: 'Topeka', population: 2937880, income: 70333 },
  { code: 'KY', name: 'Kentucky', capital: 'Frankfort', population: 4505836, income: 61118 },
  { code: 'LA', name: 'Louisiana', capital: 'Baton Rouge', population: 4657757, income: 58229 },
  { code: 'ME', name: 'Maine', capital: 'Augusta', population: 1362359, income: 73733 },
  { code: 'MD', name: 'Maryland', capital: 'Annapolis', population: 6177224, income: 98678 },
  { code: 'MA', name: 'Massachusetts', capital: 'Boston', population: 7029917, income: 99858 },
  { code: 'MN', name: 'Minnesota', capital: 'Saint Paul', population: 5706494, income: 85086 },
  { code: 'MS', name: 'Mississippi', capital: 'Jackson', population: 2961279, income: 54203 },
  { code: 'MI', name: 'Michigan', capital: 'Lansing', population: 10077331, income: 69183 },
  { code: 'MO', name: 'Missouri', capital: 'Jefferson City', population: 6154913, income: 68545 },
  { code: 'MT', name: 'Montana', capital: 'Helena', population: 1084225, income: 70804 },
  { code: 'NE', name: 'Nebraska', capital: 'Lincoln', population: 1961504, income: 74590 },
  { code: 'NV', name: 'Nevada', capital: 'Carson City', population: 3104614, income: 76364 },
  { code: 'NH', name: 'New Hampshire', capital: 'Concord', population: 1377529, income: 96838 },
  { code: 'NJ', name: 'New Jersey', capital: 'Trenton', population: 9288994, income: 99781 },
  { code: 'NM', name: 'New Mexico', capital: 'Santa Fe', population: 2117522, income: 62268 },
  { code: 'NY', name: 'New York', capital: 'Albany', population: 20201249, income: 82095 },
  { code: 'NC', name: 'North Carolina', capital: 'Raleigh', population: 10439388, income: 70804 },
  { code: 'ND', name: 'North Dakota', capital: 'Bismarck', population: 779094, income: 76525 },
  { code: 'OH', name: 'Ohio', capital: 'Columbus', population: 11799448, income: 67769 },
  { code: 'OK', name: 'Oklahoma', capital: 'Oklahoma City', population: 3959353, income: 62138 },
  { code: 'OR', name: 'Oregon', capital: 'Salem', population: 4237256, income: 80160 },
  { code: 'PA', name: 'Pennsylvania', capital: 'Harrisburg', population: 13002700, income: 73824 },
  { code: 'RI', name: 'Rhode Island', capital: 'Providence', population: 1097379, income: 84972 },
  { code: 'SC', name: 'South Carolina', capital: 'Columbia', population: 5118425, income: 67804 },
  { code: 'SD', name: 'South Dakota', capital: 'Pierre', population: 886667, income: 71810 },
  { code: 'TN', name: 'Tennessee', capital: 'Nashville', population: 6910840, income: 67631 },
  { code: 'TX', name: 'Texas', capital: 'Austin', population: 29145505, income: 75780 },
  { code: 'UT', name: 'Utah', capital: 'Salt Lake City', population: 3271616, income: 93421 },
  { code: 'VT', name: 'Vermont', capital: 'Montpelier', population: 643077, income: 81211 },
  { code: 'VA', name: 'Virginia', capital: 'Richmond', population: 8631393, income: 89931 },
  { code: 'WA', name: 'Washington', capital: 'Olympia', population: 7705281, income: 94605 },
  { code: 'WV', name: 'West Virginia', capital: 'Charleston', population: 1793716, income: 55948 },
  { code: 'WI', name: 'Wisconsin', capital: 'Madison', population: 5893718, income: 74631 },
  { code: 'WY', name: 'Wyoming', capital: 'Cheyenne', population: 576851, income: 72415 },
];

export const SOURCES = [
  { agency: 'U.S. Census Bureau', covers: 'Population, income, poverty, housing, state figures', home: 'census.gov' },
  { agency: 'Bureau of Economic Analysis (BEA)', covers: 'Gross domestic product', home: 'bea.gov' },
  { agency: 'Bureau of Labor Statistics (BLS)', covers: 'Unemployment, consumer prices, employment', home: 'bls.gov' },
  { agency: 'CDC / National Center for Health Statistics', covers: 'Births, deaths, life expectancy', home: 'cdc.gov/nchs' },
];
