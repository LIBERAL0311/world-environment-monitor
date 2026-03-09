import { AIR_QUALITY_SITES } from '@/config';
import type { AirQualitySite } from '@/types';

interface AirQualitySamplePoint {
  id: string;
  city: string;
  cityZh: string;
  lat: number;
  lon: number;
}

const AIR_QUALITY_POINTS: AirQualitySamplePoint[] = [
  { id: 'tokyo', city: 'Tokyo', cityZh: '东京', lat: 35.6762, lon: 139.6503 },
  { id: 'beijing', city: 'Beijing', cityZh: '北京', lat: 39.9042, lon: 116.4074 },
  { id: 'delhi', city: 'Delhi', cityZh: '德里', lat: 28.6139, lon: 77.2090 },
  { id: 'los-angeles', city: 'Los Angeles', cityZh: '洛杉矶', lat: 34.0522, lon: -118.2437 },
  { id: 'paris', city: 'Paris', cityZh: '巴黎', lat: 48.8566, lon: 2.3522 },
];

interface OpenMeteoAirQualityResponse {
  hourly?: {
    time?: string[];
    pm2_5?: Array<number | null>;
    pm10?: Array<number | null>;
    nitrogen_dioxide?: Array<number | null>;
    ozone?: Array<number | null>;
    sulphur_dioxide?: Array<number | null>;
    carbon_monoxide?: Array<number | null>;
  };
}

interface AirQualityAdapter {
  readonly sourceName: string;
  fetchSites(): Promise<AirQualitySite[]>;
}

class OpenMeteoAirQualityAdapter implements AirQualityAdapter {
  readonly sourceName = 'Open-Meteo Air Quality';

  async fetchSites(): Promise<AirQualitySite[]> {
    const responses = await Promise.allSettled(
      AIR_QUALITY_POINTS.map(async (point): Promise<AirQualitySite> => {
        const url = new URL('https://air-quality-api.open-meteo.com/v1/air-quality');
        url.searchParams.set('latitude', point.lat.toString());
        url.searchParams.set('longitude', point.lon.toString());
        url.searchParams.set('timezone', 'UTC');
        url.searchParams.set('hourly', 'pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide,carbon_monoxide');

        const response = await fetch(url.toString());
        if (!response.ok) throw new Error(`Open-Meteo AQ HTTP ${response.status}`);
        const data = await response.json() as OpenMeteoAirQualityResponse;

        const hourly = data.hourly;
        if (!hourly || !Array.isArray(hourly.time) || hourly.time.length === 0) {
          throw new Error('Invalid Open-Meteo AQ payload');
        }

        const latestIndex = hourly.time.length - 1;
        const pm25 = hourly.pm2_5?.[latestIndex];
        if (typeof pm25 !== 'number' || Number.isNaN(pm25)) {
          throw new Error('Missing PM2.5 value');
        }

        return {
          id: point.id,
          city: point.city,
          cityZh: point.cityZh,
          lat: point.lat,
          lon: point.lon,
          pm25,
          pm10: hourly.pm10?.[latestIndex] ?? null,
          no2: hourly.nitrogen_dioxide?.[latestIndex] ?? null,
          o3: hourly.ozone?.[latestIndex] ?? null,
          so2: hourly.sulphur_dioxide?.[latestIndex] ?? null,
          co: hourly.carbon_monoxide?.[latestIndex] ?? null,
          unit: 'µg/m³',
          timestamp: hourly.time[latestIndex] || new Date().toISOString(),
          source: this.sourceName,
        };
      })
    );

    return responses
      .filter((result): result is PromiseFulfilledResult<AirQualitySite> => result.status === 'fulfilled')
      .map((result) => result.value);
  }
}

class MockAirQualityAdapter implements AirQualityAdapter {
  readonly sourceName = 'Student Demo Mock Feed';

  async fetchSites(): Promise<AirQualitySite[]> {
    return AIR_QUALITY_SITES.map((site) => ({ ...site }));
  }
}

const PRIMARY_ADAPTER: AirQualityAdapter = new OpenMeteoAirQualityAdapter();
const FALLBACK_ADAPTER: AirQualityAdapter = new MockAirQualityAdapter();

interface FetchAirQualityOptions {
  mode?: 'normal' | 'demo';
}

export async function fetchAirQualitySites(options: FetchAirQualityOptions = {}): Promise<AirQualitySite[]> {
  const mode = options.mode ?? 'normal';

  if (mode === 'demo') {
    return FALLBACK_ADAPTER.fetchSites();
  }

  try {
    const primarySites = await PRIMARY_ADAPTER.fetchSites();
    if (primarySites.length > 0) return primarySites;
  } catch (error) {
    console.warn('[AirQuality] Primary source failed, using fallback:', error);
  }

  return FALLBACK_ADAPTER.fetchSites();
}
