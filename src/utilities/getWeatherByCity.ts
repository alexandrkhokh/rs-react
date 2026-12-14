import fetchJSON from './fetchJSON.ts';
import { type Options } from '../types';

const geocodingApiUrl = 'https://geocoding-api.open-meteo.com/v1';
const forecastApiUrl = 'https://api.open-meteo.com/v1';

export async function getCityCoordinatesByName(city: string) {
  const geocodingParams = new URLSearchParams({
    name: city,
    count: '1',
    language: 'ru',
    format: 'json',
  });

  const geocodingData: { results: { latitude: string; longitude: string }[] } = await fetchJSON(
    geocodingApiUrl + `/search?${geocodingParams}`,
  );
  const place = geocodingData.results?.[0];

  if (!place) {
    throw new Error(`Город «${city}» не найден`);
  }
  return place;
}

export default async function getForecastByCity(city: string, options?: Partial<Options>) {
  const place = await getCityCoordinatesByName(city);

  const forecastParams = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),

    current: ['temperature_2m', 'apparent_temperature', 'weather_code', 'wind_speed_10m'].join(','),

    ...options,

    timezone: 'auto',
  });

  const forecast = await fetchJSON(forecastApiUrl + `/forecast?${forecastParams}`);

  return { place, forecast };
}
