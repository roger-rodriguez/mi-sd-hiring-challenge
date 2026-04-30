import sunny from "../../img/sunny.png";
import snow from "../../img/snow.png";
import rain from "../../img/rain.png";
import cloudy from "../../img/cloudy.png";

const WEATHER_ICONS = { sunny, snow, rain, cloudy };

const WEATHER_CONDITIONS = {
  sunny: "Clear",
  snow: "Snow",
  rain: "Rain",
  cloudy: "Partly Cloudy",
};

export function getUpcomingDays(forecastData, maxDays = 3) {
  return forecastData?.daily?.data?.slice(0, maxDays) ?? [];
}

export function getIconSrc(iconKey) {
  return WEATHER_ICONS[iconKey] ?? WEATHER_ICONS.sunny;
}

export function getConditionLabel(icon, summary) {
  return WEATHER_CONDITIONS[icon] ?? summary ?? "Clear";
}
