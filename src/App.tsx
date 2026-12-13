/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import { useEffect, useState } from 'react';
import React from 'react';
import useLocalStorage from './hooks/useLocalStorage.ts';
import getForecastByCity from './utilities/getWeatherByCity.ts';

type forecast = {
  current: {
    apparent_temperature: number;
    temperature_2m: number;
    wind_speed_10m: number;
  };
};

export function App() {
  const [searchCity, setSearchCity] = useLocalStorage<string>('searchCity', '');
  const [searchQuery, setSearchQuery] = useState(searchCity);
  const [forecast, setForecast] = useState<forecast | null>(null);

  useEffect(() => {
    const getNewForecast = async () => {
      const newForecast = await getForecastByCity(searchCity);
      setForecast(newForecast.forecast);
    };
    getNewForecast();
  }, [searchCity]);

  const handleSearch = (e: React.SubmitEvent) => {
    e.preventDefault();
    console.log(searchCity);
    setSearchCity(searchQuery);
  };

  const handleInputSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchQuery = e.target.value.trim();
    if (newSearchQuery !== searchQuery) {
      setSearchQuery(newSearchQuery);
    }
  };

  console.log(forecast?.current?.apparent_temperature);

  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          name="search-input"
          placeholder="Enter City"
          value={searchQuery}
          onChange={handleInputSearch}
        />
        <button type="submit">Search</button>
      </form>
      <section>
        <div>{forecast?.current?.apparent_temperature}</div>
      </section>
    </main>
  );
}
