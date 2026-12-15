import { beforeEach, describe, expect, it, vi } from 'vitest';
import fetchJSON from '../utilities/fetchJSON';
import { getCityCoordinatesByName } from '../utilities/getWeatherByCity';

vi.mock('../utilities/fetchJSON');

const berlin = { latitude: 52.52437, longitude: 13.41053 };

function getRequestUrl(callIndex = 0) {
  const [url] = vi.mocked(fetchJSON).mock.calls[callIndex];
  return new URL(url);
}

function describeRequest() {
  describe('request', () => {
    it('calls geocoding search endpoint with expected params', async () => {
      vi.mocked(fetchJSON).mockResolvedValueOnce({ results: [berlin] });

      await getCityCoordinatesByName('Berlin');

      const url = getRequestUrl();
      expect(url.origin + url.pathname).toBe('https://geocoding-api.open-meteo.com/v1/search');
      expect(Object.fromEntries(url.searchParams)).toEqual({
        name: 'Berlin',
        count: '1',
        language: 'ru',
        format: 'json',
      });
    });

    it.each(['Санкт-Петербург', 'New York', 'Salt & Pepper'])(
      'encodes city name "%s" correctly',
      async (city) => {
        vi.mocked(fetchJSON).mockResolvedValueOnce({ results: [berlin] });

        await getCityCoordinatesByName(city);

        expect(getRequestUrl().searchParams.get('name')).toBe(city);
      },
    );

    it('passes AbortSignal to fetchJSON', async () => {
      vi.mocked(fetchJSON).mockResolvedValueOnce({ results: [berlin] });
      const { signal } = new AbortController();

      await getCityCoordinatesByName('Berlin', signal);

      expect(fetchJSON).toHaveBeenCalledWith(expect.any(String), signal);
    });
  });
}

function describeResult() {
  describe('result', () => {
    it('returns the first place from results', async () => {
      const second = { latitude: 1, longitude: 2 };
      vi.mocked(fetchJSON).mockResolvedValueOnce({ results: [berlin, second] });

      await expect(getCityCoordinatesByName('Berlin')).resolves.toEqual(berlin);
    });

    it.each([
      ['results field is missing', {}],
      ['results is an empty array', { results: [] }],
    ])('throws "not found" error when %s', async (_name, response) => {
      vi.mocked(fetchJSON).mockResolvedValueOnce(response);

      await expect(getCityCoordinatesByName('Атлантида')).rejects.toThrow(
        'Город «Атлантида» не найден',
      );
    });

    it('propagates fetchJSON error', async () => {
      vi.mocked(fetchJSON).mockRejectedValueOnce(new Error('500'));

      await expect(getCityCoordinatesByName('Berlin')).rejects.toThrow('500');
    });
  });
}

describe('getCityCoordinatesByName', () => {
  beforeEach(() => vi.resetAllMocks());

  describeRequest();
  describeResult();
});
