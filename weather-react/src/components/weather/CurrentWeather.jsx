import { Box, Stack, Typography } from "@mui/material";
import { compass, convertTemperature, timeOnly } from "../../utils/format.js";
import { weatherCodeToInfo } from "../../utils/weatherCodes.js";
import BiIcon from "../common/BiIcon.jsx";
import SectionCard from "../common/SectionCard.jsx";

const GRADIENTS = {
  clear: "linear-gradient(135deg, #f59e0b, #f97360)",
  cloudy: "linear-gradient(135deg, #64748b, #0f766e)",
  fog: "linear-gradient(135deg, #94a3b8, #64748b)",
  rain: "linear-gradient(135deg, #0369a1, #1e3a8a)",
  snow: "linear-gradient(135deg, #7dd3fc, #6366f1)",
  storm: "linear-gradient(135deg, #334155, #4c1d95)",
  night: "linear-gradient(135deg, #1e293b, #312e81)",
};

function DetailRow({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: 1,
        px: 3,
        py: 1.5,
        fontSize: "0.92rem",
        borderBottom: 1,
        borderColor: "divider",
        "&:nth-of-type(odd)": { borderRight: { sm: "1px solid #e2e8f0" } },
      }}
    >
      <Box component="span" sx={{ color: "text.secondary" }}>
        <BiIcon name={icon} sx={{ mr: 0.6, color: "primary.main" }} />
        {label}
      </Box>
      <strong>{value}</strong>
    </Box>
  );
}

export default function CurrentWeather({ current, today }) {
  const info = weatherCodeToInfo(current.weather_code, current.is_day);
  const gradient = current.is_day === 0 && info.group === "clear" ? "night" : info.group;

  const details = [
    { icon: "bi-thermometer-half", label: "Feels like", value: `${convertTemperature(current.apparent_temperature)}°C` },
    { icon: "bi-droplet", label: "Humidity", value: `${current.relative_humidity_2m}%` },
    { icon: "bi-wind", label: "Wind", value: `${Math.round(current.wind_speed_10m)} km/h ${compass(current.wind_direction_10m)}` },
    { icon: "bi-cloud-rain", label: "Precipitation", value: `${current.precipitation} mm` },
    { icon: "bi-sunrise", label: "Sunrise", value: timeOnly(today.sunrise) },
    { icon: "bi-sunset", label: "Sunset", value: timeOnly(today.sunset) },
  ];

  return (
    <SectionCard header={<Typography variant="h3">Current weather</Typography>}>
      <Box sx={{ px: 3, py: 4, color: "#fff", background: GRADIENTS[gradient] }}>
        <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
          <BiIcon name={info.icon} sx={{ fontSize: "4.5rem", lineHeight: 1 }} />
          <div>
            <Typography sx={{ fontFamily: "h1.fontFamily", fontSize: { xs: "3rem", sm: "3.6rem" }, fontWeight: 700, lineHeight: 1 }}>
              {convertTemperature(current.temperature_2m)}
              <Box component="sup" sx={{ fontSize: "1.4rem", fontWeight: 500, verticalAlign: "top" }}>°C</Box>
            </Typography>
            <Typography sx={{ mt: 0.5, fontSize: "1.1rem", fontWeight: 500 }}>{info.label}</Typography>
          </div>
        </Stack>
        <Typography sx={{ mt: 2, fontWeight: 500 }}>
          H: {convertTemperature(today.max)}° · L: {convertTemperature(today.min)}°
        </Typography>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
        {details.map((detail) => <DetailRow key={detail.label} {...detail} />)}
      </Box>
    </SectionCard>
  );
}
