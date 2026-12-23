export type DayPeriod = 'morning' | 'afternoon' | 'evening' | 'night';
export type SkyCondition = 'clear' | 'cloudy' | 'rain' | 'storm';

export interface SkyWeatherState {
  period: DayPeriod;
  condition: SkyCondition;
  isDay: boolean;
  greeting: string;
  label: string;
  tempC: number | null;
}

const TZ_COORDS: Record<string, [number, number]> = {
  'Asia/Kolkata': [12.9716, 77.5946],
  'Asia/Calcutta': [12.9716, 77.5946],
  'America/New_York': [40.7128, -74.006],
  'America/Los_Angeles': [34.0522, -118.2437],
  'America/Chicago': [41.8781, -87.6298],
  'Europe/London': [51.5072, -0.1276],
  'Europe/Berlin': [52.52, 13.405],
  'Asia/Singapore': [1.3521, 103.8198],
  'Asia/Tokyo': [35.6762, 139.6503],
};

const WEATHER_CACHE_KEY = 'pg_minimal_sky_weather_v1';

export function getPeriodFromHour(hour: number): DayPeriod {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

export function getGreetingForPeriod(period: DayPeriod): string {
  switch (period) {
    case 'morning':
      return 'Good Morning';
    case 'afternoon':
      return 'Good Afternoon';
    case 'evening':
      return 'Good Evening';
    case 'night':
      return 'Good Night';
  }
}

export function mapWmoCodeToCondition(code: number): { condition: SkyCondition; label: string } {
  if (code >= 95) return { condition: 'storm', label: 'Stormy' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { condition: 'rain', label: 'Rainy' };
  }
  if (code >= 2) return { condition: 'cloudy', label: 'Cloudy' };
  return { condition: 'clear', label: 'Clear' };
}

export function getDefaultSkyState(date = new Date()): SkyWeatherState {
  const hour = date.getHours();
  const period = getPeriodFromHour(hour);
  const isDay = hour >= 6 && hour < 18;
  return {
    period,
    condition: 'clear',
    isDay,
    greeting: getGreetingForPeriod(period),
    label: period === 'evening' ? 'Clear evening' : period === 'night' ? 'Clear night' : 'Clear sky',
    tempC: null,
  };
}

export async function fetchLocalSkyWeather(): Promise<SkyWeatherState> {
  const fallback = getDefaultSkyState();
  if (typeof window === 'undefined' || typeof fetch !== 'function') return fallback;

  try {
    const cachedRaw = window.sessionStorage.getItem(WEATHER_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { ts: number; data: SkyWeatherState };
      if (Date.now() - cached.ts < 20 * 60 * 1000 && cached.data?.period) {
        return {
          ...cached.data,
          period: fallback.period,
          greeting: fallback.greeting,
        };
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const [lat, lon] = TZ_COORDS[tz] ?? [22.7196, 75.8577]; // Indore, IN default
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3500);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,is_day,temperature_2m`;

    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) return fallback;

    const json = (await res.json()) as {
      current?: { weather_code?: number; is_day?: number; temperature_2m?: number };
    };
    const code = typeof json.current?.weather_code === 'number' ? json.current.weather_code : 0;
    const mapped = mapWmoCodeToCondition(code);
    const isDay =
      typeof json.current?.is_day === 'number' ? json.current.is_day === 1 : fallback.isDay;
    const tempC =
      typeof json.current?.temperature_2m === 'number'
        ? Math.round(json.current.temperature_2m)
        : null;

    const result: SkyWeatherState = {
      period: fallback.period,
      condition: mapped.condition,
      isDay,
      greeting: fallback.greeting,
      label: mapped.label,
      tempC,
    };

    try {
      window.sessionStorage.setItem(
        WEATHER_CACHE_KEY,
        JSON.stringify({ ts: Date.now(), data: result })
      );
    } catch {
      // ignore storage errors
    }
    return result;
  } catch {
    return fallback;
  }
}
