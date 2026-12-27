import { Box, Grid, Typography } from "@mui/material";
import { convertTemperature, formatDate, timeOnly, uvLevel } from "../../utils/format.js";
import { weatherCodeToInfo } from "../../utils/weatherCodes.js";
import BiIcon from "../common/BiIcon.jsx";
import StatTile from "../common/StatTile.jsx";

export default function DayDetail({ day, unit }) {
  const info = weatherCodeToInfo(day.code);
  const items = [
    { icon: "bi-thermometer-half", label: "High / Low", value: `${convertTemperature(day.max, unit)}° / ${convertTemperature(day.min, unit)}°` },
    { icon: "bi-wind", label: "Max wind", value: `${Math.round(day.wind)} km/h` },
    { icon: "bi-brightness-high", label: "UV index", value: `${Math.round(day.uv)} · ${uvLevel(day.uv)}` },
    { icon: "bi-cloud-rain", label: "Rain total", value: `${day.rainSum} mm` },
    { icon: "bi-sunrise", label: "Sunrise", value: timeOnly(day.sunrise) },
    { icon: "bi-sunset", label: "Sunset", value: timeOnly(day.sunset) },
  ];

  return (
    <Box sx={{ mt: 3, p: 3, borderRadius: "14px", bgcolor: "surfaceAlt" }}>
      <Typography variant="h4">
        <BiIcon name={info.icon} /> {formatDate(day.date, { weekday: "long", day: "numeric", month: "long" })}
      </Typography>
      <Typography variant="body2" color="text.secondary">{info.label}</Typography>
      <Grid container spacing={1.5} sx={{ mt: 2 }}>
        {items.map((item) => (
          <Grid key={item.label} size={{ xs: 12, sm: 6, md: 2 }}>
            <StatTile small {...item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
