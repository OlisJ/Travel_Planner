import { Box, ButtonBase, Typography } from "@mui/material";
import { convertTemperature, formatDate } from "../../utils/format.js";
import { weatherCodeToInfo } from "../../utils/weatherCodes.js";
import BiIcon from "../common/BiIcon.jsx";

// Shows where the day's temperatures sit within the week's range.
function RangeBar({ day, weekMin, weekMax }) {
  const range = weekMax - weekMin || 1;
  const width = Math.max(((day.max - day.min) / range) * 100, 6);
  const left = Math.min(((day.min - weekMin) / range) * 100, 100 - width);

  return (
    <Box aria-hidden sx={{ position: "relative", width: "80%", height: 6, my: 0.5, borderRadius: 999, bgcolor: "surfaceAlt" }}>
      <Box
        sx={{ position: "absolute", top: 0, bottom: 0, borderRadius: 999, background: "linear-gradient(90deg, #38bdf8, #f97360)" }}
        style={{ left: `${left}%`, width: `${width}%` }}
      />
    </Box>
  );
}

export default function ForecastDay({ day, isToday, unit, weekMin, weekMax, selected, onSelect }) {
  const info = weatherCodeToInfo(day.code);

  return (
    <ButtonBase
      onClick={onSelect}
      aria-pressed={selected}
      sx={{
        flexDirection: "column",
        gap: 0.5,
        px: 1,
        py: 2,
        border: "1.5px solid",
        borderColor: selected ? "primary.main" : "divider",
        borderRadius: "14px",
        bgcolor: selected ? "primary.light" : "background.paper",
        transition: "all 0.25s ease",
        "&:hover, &.Mui-focusVisible": {
          borderColor: "primary.main",
          transform: "translateY(-3px)",
          boxShadow: "0 6px 20px rgba(15, 23, 42, 0.08)",
        },
      }}
    >
      <Typography component="span" sx={{ fontWeight: 600 }}>
        {isToday ? "Today" : formatDate(day.date, { weekday: "short" })}
      </Typography>
      <Typography component="span" variant="caption" color="text.secondary">
        {formatDate(day.date, { day: "numeric", month: "short" })}
      </Typography>
      <BiIcon name={info.icon} label={info.label} sx={{ fontSize: "2.2rem", lineHeight: 1.2, color: "primary.main" }} />
      <Typography component="span" sx={{ fontSize: "0.95rem" }}>
        <strong>{convertTemperature(day.max, unit)}°</strong>{" "}
        <Box component="span" sx={{ color: "text.secondary" }}>{convertTemperature(day.min, unit)}°</Box>
      </Typography>
      <RangeBar day={day} weekMin={weekMin} weekMax={weekMax} />
      <Typography component="span" sx={{ fontSize: "0.8rem", fontWeight: 500, color: "info.main" }}>
        <BiIcon name="bi-droplet" /> {day.rainChance}%
      </Typography>
    </ButtonBase>
  );
}
