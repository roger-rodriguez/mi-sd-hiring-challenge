import { request } from "./client";
import { GEO_URL, WEATHER_URL } from "../config/api";

export async function fetchLocation(zipCode) {
  const params = new URLSearchParams({ zip_code: String(zipCode).trim() });
  return request(`${GEO_URL}?${params}`, `geolocation (${zipCode})`);
}

export async function fetchWeather(latitude, longitude, date) {
  const params = new URLSearchParams({ latitude, longitude, date });
  return request(`${WEATHER_URL}?${params}`, `forecast (${latitude}, ${longitude})`);
}
