import { Box, Chip, Container, Stack, Typography } from "@mui/material";
import { POPULAR_CITIES, cityPhotoUrl } from "../../constants/cities.js";
import CitySearchForm from "./CitySearchForm.jsx";

export default function WeatherHeader({ cityName, loading, onSearch }) {
  return (
    <Box
      component="section"
      sx={{
        pt: 8,
        pb: 6,
        color: "#fff",
        backgroundColor: "#334155",
        backgroundImage: `linear-gradient(120deg, rgba(15,23,42,0.75), rgba(15,118,110,0.45)), url("${cityPhotoUrl(cityName)}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.4s ease",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "secondary.main" }}>Weather &amp; City Info</Typography>
        <Typography variant="h1" sx={{ maxWidth: 720 }}>Check the sky before you fly</Typography>
        <Typography sx={{ mt: 2, mb: 3, maxWidth: 600, fontSize: "1.15rem", opacity: 0.88 }}>
          Search any city to see live weather, local time, travel tips and a 5-day forecast.
        </Typography>

        {/* The key resets the field to the city that was actually found. */}
        <CitySearchForm key={cityName} initialValue={cityName} loading={loading} onSearch={onSearch} />

        <Stack direction="row" useFlexGap spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
          {POPULAR_CITIES.map((city) => {
            const active = city.toLowerCase() === cityName.toLowerCase();
            return (
              <Chip
                key={city}
                label={city}
                onClick={() => onSearch(city)}
                aria-pressed={active}
                sx={{
                  fontWeight: 500,
                  border: "1px solid rgba(255,255,255,0.4)",
                  color: active ? "primary.main" : "#fff",
                  bgcolor: active ? "#fff" : "rgba(255,255,255,0.15)",
                  "&:hover, &.Mui-focusVisible": { bgcolor: "#fff", color: "primary.main" },
                }}
              />
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
}
