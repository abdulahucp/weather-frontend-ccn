import { Component, inject, signal } from '@angular/core';
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly weather = inject(WeatherService).getDashboardWeather();
  protected readonly isCelsius = signal(false);

  protected setUnit(celsius: boolean): void {
    this.isCelsius.set(celsius);
  }

  protected temperature(fahrenheit: number): number {
    return this.isCelsius()
      ? Math.round(((fahrenheit - 32) * 5) / 9)
      : fahrenheit;
  }
}
