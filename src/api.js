import { getTodayDateString } from "./utils";

const GEO_URL = "https://se-weather-api.herokuapp.com/api/v1/geo";
const FORECAST_URL = "https://se-weather-api.herokuapp.com/api/v1/forecast";

function fetchGeo(zipCode) {
  const url = `${GEO_URL}?zip_code=${encodeURIComponent(zipCode)}`;
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Geo request failed: ${res.status}`);
    return res.json();
  });
}

function fetchForecast(latitude, longitude, date) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    date,
  });
  const url = `${FORECAST_URL}?${params}`;
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Forecast request failed: ${res.status}`);
    return res.json();
  });
}

export function getForecastForZip(zipCode) {
  return fetchGeo(zipCode).then((geo) => {
    const lat = geo.latitude;
    const lon = geo.longitude;
    if (lat == null || lon == null) {
      throw new Error("Geo response missing latitude or longitude");
    }
    const date = getTodayDateString();
    return fetchForecast(lat, lon, date).then((forecast) => ({
      geo,
      forecast,
    }));
  });
}
