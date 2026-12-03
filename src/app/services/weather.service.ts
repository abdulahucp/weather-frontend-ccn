import { Injectable } from '@angular/core';
import { WeatherDashboard } from '../models/weather.model';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  getDashboardWeather(): WeatherDashboard {
    return {
      hourly: [
        { time: 'Now', temperatureF: 66, icon: '☀️', precipitation: 0, current: true },
        { time: '10 AM', temperatureF: 68, icon: '☀️', precipitation: 0 },
        { time: '11 AM', temperatureF: 70, icon: '🌤️', precipitation: 0 },
        { time: '12 PM', temperatureF: 72, icon: '☀️', precipitation: 0 },
        { time: '1 PM', temperatureF: 71, icon: '☀️', precipitation: 0 },
        { time: '2 PM', temperatureF: 70, icon: '🌤️', precipitation: 5 },
        { time: '3 PM', temperatureF: 69, icon: '🌤️', precipitation: 5 },
        { time: '4 PM', temperatureF: 67, icon: '🌤️', precipitation: 10 },
      ],
      daily: [
        { name: 'Today', icon: '☀️', condition: 'Sunny', lowF: 54, highF: 72, rangeStart: 23, rangeWidth: 48 },
        { name: 'Thu', icon: '🌤️', condition: 'Partly cloudy', lowF: 56, highF: 75, rangeStart: 29, rangeWidth: 52 },
        { name: 'Fri', icon: '☀️', condition: 'Mostly sunny', lowF: 55, highF: 76, rangeStart: 27, rangeWidth: 56 },
        { name: 'Sat', icon: '🌥️', condition: 'Cloudy', lowF: 57, highF: 69, rangeStart: 31, rangeWidth: 40 },
        { name: 'Sun', icon: '🌤️', condition: 'Partly cloudy', lowF: 56, highF: 71, rangeStart: 29, rangeWidth: 44 },
        { name: 'Mon', icon: '☀️', condition: 'Sunny', lowF: 55, highF: 74, rangeStart: 27, rangeWidth: 51 },
        { name: 'Tue', icon: '🌤️', condition: 'Mostly sunny', lowF: 56, highF: 73, rangeStart: 29, rangeWidth: 47 },
      ],
      details: [
        { label: 'UV INDEX', value: '6', unit: ' / 10', icon: '☀', description: 'High · wear SPF', progress: 60 },
        { label: 'WIND', value: '8', unit: ' mph', icon: '↗', description: 'Gentle breeze', progress: 32 },
        { label: 'HUMIDITY', value: '48', unit: '%', icon: '⌁', description: 'Comfortable', progress: 48 },
        { label: 'VISIBILITY', value: '10', unit: ' mi', icon: '◉', description: 'Perfectly clear', progress: 88 },
      ],
    };
  }
}
