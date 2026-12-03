export interface HourlyForecast {
  time: string;
  temperatureF: number;
  icon: string;
  precipitation: number;
  current?: boolean;
}

export interface DailyForecast {
  name: string;
  icon: string;
  condition: string;
  lowF: number;
  highF: number;
  rangeStart: number;
  rangeWidth: number;
}

export interface WeatherDetail {
  label: string;
  value: string;
  unit: string;
  icon: string;
  description: string;
  progress: number;
}

export interface WeatherDashboard {
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  details: WeatherDetail[];
}