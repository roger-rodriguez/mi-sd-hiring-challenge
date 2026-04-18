import { getWeatherIcons} from "./utils.js";

const app = document.getElementById("app");

export function showError(message) {
    app.innerHTML = `<p style="color:red;">${message}</p>`
}

export function renderWeather({
    city,
    days
}) {
    app.innerHTML = `
    <h1>Weather forecast for ${city}</h1>
    <div class="weather__container">
      ${days
        .map(
          (day) => `
          <div class="weather__card">
            <div class= "weather__header">
                <h3 class="weather__day">${day.label}:</h3>
            </div>
            <div class="weather__info">
                <img
                class="weather__icon"
                src="${getWeatherIcons(day.icon)}"/>
                <div class="weather__details">
                    <p class="weather__description">${day.description}</p>
                    <p class="weather__temp"><strong>${day.temperatureHigh}°</strong> / ${day.temperatureLow}° F</p>
                </div>
            </div>
            
          </div>
        `
        )
        .join("")}
    </div>
  `;
}