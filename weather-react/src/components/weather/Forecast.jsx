import { useState } from "react";
import { Box, Stack, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import useTemperatureUnit from "../../hooks/useTemperatureUnit.js";
import SectionCard from "../common/SectionCard.jsx";
import DayDetail from "./DayDetail.jsx";
import ForecastDay from "./ForecastDay.jsx";

export default function Forecast({ city, days }) {
  const [unit, setUnit] = useTemperatureUnit();
  const [selected, setSelected] = useState(0);

  const weekMin = Math.min(...days.map((day) => day.min));
  const weekMax = Math.max(...days.map((day) => day.max));

  return (
    <SectionCard header={<Typography variant="h3">5-day forecast</Typography>}>
      <Box sx={{ p: 3 }}>
        <Stack
          direction="row"
          useFlexGap
          spacing={1.5}
          sx={{ mb: 3, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography color="text.secondary">
            Forecast for <Box component="strong" sx={{ color: "primary.main" }}>{city.name}</Box>
            {city.country ? `, ${city.country}` : ""}. Click a day for details.
          </Typography>
          <ToggleButtonGroup
            exclusive
            size="small"
            color="primary"
            value={unit}
            onChange={(_, next) => next && setUnit(next)}
            aria-label="Temperature unit"
          >
            <ToggleButton value="C" sx={{ px: 2 }}>°C</ToggleButton>
            <ToggleButton value="F" sx={{ px: 2 }}>°F</ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gap: 1.5,
            gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(5, 1fr)" },
          }}
        >
          {days.map((day, index) => (
            <ForecastDay
              key={day.date.getTime()}
              day={day}
              isToday={index === 0}
              unit={unit}
              weekMin={weekMin}
              weekMax={weekMax}
              selected={index === selected}
              onSelect={() => setSelected(index)}
            />
          ))}
        </Box>

        <DayDetail day={days[selected]} unit={unit} />
      </Box>
    </SectionCard>
  );
}
