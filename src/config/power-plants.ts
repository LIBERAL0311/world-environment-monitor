import type { PowerPlant } from '@/types';

// Source: WRI Global Power Plant Database (GPPD) - sampled subset for competition demo.
export const POWER_PLANTS: PowerPlant[] = [
  { id: 'cn-huaneng-tuqiao', name: 'Huaneng Tuqiao Power Plant', country: 'China', countryZh: '中国', lat: 31.228, lon: 121.474, primaryFuel: 'Coal', capacityMw: 1200, source: 'WRI GPPD (sample)' },
  { id: 'cn-datong-power', name: 'Datong No.2 Power Plant', country: 'China', countryZh: '中国', lat: 40.09, lon: 113.3, primaryFuel: 'Coal', capacityMw: 1800, source: 'WRI GPPD (sample)' },
  { id: 'in-vindhyachal', name: 'Vindhyachal Super Thermal', country: 'India', countryZh: '印度', lat: 24.11, lon: 82.68, primaryFuel: 'Coal', capacityMw: 4760, source: 'WRI GPPD (sample)' },
  { id: 'in-kudgi', name: 'Kudgi Thermal Power Station', country: 'India', countryZh: '印度', lat: 16.25, lon: 76.37, primaryFuel: 'Coal', capacityMw: 2400, source: 'WRI GPPD (sample)' },
  { id: 'jp-kashiwazaki-kariwa', name: 'Kashiwazaki-Kariwa', country: 'Japan', countryZh: '日本', lat: 37.42, lon: 138.6, primaryFuel: 'Nuclear', capacityMw: 8212, source: 'WRI GPPD (sample)' },
  { id: 'jp-himeji', name: 'Himeji Power Station', country: 'Japan', countryZh: '日本', lat: 34.79, lon: 134.67, primaryFuel: 'Gas', capacityMw: 1490, source: 'WRI GPPD (sample)' },
  { id: 'us-palo-verde', name: 'Palo Verde Generating Station', country: 'United States', countryZh: '美国', lat: 33.39, lon: -112.86, primaryFuel: 'Nuclear', capacityMw: 3937, source: 'WRI GPPD (sample)' },
  { id: 'us-schereville', name: 'Scherer Power Plant', country: 'United States', countryZh: '美国', lat: 33.04, lon: -83.8, primaryFuel: 'Coal', capacityMw: 3560, source: 'WRI GPPD (sample)' },
  { id: 'fr-gravelines', name: 'Gravelines Nuclear Plant', country: 'France', countryZh: '法国', lat: 51.02, lon: 2.14, primaryFuel: 'Nuclear', capacityMw: 5460, source: 'WRI GPPD (sample)' },
  { id: 'fr-cordemais', name: 'Cordemais Power Station', country: 'France', countryZh: '法国', lat: 47.3, lon: -1.87, primaryFuel: 'Coal', capacityMw: 1200, source: 'WRI GPPD (sample)' },
  { id: 'de-neurath', name: 'Neurath Power Station', country: 'Germany', countryZh: '德国', lat: 51.03, lon: 6.61, primaryFuel: 'Coal', capacityMw: 4211, source: 'WRI GPPD (sample)' },
  { id: 'de-iverdingen', name: 'Irsching Power Station', country: 'Germany', countryZh: '德国', lat: 48.73, lon: 11.65, primaryFuel: 'Gas', capacityMw: 1815, source: 'WRI GPPD (sample)' },
  { id: 'br-itaipu', name: 'Itaipu Binacional', country: 'Brazil', countryZh: '巴西', lat: -25.41, lon: -54.59, primaryFuel: 'Hydro', capacityMw: 14000, source: 'WRI GPPD (sample)' },
  { id: 'za-kendal', name: 'Kendal Power Station', country: 'South Africa', countryZh: '南非', lat: -26.09, lon: 29.56, primaryFuel: 'Coal', capacityMw: 4116, source: 'WRI GPPD (sample)' },
  { id: 'au-eraring', name: 'Eraring Power Station', country: 'Australia', countryZh: '澳大利亚', lat: -33.07, lon: 151.53, primaryFuel: 'Coal', capacityMw: 2880, source: 'WRI GPPD (sample)' },
];
