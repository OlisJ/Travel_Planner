import { useState } from "react";
import { Alert, AlertTitle, CircularProgress, Collapse, Container, Grid, Link, Stack, Typography } from "@mui/material";
import { DEFAULT_CITY } from "../../constants/cities.js";
import useCityWeather from "../../hooks/useCityWeather.js";
import CityOverview from "./CityOverview.jsx";
import CurrentWeather from "./CurrentWeather.jsx";
import Forecast from "./Forecast.jsx";
import TravelTips from "./TravelTips.jsx";
import WeatherHeader from "./WeatherHeader.jsx";

export default function WeatherPage() {
  const { data, loading, error, search, clearError } = useCityWeather();
  // Keeps the last message on screen while the alert slides closed.
  const [lastError, setLastError] = useState("");
  if (error && error !== lastError) setLastError(error);

  return (
    <>
      <WeatherHeader cityName={data?.city.name ?? DEFAULT_CITY} loading={loading} onSearch={search} />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Collapse in={Boolean(error)} unmountOnExit>
          <Alert severity="error" onClose={clearError} sx={{ mb: 4 }}>
            <AlertTitle>Something went wrong</AlertTitle>
            {lastError}
          </Alert>
        </Collapse>

        {loading && (
          <Stack role="status" spacing={2} sx={{ alignItems: "center", py: 6 }}>
            <CircularProgress />
            <Typography color="text.secondary">Fetching the latest weather…</Typography>
          </Stack>
        )}

        {data && !loading && (
          <Stack spacing={4}>
            <CityOverview city={data.city} timezone={data.timezone} />
            <Grid container spacing={3} sx={{ alignItems: "flex-start" }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <CurrentWeather current={data.current} today={data.days[0]} />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TravelTips weather={data} />
              </Grid>
            </Grid>
            <Forecast city={data.city} days={data.days} />
          </Stack>
        )}

        <Typography variant="body2" color="text.secondary" sx={{ mt: 4, textAlign: "center" }}>
          Weather data by{" "}
          <Link href="https://open-meteo.com/" target="_blank" rel="noopener" underline="hover">Open-Meteo</Link>.
        </Typography>
      </Container>
    </>
  );
}
