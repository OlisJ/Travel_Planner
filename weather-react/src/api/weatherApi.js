const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const CURRENT_FIELDS =
  "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m";
const DAILY_FIELDS =
  "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max";

export class CityNotFoundError extends Error {}

async function getJson(url, params, signal) {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, { signal });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json();
}

// Turns the API's parallel arrays into one object per day.
function toDays(daily) {
  return daily.time.map((time, i) => ({
    date: new Date(`${time}T00:00`),
    code: daily.weather_code[i],
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
    rainChance: daily.precipitation_probability_max[i] ?? 0,
    rainSum: daily.precipitation_sum[i],
    wind: daily.wind_speed_10m_max[i],
    uv: daily.uv_index_max[i] ?? 0,
    sunrise: daily.sunrise[i],
    sunset: daily.sunset[i],
  }));
}

export async function fetchCityWeather(name, signal) {
  const geo = await getJson(GEO_URL, { name, count: 1, language: "en", format: "json" }, signal);
  const city = geo.results?.[0];
  if (!city) throw new CityNotFoundError(name);

  const weather = await getJson(
    WEATHER_URL,
    {
      latitude: city.latitude,
      longitude: city.longitude,
      current: CURRENT_FIELDS,
      daily: DAILY_FIELDS,
      timezone: "auto",
      forecast_days: 5,
    },
    signal
  );

  return {
    city,
    current: weather.current,
    days: toDays(weather.daily),
    timezone: weather.timezone,
    utcOffset: weather.utc_offset_seconds,
  };
}
