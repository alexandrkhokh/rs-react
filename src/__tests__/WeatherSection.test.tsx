import { describe, expect } from 'vitest';
import WeatherSection from '../components/WeatherSection.tsx';
import { render, screen } from '@testing-library/react';

const forecast = {
  current: {
    apparent_temperature: 10,
    temperature_2m: 13,
    wind_speed_10m: 5,
  },
  current_units: {
    apparent_temperature: '°C',
    temperature_2m: '°C',
    wind_speed_10m: 'km/h',
  },
};

describe('WeatherSection', () => {
  it('should render forecast info', () => {
    render(<WeatherSection forecast={forecast} />);

    expect(screen.getByText(`Apparent temperature: 10 °C`));
    expect(screen.getByText(`Temperature (2 m): 13 °C`));
    expect(screen.getByText(`Wind Speed (10 m): 5 km/h`));
  });
});
