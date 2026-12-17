import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import getForecastByCity from '../utilities/getWeatherByCity';

vi.mock('../utilities/getWeatherByCity');

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetAllMocks();
  });

  it('shows placeholder title and does not fetch without saved city', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Weather Dashboard — Input City Name' }),
    ).toBeInTheDocument();
    expect(getForecastByCity).not.toHaveBeenCalled();
    expect(screen.queryByText('Apparent temperature')).not.toBeInTheDocument();
    expect(screen.queryByText('Temperature (2 m)')).not.toBeInTheDocument();
    expect(screen.queryByText('Wind Speed (10 m)')).not.toBeInTheDocument();
  });
});
