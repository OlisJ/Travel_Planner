const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

export const compass = (degrees) => COMPASS[Math.round(degrees / 45) % 8];

export const timeOnly = (iso) => (iso ? iso.slice(11, 16) : "--");

export const formatDate = (date, options) => date.toLocaleDateString("en-GB", options);

export const convertTemperature = (celsius, unit = "C") =>
  Math.round(unit === "F" ? (celsius * 9) / 5 + 32 : celsius);

export function uvLevel(uv) {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very high";
  return "Extreme";
}
