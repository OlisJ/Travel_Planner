# Wanderly: Group Travel Planner

## Run
Open the folder in VS Code. Then right-click a page and choose **Open with Live Server**. React `.jsx` files only load over http, not `file://`.

## Shared style
- Link `css/style.css` first on every page, then your own `css/<page>.css`.
- Use the variables (`var(--primary)`, `var(--radius)` …) and the shared classes (`.card`, `.btn btn-primary`, `.grid grid-3`, `.input` …).
- `pages/styleguide.html` shows every component.
- `js/main.js` handles the mobile menu, the active nav link and smooth scrolling.
- Nav links: Home `index.html` · Weather `pages/weather.html` · Itinerary `pages/itinerary.html` · Budget `pages/budget.html` · Contact `pages/contact.html`.

## Part 2: Weather & City Info
- `pages/weather.html` and `css/weather.css`
- `js/weather.js`: Open-Meteo API (no key), animations, collapsible sections, travel tips
- `react/WeatherWidget.jsx`: 5-day forecast. It receives data from jQuery through the `city:weather` event.
