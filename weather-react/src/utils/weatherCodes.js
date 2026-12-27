// WMO weather codes: https://open-meteo.com/en/docs
// `icon` is a Bootstrap Icons class name.
export function weatherCodeToInfo(code, isDay) {
  const night = isDay === 0;
  const map = {
    0:  { label: "Clear sky",            icon: night ? "bi-moon-stars" : "bi-sun", group: "clear" },
    1:  { label: "Mainly clear",         icon: night ? "bi-cloud-moon" : "bi-cloud-sun", group: "clear" },
    2:  { label: "Partly cloudy",        icon: night ? "bi-cloud-moon" : "bi-cloud-sun", group: "cloudy" },
    3:  { label: "Overcast",             icon: "bi-clouds", group: "cloudy" },
    45: { label: "Fog",                  icon: "bi-cloud-fog2", group: "fog" },
    48: { label: "Freezing fog",         icon: "bi-cloud-fog2", group: "fog" },
    51: { label: "Light drizzle",        icon: "bi-cloud-drizzle", group: "rain" },
    53: { label: "Drizzle",              icon: "bi-cloud-drizzle", group: "rain" },
    55: { label: "Heavy drizzle",        icon: "bi-cloud-rain", group: "rain" },
    56: { label: "Freezing drizzle",     icon: "bi-cloud-sleet", group: "rain" },
    57: { label: "Freezing drizzle",     icon: "bi-cloud-sleet", group: "rain" },
    61: { label: "Light rain",           icon: "bi-cloud-drizzle", group: "rain" },
    63: { label: "Rain",                 icon: "bi-cloud-rain", group: "rain" },
    65: { label: "Heavy rain",           icon: "bi-cloud-rain-heavy", group: "rain" },
    66: { label: "Freezing rain",        icon: "bi-cloud-sleet", group: "rain" },
    67: { label: "Freezing rain",        icon: "bi-cloud-sleet", group: "rain" },
    71: { label: "Light snow",           icon: "bi-cloud-snow", group: "snow" },
    73: { label: "Snow",                 icon: "bi-cloud-snow", group: "snow" },
    75: { label: "Heavy snow",           icon: "bi-snow", group: "snow" },
    77: { label: "Snow grains",          icon: "bi-cloud-snow", group: "snow" },
    80: { label: "Rain showers",         icon: "bi-cloud-rain", group: "rain" },
    81: { label: "Rain showers",         icon: "bi-cloud-rain-heavy", group: "rain" },
    82: { label: "Violent showers",      icon: "bi-cloud-lightning-rain", group: "storm" },
    85: { label: "Snow showers",         icon: "bi-cloud-snow", group: "snow" },
    86: { label: "Heavy snow showers",   icon: "bi-snow", group: "snow" },
    95: { label: "Thunderstorm",         icon: "bi-cloud-lightning-rain", group: "storm" },
    96: { label: "Thunderstorm & hail",  icon: "bi-cloud-hail", group: "storm" },
    99: { label: "Thunderstorm & hail",  icon: "bi-cloud-hail", group: "storm" }
  };
  return map[code] || { label: "Unknown", icon: "bi-thermometer-half", group: "cloudy" };
}
