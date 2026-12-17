/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import styles from './App.module.scss';
import { useEffect, useState } from 'react';
import { UNIT_SYSTEM, type forecast } from './types';
import useLocalStorage from './hooks/useLocalStorage.ts';
import getForecastByCity from './utilities/getWeatherByCity.ts';
import UnitSelector from './components/UnitSelector.tsx';
import WeatherSection from './components/WeatherSection.tsx';
import SearchForm from './components/SearchForm.tsx';
import TestError from './components/TestError.tsx';

export function App() {
  const [searchCity, setSearchCity] = useLocalStorage<string>('searchCity', '');
  const [unitSystem, setUnitSystem] = useLocalStorage<'metric' | 'imperial'>('units', 'metric');
  const [forecast, setForecast] = useState<forecast | null>(null);
  const [, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!searchCity) return;

    const controller = new AbortController();

    (async () => {
      try {
        const { forecast: nextForecast } = await getForecastByCity(
          searchCity,
          UNIT_SYSTEM[unitSystem],
          controller.signal,
        );
        setForecast(nextForecast);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(() => {
          throw e;
        });
      }
    })();

    return () => controller.abort();
  }, [searchCity, unitSystem]);

  return (
    <main className={styles.app}>
      <h1 className={styles.title}>
        Weather Dashboard — {searchCity ? searchCity : 'Input City Name'}
      </h1>
      <div className={styles.controls}>
        <SearchForm initialCity={searchCity} onSearch={setSearchCity} />
        <UnitSelector value={unitSystem} onChange={setUnitSystem} />
      </div>
      {forecast && <WeatherSection forecast={forecast} />}
      <TestError />
    </main>
  );
}
