// Japan in Numbers — every figure the site shows, each with its publisher
// and year, in one place. All values are the published official statistics
// named beside them; the Sources page lists each series in full.

const JNData = (() => {
  // Headline indicators for the dashboard. delta is the change against the
  // comparison year named in the note.
  const INDICATORS = [
    { label: 'Population', value: '123.8 M', note: 'Oct 2024 estimate · −898,000 in a year', source: 'Statistics Bureau, Population Estimates 2024' },
    { label: 'Aged 65 and over', value: '29.3%', note: '36.2 M people — the world’s highest share', source: 'Statistics Bureau, Population Estimates 2024' },
    { label: 'Life expectancy', value: '81.1 / 87.1 yrs', note: 'Men / women, 2023', source: 'MHLW, Abridged Life Tables 2023' },
    { label: 'Births in 2024', value: '720,988', note: 'Deaths 1,618,684 — natural change −897,696', source: 'MHLW, Vital Statistics 2024' },
    { label: 'Nominal GDP', value: '¥609 trillion', note: 'Calendar 2024 · about $4.0 trillion', source: 'Cabinet Office, National Accounts 2024' },
    { label: 'Unemployment rate', value: '2.5%', note: '2024 average · labour force 69.6 M', source: 'Statistics Bureau, Labour Force Survey 2024' },
    { label: 'Consumer prices', value: '+2.7%', note: 'All-items CPI, 2024 average', source: 'Statistics Bureau, CPI 2024' },
    { label: 'Visitors to Japan', value: '36.87 M', note: '2024 — a record year', source: 'JNTO, Visitor Arrivals 2024' },
  ];

  // Census counts, millions, 1920–2020, plus the 2024 estimate.
  const POPULATION_TREND = [
    [1920, 56.0], [1930, 64.5], [1940, 73.1], [1950, 83.2], [1960, 94.3],
    [1970, 104.7], [1980, 117.1], [1990, 123.6], [2000, 126.9], [2010, 128.1],
    [2020, 126.1], [2024, 123.8],
  ];

  const AGE_GROUPS = [
    { label: '0–14 years', millions: 14.0, share: 11.3, color: '#7ba05b' },
    { label: '15–64 years', millions: 73.7, share: 59.6, color: '#1f2a5a' },
    { label: '65 and over', millions: 36.2, share: 29.3, color: '#c73e2c' },
  ];

  // 2020 Census counts for the ten largest and three smallest prefectures.
  const PREFECTURES = [
    { name: 'Tokyo', population: 14047594, capital: 'Shinjuku City' },
    { name: 'Kanagawa', population: 9237337, capital: 'Yokohama' },
    { name: 'Osaka', population: 8837685, capital: 'Osaka City' },
    { name: 'Aichi', population: 7542415, capital: 'Nagoya' },
    { name: 'Saitama', population: 7344765, capital: 'Saitama City' },
    { name: 'Chiba', population: 6284480, capital: 'Chiba City' },
    { name: 'Hyogo', population: 5465002, capital: 'Kobe' },
    { name: 'Hokkaido', population: 5224614, capital: 'Sapporo' },
    { name: 'Fukuoka', population: 5135214, capital: 'Fukuoka City' },
    { name: 'Kyoto', population: 2578087, capital: 'Kyoto City' },
    { name: 'Kochi', population: 691527, capital: 'Kochi City' },
    { name: 'Shimane', population: 671126, capital: 'Matsue' },
    { name: 'Tottori', population: 553407, capital: 'Tottori City' },
  ];

  const VITAL = [
    { label: 'Births', y2023: '758,631', y2024: '720,988' },
    { label: 'Deaths', y2023: '1,575,936', y2024: '1,618,684' },
    { label: 'Natural change', y2023: '−817,305', y2024: '−897,696' },
    { label: 'Total fertility rate', y2023: '1.20', y2024: '1.15' },
    { label: 'Marriages', y2023: '474,741', y2024: '499,999' },
  ];

  const CPI_SERIES = [ // annual change, %
    [2019, 0.5], [2020, 0.0], [2021, -0.2], [2022, 2.5], [2023, 3.2], [2024, 2.7],
  ];
  const UNEMPLOYMENT_SERIES = [ // annual average, %
    [2019, 2.4], [2020, 2.8], [2021, 2.8], [2022, 2.6], [2023, 2.6], [2024, 2.5],
  ];

  const ECONOMY_CARDS = [
    { label: 'Nominal GDP', value: '¥609 T', note: '2024 · first year above ¥600 trillion', source: 'Cabinet Office 2024' },
    { label: 'GDP per person', value: '≈ $32,500', note: '2024, in US dollars', source: 'IMF World Economic Outlook 2024' },
    { label: 'Exports of goods', value: '¥104.9 T', note: '2024 · a record', source: 'Ministry of Finance, Trade Statistics 2024' },
    { label: 'Imports of goods', value: '¥112.4 T', note: '2024 · trade balance −¥7.5 T', source: 'Ministry of Finance, Trade Statistics 2024' },
    { label: 'Minimum wage', value: '¥1,055 / hr', note: 'National weighted average, FY2024', source: 'MHLW, Regional Minimum Wages 2024' },
    { label: 'Land area', value: '377,975 km²', note: 'About 67% of it is forest', source: 'Geospatial Information Authority' },
  ];

  const SOCIETY = [
    { label: 'Households', value: '55.70 M', note: '2020 Census · single-person households are 38.0% of them', source: 'Statistics Bureau, Census 2020' },
    { label: 'Foreign residents', value: '3.77 M', note: 'End of 2024 · 3.0% of the population', source: 'Immigration Services Agency 2024' },
    { label: 'Largest foreign communities', value: 'China 873 K', note: 'Then Vietnam 634 K and South Korea 409 K, end of 2024', source: 'Immigration Services Agency 2024' },
    { label: 'Labour force', value: '69.57 M', note: '2024 average · employment rate (15–64) about 79%', source: 'Statistics Bureau, Labour Force Survey 2024' },
    { label: 'Population density', value: '328 / km²', note: '2024 · over a third of people live in the three largest metro areas', source: 'Computed from Population Estimates 2024' },
    { label: 'Centenarians', value: '95,119', note: 'September 2024 · 88% of them women', source: 'MHLW, Centenarian Survey 2024' },
  ];

  const SOURCES = [
    { series: 'Population Estimates', publisher: 'Statistics Bureau of Japan', used: 'Population, age groups, density (Oct 2024)', note: 'Monthly estimates benchmarked to the census; the 2024 age shares are the September 2024 figures.' },
    { series: 'Population Census', publisher: 'Statistics Bureau of Japan', used: 'Prefecture counts, households (2020)', note: 'Taken every five years since 1920; the trend line uses census counts and the 2024 estimate.' },
    { series: 'Vital Statistics', publisher: 'Ministry of Health, Labour and Welfare', used: 'Births, deaths, fertility, marriages (2023–2024)', note: 'Compiled from municipal registrations; 2024 figures are the published annual totals.' },
    { series: 'Abridged Life Tables', publisher: 'Ministry of Health, Labour and Welfare', used: 'Life expectancy (2023)', note: 'Period life expectancy at birth.' },
    { series: 'National Accounts', publisher: 'Cabinet Office', used: 'Nominal GDP (2024)', note: 'Calendar-year, current prices.' },
    { series: 'Labour Force Survey', publisher: 'Statistics Bureau of Japan', used: 'Unemployment, labour force (2019–2024)', note: 'Monthly sample survey of about 40,000 households; annual averages shown.' },
    { series: 'Consumer Price Index', publisher: 'Statistics Bureau of Japan', used: 'CPI annual change (2019–2024)', note: 'All items, Japan, annual average change.' },
    { series: 'Trade Statistics', publisher: 'Ministry of Finance', used: 'Exports and imports (2024)', note: 'Customs-basis goods trade, calendar year.' },
    { series: 'Residency statistics', publisher: 'Immigration Services Agency', used: 'Foreign residents (end of 2024)', note: 'Registered mid- to long-term residents and special permanent residents.' },
    { series: 'Visitor arrivals', publisher: 'Japan National Tourism Organization', used: 'Visitors to Japan (2024)', note: 'Counts of international travellers entering Japan.' },
  ];

  return { INDICATORS, POPULATION_TREND, AGE_GROUPS, PREFECTURES, VITAL, CPI_SERIES, UNEMPLOYMENT_SERIES, ECONOMY_CARDS, SOCIETY, SOURCES };
})();
