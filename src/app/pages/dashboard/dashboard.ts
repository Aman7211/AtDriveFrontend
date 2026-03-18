 import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  weatherData: any;
  loading = true;
  error = '';

  lat = 28.6139;
  lon = 77.2090;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      const cached = localStorage.getItem('weather');

      if (cached) {
        this.weatherData = JSON.parse(cached);
        this.loading = false;
      }

      this.getWeather();
    }

  }

  getWeather() {

    const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${this.lat}&longitude=${this.lon}&daily=temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`;

    fetch(url)
      .then(res => res.json())
      .then(data => {

        this.weatherData = data.daily;

        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('weather', JSON.stringify(this.weatherData));
        }

        this.loading = false;

      })
      .catch(() => {
        this.error = "Weather API failed";
        this.loading = false;
      });
  }
}