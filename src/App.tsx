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

  useEffect(() => {
    const getNewForecast = async () => {
      const newForecast = await getForecastByCity(searchCity, UNIT_SYSTEM[unitSystem]);
      setForecast(newForecast.forecast);
    };
    getNewForecast();
  }, [searchCity, unitSystem]);

  const handleSearch = (e: React.SubmitEvent) => {
    e.preventDefault();
    setSearchCity(citySearchInput);
  };
  const handleInputSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchQuery = e.target.value.trim();
    if (newSearchQuery !== citySearchInput) {
      setCitySearchInput(newSearchQuery);
    }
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
      <WeatherSection forecast={forecast} />
    </main>
  );
}
