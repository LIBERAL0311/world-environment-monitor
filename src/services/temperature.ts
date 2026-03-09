import type { TemperaturePoint } from '@/types';

interface TemperatureSamplePoint {
  id: string;
  name: string;
  nameZh: string;
  lat: number;
  lon: number;
}

const TEMPERATURE_POINTS: TemperatureSamplePoint[] = [
  { id: 'tokyo', name: 'Tokyo', nameZh: '东京', lat: 35.6762, lon: 139.6503 },
  { id: 'beijing', name: 'Beijing', nameZh: '北京', lat: 39.9042, lon: 116.4074 },
  { id: 'delhi', name: 'Delhi', nameZh: '德里', lat: 28.6139, lon: 77.2090 },
  { id: 'la', name: 'Los Angeles', nameZh: '洛杉矶', lat: 34.0522, lon: -118.2437 },
  { id: 'paris', name: 'Paris', nameZh: '巴黎', lat: 48.8566, lon: 2.3522 },
  { id: 'cairo', name: 'Cairo', nameZh: '开罗', lat: 30.0444, lon: 31.2357 },
  { id: 'nairobi', name: 'Nairobi', nameZh: '内罗毕', lat: -1.2921, lon: 36.8219 },
  { id: 'sao-paulo', name: 'Sao Paulo', nameZh: '圣保罗', lat: -23.5505, lon: -46.6333 },
  { id: 'sydney', name: 'Sydney', nameZh: '悉尼', lat: -33.8688, lon: 151.2093 },
  { id: 'moscow', name: 'Moscow', nameZh: '莫斯科', lat: 55.7558, lon: 37.6173 },
];

const TEMPERATURE_FALLBACK: TemperaturePoint[] = TEMPERATURE_POINTS.map((point, index) => ({
  id: point.id,
  name: point.name,
  nameZh: point.nameZh,
  lat: point.lat,
  lon: point.lon,
  temperature: 14 + (index % 7) * 2.8,
  unit: '°C',
  timestamp: '2026-01-01T12:00:00Z',
  source: 'Bundled Showcase Dataset',
}));

interface OpenMeteoResponse {
  current?: {
    time?: string;
    temperature_2m?: number;
  };
}

export async function fetchTemperaturePoints(options: { mode?: 'normal' | 'demo' } = {}): Promise<TemperaturePoint[]> {
  const mode = options.mode ?? 'normal';
  if (mode === 'demo') {
    return TEMPERATURE_FALLBACK.map((item) => ({ ...item }));
  }
  const results = await Promise.allSettled(
    TEMPERATURE_POINTS.map(async (point): Promise<TemperaturePoint> => {
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.searchParams.set('latitude', point.lat.toString());
      url.searchParams.set('longitude', point.lon.toString());
      url.searchParams.set('current', 'temperature_2m');
      url.searchParams.set('timezone', 'UTC');

      const response = await fetch(url.toString());
      if (!response.ok) throw new Error(`Open-Meteo HTTP ${response.status}`);
      const data = await response.json() as OpenMeteoResponse;
      const temp = data.current?.temperature_2m;
      if (typeof temp !== 'number' || Number.isNaN(temp)) {
        throw new Error('Invalid temperature payload');
      }

      return {
        id: point.id,
        name: point.name,
        nameZh: point.nameZh,
        lat: point.lat,
        lon: point.lon,
        temperature: temp,
        unit: '°C',
        timestamp: data.current?.time || new Date().toISOString(),
        source: 'Open-Meteo',
      };
    })
  );

  const liveResults = results
    .filter((r): r is PromiseFulfilledResult<TemperaturePoint> => r.status === 'fulfilled')
    .map((r) => r.value);

  if (liveResults.length > 0) return liveResults;

  return TEMPERATURE_FALLBACK.map((item) => ({ ...item, source: 'Bundled Fallback Dataset' }));
}
