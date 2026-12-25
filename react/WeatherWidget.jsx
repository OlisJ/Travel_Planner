const { useState, useEffect } = React;

const UNIT_KEY = "wanderly:unit";

const codeInfo = (code) =>
  window.weatherCodeToInfo ? window.weatherCodeToInfo(code) : { label: "—", icon: "bi-thermometer-half" };

function convert(celsius, unit) {
  return Math.round(unit === "F" ? (celsius * 9) / 5 + 32 : celsius);
}

function uvLevel(uv) {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very high";
  return "Extreme";
}

function ForecastDay({ day, index, unit, weekMin, weekMax, selected, onSelect }) {
  const info = codeInfo(day.code);
  const range = weekMax - weekMin || 1;
  const left = ((day.min - weekMin) / range) * 100;
  const width = ((day.max - day.min) / range) * 100;

  return (
    <button
      type="button"
      className={"fc-day" + (selected ? " selected" : "")}
      style={{ animationDelay: `${index * 70}ms` }}
      onClick={() => onSelect(index)}
      aria-pressed={selected}
    >
      <span className="fc-day-name">{index === 0 ? "Today" : day.date.toLocaleDateString("en-GB", { weekday: "short" })}</span>
      <span className="fc-day-date">{day.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
      <i className={`fc-day-icon bi ${info.icon}`} title={info.label} aria-label={info.label}></i>
      <span className="fc-temps">
        <strong>{convert(day.max, unit)}°</strong>
        <span>{convert(day.min, unit)}°</span>
      </span>
      <span className="fc-bar" aria-hidden="true">
        <span className="fc-bar-fill" style={{ left: `${left}%`, width: `${Math.max(width, 6)}%` }}></span>
      </span>
      <span className="fc-rain"><i className="bi bi-droplet"></i> {day.rainChance ?? 0}%</span>
    </button>
  );
}

function DayDetail({ day, unit }) {
  const info = codeInfo(day.code);
  const items = [
    { icon: "bi-thermometer-half", label: "High / Low", value: `${convert(day.max, unit)}° / ${convert(day.min, unit)}°` },
    { icon: "bi-wind", label: "Max wind", value: `${Math.round(day.wind)} km/h` },
    { icon: "bi-brightness-high", label: "UV index", value: `${Math.round(day.uv)} · ${uvLevel(day.uv)}` },
    { icon: "bi-cloud-rain", label: "Rain total", value: `${day.rainSum} mm` },
    { icon: "bi-sunrise", label: "Sunrise", value: day.sunrise.slice(11, 16) },
    { icon: "bi-sunset", label: "Sunset", value: day.sunset.slice(11, 16) }
  ];

  return (
    <div className="fc-detail" key={day.date.toISOString()}>
      <h4>
        <i className={`bi ${info.icon}`}></i> {day.date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
      </h4>
      <p className="text-sm">{info.label}</p>
      <div className="fc-detail-grid">
        {items.map((item) => (
          <div className="stat" key={item.label}>
            <div className="stat-label"><i className={`bi ${item.icon}`}></i> {item.label}</div>
            <div className="stat-value">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ForecastSkeleton() {
  return (
    <div className="fc-days">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="skeleton fc-skeleton-card"></div>
      ))}
    </div>
  );
}

function WeatherWidget() {
  const [data, setData] = useState(window.latestWeather || null);
  const [unit, setUnit] = useState(() => localStorage.getItem(UNIT_KEY) || "C");
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    function handleWeather(e) {
      setData(e.detail);
      setSelected(0);
    }
    window.addEventListener("city:weather", handleWeather);
    if (window.latestWeather) setData(window.latestWeather);
    return () => window.removeEventListener("city:weather", handleWeather);
  }, []);

  useEffect(() => {
    localStorage.setItem(UNIT_KEY, unit);
  }, [unit]);

  if (!data) return <ForecastSkeleton />;

  const d = data.daily;
  const days = d.time.slice(0, 5).map((t, i) => ({
    date: new Date(t + "T00:00"),
    code: d.weather_code[i],
    max: d.temperature_2m_max[i],
    min: d.temperature_2m_min[i],
    rainChance: d.precipitation_probability_max[i],
    rainSum: d.precipitation_sum[i],
    wind: d.wind_speed_10m_max[i],
    uv: d.uv_index_max[i] || 0,
    sunrise: d.sunrise[i],
    sunset: d.sunset[i]
  }));

  const weekMin = Math.min(...days.map((x) => x.min));
  const weekMax = Math.max(...days.map((x) => x.max));

  return (
    <div>
      <div className="fc-top">
        <p>
          Forecast for <strong className="text-primary">{data.city.name}</strong>
          {data.city.country ? `, ${data.city.country}` : ""}. Click a day for details.
        </p>
        <div className="tabs" role="group" aria-label="Temperature unit">
          {["C", "F"].map((u) => (
            <button key={u} type="button" className={"tab" + (unit === u ? " active" : "")} onClick={() => setUnit(u)}>
              °{u}
            </button>
          ))}
        </div>
      </div>

      <div className="fc-days" key={data.city.name}>
        {days.map((day, i) => (
          <ForecastDay
            key={i}
            day={day}
            index={i}
            unit={unit}
            weekMin={weekMin}
            weekMax={weekMax}
            selected={selected === i}
            onSelect={setSelected}
          />
        ))}
      </div>

      {days[selected] && <DayDetail day={days[selected]} unit={unit} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("forecast-root")).render(<WeatherWidget />);
