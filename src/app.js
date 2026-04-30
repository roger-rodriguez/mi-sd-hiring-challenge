import { fetchLocation, fetchWeather } from "./api/weather";
import { DEFAULT_ZIP } from "./config/api";
import { applyTheme } from "./config/theme";
import { getToday } from "./utils/date";
import { isValidZip } from "./utils/validation";
import { displayLoader, displayError } from "./ui/status";
import { displayForecast } from "./ui/forecast";

async function loadWeatherData(zip) {
  const geo = await fetchLocation(zip);
  const forecast = await fetchWeather(geo.latitude, geo.longitude, getToday());
  return { geo, forecast };
}

async function init() {
  applyTheme();
  displayLoader("Loading Forecast....", "forecast-body");

  if (!isValidZip(DEFAULT_ZIP)) {
    displayError(`Invalid ZIP code: ${DEFAULT_ZIP}`, "forecast-body");
    return;
  }

  try {
    const { geo, forecast } = await loadWeatherData(DEFAULT_ZIP);
    displayForecast(geo, forecast);
  } catch (error) {
    displayError(error.message || "Something went wrong", "forecast-body");
  }
}

init();
