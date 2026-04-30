import { getUpcomingDays, getIconSrc, getConditionLabel } from "../utils/weather";
import { formatLocation } from "../utils/location";
import { formatDayName } from "../utils/date";
import { displayError } from "./status";

function buildCard(day) {
  return `
    <div class="forecast-card">
      <div class="card-day">${formatDayName(day.time)}</div>
      <div class="card-body">
        <img class="weather-icon" src="${getIconSrc(day.icon)}" alt="${day.icon ?? "Weather icon"}" />
        <div class="card-details">
          <div class="condition">${getConditionLabel(day.icon, day.summary)}</div>
          <div class="temperature">
            <strong>${Math.round(day.temperatureHigh)}°</strong> / ${Math.round(day.temperatureLow)}° F
          </div>
        </div>
      </div>
    </div>`;
}

export function displayForecast(geo, forecast) {
  const titleEl = document.getElementById("location-heading");
  const bodyEl = document.getElementById("forecast-body");
  const days = getUpcomingDays(forecast, 3);

  titleEl.textContent = `WEATHER FORECAST FOR ${formatLocation(geo).toUpperCase()}`;

  if (days.length === 0) {
    displayError("No forecast data available", "forecast-body");
    return;
  }

  bodyEl.innerHTML = `<div class="forecast-grid">${days.map(buildCard).join("")}</div>`;
}