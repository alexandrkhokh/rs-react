import { beforeEach, describe, expect, it, vi } from 'vitest';
import fetchJSON from '../utilities/fetchJSON';
import getForecastByCity from '../utilities/getWeatherByCity';
import { type Options } from '../types';

vi.mock('../utilities/fetchJSON');

const place = { latitude: 52.52437, longitude: 13.41053 };
const forecast = {
  current_units: { temperature_2m: '°C' },
  current: { time: '2026-12-15T12:00', temperature_2m: 3.4 },
};

function mockSuccess() {
  vi.mocked(fetchJSON)
    .mockResolvedValueOnce({ results: [place] })
    .mockResolvedValueOnce(forecast);
}

function getRequestUrl(callIndex: number) {
  const [url] = vi.mocked(fetchJSON).mock.calls[callIndex];
  return new URL(url);
}

function describeDefaultRequest() {
  describe('default request', () => {
    it('requests geocoding first, then forecast', async () => {
      mockSuccess();

      await getForecastByCity('Berlin');

      const [geocoding, forecastUrl] = [getRequestUrl(0), getRequestUrl(1)];
      expect(fetchJSON).toHaveBeenCalledTimes(2);
      expect(geocoding.origin + geocoding.pathname).toBe(
        'https://geocoding-api.open-meteo.com/v1/search',
      );
      expect(forecastUrl.origin + forecastUrl.pathname).toBe(
        'https://api.open-meteo.com/v1/forecast',
      );
    });

    it('builds forecast params from found place', async () => {
      mockSuccess();

      await getForecastByCity('Berlin');

      expect(Object.fromEntries(getRequestUrl(1).searchParams)).toEqual({
        latitude: '52.52437',
        longitude: '13.41053',
        current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m',
        timezone: 'auto',
      });
    });

    it('passes AbortSignal to both requests', async () => {
      mockSuccess();
      const { signal } = new AbortController();

      await getForecastByCity('Berlin', undefined, signal);

      expect(fetchJSON).toHaveBeenNthCalledWith(1, expect.any(String), signal);
      expect(fetchJSON).toHaveBeenNthCalledWith(2, expect.any(String), signal);
    });
  });
}

function describeOptions() {
  describe('options', () => {
    it('adds extra options to forecast query', async () => {
      mockSuccess();
      const options = { temperature_unit: 'fahrenheit' } as Partial<Options>;

      await getForecastByCity('Berlin', options);

      const params = getRequestUrl(1).searchParams;
      expect(params.get('temperature_unit')).toBe('fahrenheit');
      expect(params.get('latitude')).toBe('52.52437');
    });

    it.each([
      ['current', { current: 'temperature_2m' }],
      ['timezone', { timezone: 'Europe/Berlin' }],
    ])('allows options to override %s', async (key, override) => {
      mockSuccess();

      await getForecastByCity('Berlin', override as Partial<Options>);

      expect(getRequestUrl(1).searchParams.get(key)).toBe(override[key as keyof typeof override]);
    });

    it('does not apply options to geocoding request', async () => {
      mockSuccess();
      const options = { temperature_unit: 'fahrenheit' } as Partial<Options>;

      await getForecastByCity('Berlin', options);

      expect(getRequestUrl(0).searchParams.has('temperature_unit')).toBe(false);
    });
  });
}

function describeResultAndErrors() {
  describe('result and errors', () => {
    it('returns place and forecast', async () => {
      mockSuccess();

      await expect(getForecastByCity('Berlin')).resolves.toEqual({ place, forecast });
    });

    it('throws and skips forecast request when city is not found', async () => {
      vi.mocked(fetchJSON).mockResolvedValueOnce({});

      await expect(getForecastByCity('Атлантида')).rejects.toThrow('Город «Атлантида» не найден');
      expect(fetchJSON).toHaveBeenCalledTimes(1);
    });

    it('propagates forecast request error', async () => {
      vi.mocked(fetchJSON)
        .mockResolvedValueOnce({ results: [place] })
        .mockRejectedValueOnce(new Error('503'));

      await expect(getForecastByCity('Berlin')).rejects.toThrow('503');
    });

    it('propagates geocoding request error and skips forecast', async () => {
      vi.mocked(fetchJSON).mockRejectedValueOnce(new Error('429'));

      await expect(getForecastByCity('Berlin')).rejects.toThrow('429');
      expect(fetchJSON).toHaveBeenCalledTimes(1);
    });
  });
}

describe('getForecastByCity', () => {
  beforeEach(() => vi.resetAllMocks());

  describeDefaultRequest();
  describeOptions();
  describeResultAndErrors();
});
