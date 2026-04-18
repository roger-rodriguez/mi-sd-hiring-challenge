/**
 *
 * @param {number} time - Unix time in seconds returns it in miliseconds
 */
export function convertDate(time) {
  return time * 1000;
}

// Mapping icon images
export function getWeatherIcons(icon) {
  if (!icon) return "img/sunny.png";

  const value = icon.toLowerCase();

  if (value.includes("cloudy")) return "img/cloudy.png";
  if (value.includes("rain")) return "img/rain.png";
  if (value.includes("snow")) return "img/snow.png";
  if (value.includes("clear")) return "img/sunny.png";

  return "img/sunny.png"; // fallback
}