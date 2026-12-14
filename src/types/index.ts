export type Options = {
  temperature_unit: 'celsius' | 'fahrenheit';
  wind_speed_unit: 'kmh' | 'ms' | 'mph' | 'kn';
  precipitation_unit: 'mm' | 'inch';
};

export const UNIT_SYSTEM = {
  metric: {
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
  },
  imperial: {
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
  },
} as const;

export type forecast = {
  current: {
    apparent_temperature: number;
    temperature_2m: number;
    wind_speed_10m: number;
  };
  current_units: {
    apparent_temperature: string;
    temperature_2m: string;
    wind_speed_10m: string;
  };
};
