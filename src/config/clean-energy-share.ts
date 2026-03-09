import type { CleanEnergySharePoint } from '@/types';

// Source baseline: publicly reported country electricity-mix indicators (normalized subset for competition demo).
export const CLEAN_ENERGY_SHARE: CleanEnergySharePoint[] = [
  { id: 'china', country: 'China', countryZh: '中国', lat: 35.9, lon: 104.2, cleanSharePct: 35, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'india', country: 'India', countryZh: '印度', lat: 22.6, lon: 79.0, cleanSharePct: 25, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'japan', country: 'Japan', countryZh: '日本', lat: 36.2, lon: 138.2, cleanSharePct: 31, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'united-states', country: 'United States', countryZh: '美国', lat: 39.8, lon: -98.6, cleanSharePct: 42, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'france', country: 'France', countryZh: '法国', lat: 46.2, lon: 2.2, cleanSharePct: 92, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'germany', country: 'Germany', countryZh: '德国', lat: 51.2, lon: 10.4, cleanSharePct: 54, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'brazil', country: 'Brazil', countryZh: '巴西', lat: -14.2, lon: -51.9, cleanSharePct: 89, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'south-africa', country: 'South Africa', countryZh: '南非', lat: -30.6, lon: 22.9, cleanSharePct: 14, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'australia', country: 'Australia', countryZh: '澳大利亚', lat: -25.3, lon: 133.8, cleanSharePct: 39, year: 2023, source: 'Ember/IEA public statistics (sample)' },
  { id: 'norway', country: 'Norway', countryZh: '挪威', lat: 60.5, lon: 8.5, cleanSharePct: 99, year: 2023, source: 'Ember/IEA public statistics (sample)' },
];
