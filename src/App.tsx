/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import React, { useEffect, useState } from 'react';
import { UNIT_SYSTEM, type forecast } from './types';
import useLocalStorage from './hooks/useLocalStorage.ts';
import getForecastByCity from './utilities/getWeatherByCity.ts';
import UnitSelector from './components/UnitSelector.tsx';
import WeatherSection from './components/WeatherSection.tsx';

export function App() {
  const [searchCity, setSearchCity] = useLocalStorage<string>('searchCity', '');
  const [unitSystem, setUnitSystem] = useLocalStorage<'metric' | 'imperial'>('units', 'metric');
  const [citySearchInput, setCitySearchInput] = useState(searchCity);
  const [forecast, setForecast] = useState<forecast | null>(null);
  const [, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!searchCity) {
      return;
    }

    const controller = new AbortController();

    (async () => {
      try {
        const { forecast } = await getForecastByCity(
          searchCity,
          UNIT_SYSTEM[unitSystem],
          controller.signal,
        );
        setForecast(forecast);
      } catch (e) {
        if (controller.signal.aborted) {
          return;
        }
        setError(() => {
          throw e;
        });
      }
    })();

    return () => controller.abort();
  }, [searchCity, unitSystem]);

  const handleSearch = (e: React.SubmitEvent) => {
    e.preventDefault();
    setSearchCity(citySearchInput.trim());
  };
  const handleInputSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCitySearchInput(e.target.value);
  };
  return (
    <main>
      <h1>Weather Dashboard — {searchCity ? searchCity : 'Input City Name'}</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter City"
          value={citySearchInput}
          onChange={handleInputSearch}
        />
        <button type="submit">Search</button>
      </form>
      <UnitSelector value={unitSystem} onChange={setUnitSystem} />
      {forecast && <WeatherSection forecast={forecast} />}
    </main>
  );
}
