import { weatherCodeToInfo } from "./weatherCodes.js";

function timezoneTip(utcOffset) {
  const myOffset = -new Date().getTimezoneOffset() * 60;
  const diff = (utcOffset - myOffset) / 3600;
  if (diff === 0) return "Same time zone as you: no jet lag to worry about.";
  const hours = Math.abs(diff);
  return `Local time is ${hours} hour${hours === 1 ? "" : "s"} ${diff > 0 ? "ahead of" : "behind"} you.`;
}

export function buildTravelTips({ current, days, utcOffset }) {
  const tips = [];
  const add = (icon, text) => tips.push({ icon, text });

  const { group } = weatherCodeToInfo(current.weather_code, current.is_day);
  const temp = current.temperature_2m;
  const maxRain = Math.max(...days.map((day) => day.rainChance));
  const uv = days[0].uv;

  if (group === "storm") add("bi-cloud-lightning-rain", "Thunderstorms around: check local alerts and have an indoor plan ready.");
  if (group === "rain" || maxRain >= 50) add("bi-umbrella", `Up to ${maxRain}% chance of rain this week, so pack an umbrella or a rain jacket.`);
  if (group === "snow") add("bi-snow2", "Snow is expected: bring waterproof boots and allow extra travel time.");
  if (temp >= 28) add("bi-cup-straw", "It's hot! Carry a refillable water bottle and plan outdoor visits for the morning or evening.");
  else if (temp <= 0) add("bi-thermometer-snow", "Freezing temperatures: pack thermal layers, gloves and a hat. Watch out for ice.");
  else if (temp <= 10) add("bi-thermometer-low", "Chilly weather: bring a warm coat and layers you can take off indoors.");
  if (uv >= 6) add("bi-brightness-high", `UV index is high (${Math.round(uv)}): use SPF 50 sunscreen and wear sunglasses.`);
  if (current.wind_speed_10m >= 30) add("bi-wind", "Strong winds: a windproof jacket will help and umbrellas may struggle.");
  if (current.relative_humidity_2m >= 80 && temp >= 20) add("bi-moisture", "Humid air: light, breathable clothes will keep you comfortable.");
  if (group === "clear" && temp > 10 && temp < 28) add("bi-person-walking", "Great conditions for walking tours and exploring outdoors.");
  add("bi-clock", timezoneTip(utcOffset));

  return tips;
}
