import { afterEach, describe, expect, it, vi } from 'vitest';
import fetchJSON from '../utilities/fetchJSON';

const FORECAST_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m';

const forecastResponse = {
  latitude: 52.52,
  longitude: 13.419998,
  current_units: { temperature_2m: '°C' },
  current: { time: '2026-12-15T12:00', interval: 900, temperature_2m: 3.4 },
};

function mockFetch(response: Partial<Response>) {
  const spy = vi.fn().mockResolvedValue(response);
  vi.stubGlobal('fetch', spy);
  return spy;
}

function mockOkFetch(body: unknown = forecastResponse) {
  return mockFetch({ ok: true, json: vi.fn().mockResolvedValue(body) });
}

function describeSuccess() {
  describe('success', () => {
    it('returns parsed forecast response', async () => {
      mockOkFetch();

      await expect(fetchJSON(FORECAST_URL)).resolves.toEqual(forecastResponse);
    });

    it('calls fetch with url and undefined signal by default', async () => {
      const fetchSpy = mockOkFetch();

      await fetchJSON(FORECAST_URL);

      expect(fetchSpy).toHaveBeenCalledExactlyOnceWith(FORECAST_URL, { signal: undefined });
    });

    it('passes provided AbortSignal to fetch', async () => {
      const fetchSpy = mockOkFetch();
      const { signal } = new AbortController();

      await fetchJSON(FORECAST_URL, signal);

      expect(fetchSpy).toHaveBeenCalledWith(FORECAST_URL, { signal });
    });
  });
}

function describeHttpErrors() {
  describe('http errors', () => {
    it('throws status for 400 with Open-Meteo error body and skips parsing', async () => {
      const json = vi.fn().mockResolvedValue({ error: true, reason: 'Latitude must be in range' });
      mockFetch({ ok: false, status: 400, json });

      await expect(fetchJSON(FORECAST_URL)).rejects.toThrow('400');
      expect(json).not.toHaveBeenCalled();
    });

    it.each([429, 500, 503])('throws Error with status %i', async (status) => {
      mockFetch({ ok: false, status });

      await expect(fetchJSON(FORECAST_URL)).rejects.toThrow(String(status));
    });
  });
}

function describeFailures() {
  describe('failures', () => {
    it('propagates network error', async () => {
      vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

      await expect(fetchJSON(FORECAST_URL)).rejects.toThrow('Failed to fetch');
    });

    it('propagates invalid JSON error', async () => {
      mockFetch({
        ok: true,
        json: vi.fn().mockRejectedValue(new SyntaxError('Unexpected token')),
      });

      await expect(fetchJSON(FORECAST_URL)).rejects.toBeInstanceOf(SyntaxError);
    });

    it('rejects with AbortError when signal is aborted', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn(
          (_url: string, { signal }: RequestInit) =>
            new Promise((_, reject) => {
              signal?.addEventListener('abort', () => reject(signal.reason));
            }),
        ),
      );
      const controller = new AbortController();

      const promise = fetchJSON(FORECAST_URL, controller.signal);
      controller.abort(new DOMException('Aborted', 'AbortError'));

      await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
    });
  });
}

describe('fetchJSON', () => {
  afterEach(() => vi.unstubAllGlobals());

  describeSuccess();
  describeHttpErrors();
  describeFailures();
});
