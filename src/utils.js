import sunnyImg from "../img/sunny.png";
import cloudyImg from "../img/cloudy.png";
import rainImg from "../img/rain.png";
import snowImg from "../img/snow.png";

const ICON_IMAGES = {
  sunny: sunnyImg,
  cloudy: cloudyImg,
  rain: rainImg,
  snow: snowImg,
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function convertDate(time) {
  return time * 1000;
}

export function getTodayDateString() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
}

export function formatDayLabel(unixTime) {
  const date = new Date(unixTime * 1000);
  const today = new Date();
  if (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  ) {
    return "Today:";
  }
  return DAY_NAMES[date.getDay()] + ":";
}

export function getIconPath(icon) {
  return ICON_IMAGES[icon];
}

export function formatLocation(geo) {
  const parts = [geo.city];
  if (geo.regionCode) parts.push(geo.regionCode);
  else if (geo.region) parts.push(geo.region);
  return parts.join(", ");
}
