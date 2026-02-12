import { getForecastForZip } from "./api";
import { formatDayLabel, getIconPath, formatLocation } from "./utils";

const DEFAULT_ZIP = "90210";

function renderForecastCards(days) {
  return days
    .map(
      (day) => `
    <div class="day-card">
      <div class="day-header">${formatDayLabel(day.time)}</div>
      <div class="day-body">
        <div class="day-condition">
          <img class="day-condition-icon" src="${getIconPath(day.icon)}" alt="${day.icon}" />
          <span>${day.summary}</span>
        </div>
        <div class="day-temp">
          <span class="high">${Math.round(day.temperatureHigh)}°</span>
          <span> / </span>
          <span class="low">${Math.round(day.temperatureLow)}° F</span>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

getForecastForZip(DEFAULT_ZIP)
  .then(({ geo, forecast }) => {
    const headerTitle = document.getElementById("header-title");
    headerTitle.textContent = "WEATHER FORECAST FOR " + formatLocation(geo);

    const content = document.getElementById("content");
    const days = forecast.daily?.data?.slice(0, 3) || [];

    if (days.length === 0) {
      content.className = "error";
      content.innerHTML = "<p>No forecast data available.</p>";
      return;
    }

    content.className = "";
    content.innerHTML = `<div class="forecast-grid">${renderForecastCards(days)}</div>`;
  })
  .catch((err) => {
    console.error(err);
    const content = document.getElementById("content");
    content.className = "error";
    content.innerHTML = `<p>Error: ${err.message}</p>`;
  });
