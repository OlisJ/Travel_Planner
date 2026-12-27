# Wanderly Weather (React + Material UI)

Replikë e faqes `pages/weather.html` nga projekti kryesor, e ndërtuar si projekt i veçantë me React, Vite dhe Material UI.

## Nisja

```bash
cd weather-react
npm install
npm run dev
```

Hape http://localhost:5173. Për versionin final: `npm run build`, pastaj `npm run preview`.

Lidhjet Home, Itinerary, Budget dhe Contact hapin projektin kryesor, prandaj nise edhe atë me **Live Server** (dosja `Travel_Planner`, porti 5500). Adresa ndryshohet te `VITE_MAIN_SITE_URL` në `.env`.

## Struktura

```
src/
  api/         thirrjet te Open-Meteo
  constants/   lidhjet e menysë, qytetet dhe fotot
  hooks/       useCityWeather, useNow, useTemperatureUnit
  utils/       formatimi, kodet e motit, këshillat e udhëtimit
  components/
    common/    SectionCard, StatTile, BiIcon (të ripërdorshëm)
    layout/    Navbar, Footer, Logo
    weather/   seksionet e faqes
  theme.js     ngjyrat dhe tipografia e Wanderly për Material UI
```

## Si plotësohen kërkesat

- **Komponentë:** çdo seksion është komponent më vete; `SectionCard` dhe `StatTile` përdoren disa herë.
- **Props:** p.sh. `WeatherPage` ia kalon ditët `Forecast`-it, dhe ai ia kalon çdo ditë `ForecastDay`-it.
- **State:** qyteti dhe moti (`useCityWeather`), dita e zgjedhur, njësia °C/°F, menyja mobile, seksionet që mbyllen.
- **UI library:** Material UI për layout (`Container`, `Grid`, `Stack`), tipografi (`Typography`, tema) dhe elemente interaktive (`Button`, `Chip`, `ToggleButton`, `Collapse`, `Alert`).
