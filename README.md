# Wanderly: Group Travel Planner

Wanderly helps you plan a trip: choose a destination, check the weather, organise your activities, track your budget and get help. It is a student project built with HTML, CSS, jQuery and React.

## Pages

| Page | File | Status |
|---|---|---|
| Home | `index.html` | Ready |
| Weather | `pages/weather.html` | Ready |
| Itinerary | `pages/itinerary.html` | Ready |
| Budget | `pages/budget.html` | Ready |
| Contact | `pages/contact.html` | Ready |
| Weather in React | `weather-react/` | Ready, separate project |

## Run the site

1. Open the `Travel_Planner` folder in VS Code.
2. Install the **Live Server** extension if you don't have it.
3. Right-click `index.html` and choose **Open with Live Server**.

Don't open the pages by double-clicking them: the React parts (`.jsx` files) only load over `http`, not `file://`. You also need an internet connection for the libraries, fonts, weather data and exchange rates.

## Use the site

### Home
- The large photo changes every 5 seconds. Use **←** and **→** to change it yourself, or **Pause** to stop it.
- Under **Destinations**, search by city or country, or filter by continent.
- Six destinations are shown at first. **Load More** adds six more.
- **Check weather →** opens the Weather page for that city.

### Weather
- Type a city and press **Search**, or click one of the suggested cities.
- You see the city's details and local time, the current weather, travel tips and a 5-day forecast.
- Click a day in the forecast for its details, and switch between **°C** and **°F**.
- The arrow on each card hides or shows it.
- The page remembers the last city you viewed.

### Itinerary
- Fill in the activity, city and date (the time is optional), then click **Add to itinerary**.
- Activities appear in the calendar, which has a month view and a week list, and under **Upcoming activities**.
- The counters show your total activities, cities and days with plans.
- To delete an activity, click it in the calendar and confirm.

### Budget
This page's text is in Albanian.
- **Summary (Përmbledhja):** enter your trip budget in euros to see how much you have spent and how much is left. The bar and the remaining amount change colour if you go over budget.
- **Currency converter (Konvertimi i valutës):** enter an amount and choose two currencies: EUR, ALL, USD, GBP, CHF or TRY.
- **Expenses (Shpenzimet):** enter a description, an amount in euros and a category, then click **Shto shpenzimin**. Totals per category appear below the list. Click **✕** to delete an expense.

### Contact
- **Contact form:** fill in all the fields and click **Send message**. The message is only saved in your browser; it is not emailed to anyone.
- **FAQ:** click a question to see the answer.
- **Trip quiz:** answer two questions to get a suggested city, then open its weather.

### Saved data
There are no accounts. Activities, your budget and expenses, messages and the last city are saved in your browser's Local Storage, so they stay on that device and are lost if you clear the browser's data.

## Run the React project

`weather-react/` is a separate copy of the Weather page, built with React, Vite and Material UI. It needs [Node.js](https://nodejs.org) 20.19 or newer (22.12 or newer on version 22).

```bash
cd weather-react
npm install
npm run dev
```

Then open http://localhost:5173. `npm install` is only needed the first time. Don't open this project with Live Server.

Its Home, Itinerary, Budget and Contact links open the main site, so keep Live Server running on port 5500 too. See [weather-react/README.md](weather-react/README.md) for its structure and settings.

## For developers

### Files

| Page | CSS | JavaScript | React |
|---|---|---|---|
| Home | `css/home.css` | `js/home.js` | `react/DestinationSearch.jsx` |
| Weather | `css/weather.css` | `js/weather.js` | `react/WeatherWidget.jsx` |
| Itinerary | `css/itinerary.css` | `js/itinerary.js` (uses FullCalendar) | None |
| Budget | `css/budget.css` | `js/budget.js` | `react/budget.jsx` |
| Contact | `css/contact.css` | `js/contact.js` | `react/TripQuiz.jsx` |

- `js/main.js` handles the mobile menu, the active nav link and smooth scrolling on every page.
- Weather data comes from the [Open-Meteo](https://open-meteo.com/) API, which needs no key.
- Exchange rates come from [ExchangeRate-API](https://www.exchangerate-api.com), also without a key.
- `js/weather.js` sends the forecast to `WeatherWidget.jsx` through the `city:weather` event.
- `react/budget.jsx` sends the total spent to `js/budget.js` through the `expenses:changed` event.
- Photo credits for the Home page are in `images/home/SOURCES.md`.

### Shared style
- Link `css/style.css` first on every page, then your own `css/<page>.css`.
- Use the variables (`var(--primary)`, `var(--radius)` …) and the shared classes (`.card`, `.btn btn-primary`, `.grid grid-3`, `.input` …).
- `pages/styleguide.html` shows every component.
- Pages inside `pages/` link to Home with `../index.html`, and to each other by file name, such as `weather.html`.
