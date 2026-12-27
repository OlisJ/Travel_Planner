import { Box, Grid, Stack, Typography } from "@mui/material";
import useNow from "../../hooks/useNow.js";
import { formatDate } from "../../utils/format.js";
import SectionCard from "../common/SectionCard.jsx";
import StatTile from "../common/StatTile.jsx";

// Separate component so that only this tile re-renders every second.
function LocalTimeTile({ timezone }) {
  const now = useNow();
  return (
    <StatTile
      icon="bi-clock"
      label="Local time"
      value={now.toLocaleTimeString("en-GB", { timeZone: timezone })}
      note={formatDate(now, { timeZone: timezone, weekday: "long", day: "numeric", month: "long" })}
    />
  );
}

export default function CityOverview({ city, timezone }) {
  const stats = [
    { icon: "bi-people", label: "Population", value: city.population?.toLocaleString("en-US") ?? "—" },
    { icon: "bi-globe2", label: "Timezone", value: timezone.replace(/_/g, " ") },
    { icon: "bi-geo-alt", label: "Coordinates", value: `${city.latitude.toFixed(2)}°, ${city.longitude.toFixed(2)}°` },
    { icon: "bi-triangle", label: "Elevation", value: city.elevation != null ? `${Math.round(city.elevation)} m` : "—" },
  ];
  const tileSize = { xs: 12, sm: 6, md: 3 };

  const header = (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      {city.country_code && (
        <Box
          component="img"
          src={`https://flagcdn.com/w80/${city.country_code.toLowerCase()}.png`}
          alt={city.country ?? ""}
          sx={{ width: 52, height: 36, objectFit: "cover", borderRadius: "6px", boxShadow: 1 }}
        />
      )}
      <div>
        <Typography variant="h2">{city.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {[city.admin1, city.country].filter(Boolean).join(", ")}
        </Typography>
      </div>
    </Stack>
  );

  return (
    <SectionCard header={header}>
      <Grid container spacing={3} sx={{ p: 3 }}>
        <Grid size={tileSize}><LocalTimeTile timezone={timezone} /></Grid>
        {stats.map((stat) => (
          <Grid key={stat.label} size={tileSize}><StatTile {...stat} /></Grid>
        ))}
      </Grid>
    </SectionCard>
  );
}
