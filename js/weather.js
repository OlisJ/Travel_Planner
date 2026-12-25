// Returns a Bootstrap Icons class name (https://icons.getbootstrap.com) in `icon`.
// WMO weather codes: https://open-meteo.com/en/docs
function weatherCodeToInfo(code, isDay) {
  const night = isDay === 0;
  const map = {
    0:  { label: "Clear sky",            icon: night ? "bi-moon-stars" : "bi-sun", group: "clear" },
    1:  { label: "Mainly clear",         icon: night ? "bi-cloud-moon" : "bi-cloud-sun", group: "clear" },
    2:  { label: "Partly cloudy",        icon: night ? "bi-cloud-moon" : "bi-cloud-sun", group: "cloudy" },
    3:  { label: "Overcast",             icon: "bi-clouds", group: "cloudy" },
    45: { label: "Fog",                  icon: "bi-cloud-fog2", group: "fog" },
    48: { label: "Freezing fog",         icon: "bi-cloud-fog2", group: "fog" },
    51: { label: "Light drizzle",        icon: "bi-cloud-drizzle", group: "rain" },
    53: { label: "Drizzle",              icon: "bi-cloud-drizzle", group: "rain" },
    55: { label: "Heavy drizzle",        icon: "bi-cloud-rain", group: "rain" },
    56: { label: "Freezing drizzle",     icon: "bi-cloud-sleet", group: "rain" },
    57: { label: "Freezing drizzle",     icon: "bi-cloud-sleet", group: "rain" },
    61: { label: "Light rain",           icon: "bi-cloud-drizzle", group: "rain" },
    63: { label: "Rain",                 icon: "bi-cloud-rain", group: "rain" },
    65: { label: "Heavy rain",           icon: "bi-cloud-rain-heavy", group: "rain" },
    66: { label: "Freezing rain",        icon: "bi-cloud-sleet", group: "rain" },
    67: { label: "Freezing rain",        icon: "bi-cloud-sleet", group: "rain" },
    71: { label: "Light snow",           icon: "bi-cloud-snow", group: "snow" },
    73: { label: "Snow",                 icon: "bi-cloud-snow", group: "snow" },
    75: { label: "Heavy snow",           icon: "bi-snow", group: "snow" },
    77: { label: "Snow grains",          icon: "bi-cloud-snow", group: "snow" },
    80: { label: "Rain showers",         icon: "bi-cloud-rain", group: "rain" },
    81: { label: "Rain showers",         icon: "bi-cloud-rain-heavy", group: "rain" },
    82: { label: "Violent showers",      icon: "bi-cloud-lightning-rain", group: "storm" },
    85: { label: "Snow showers",         icon: "bi-cloud-snow", group: "snow" },
    86: { label: "Heavy snow showers",   icon: "bi-snow", group: "snow" },
    95: { label: "Thunderstorm",         icon: "bi-cloud-lightning-rain", group: "storm" },
    96: { label: "Thunderstorm & hail",  icon: "bi-cloud-hail", group: "storm" },
    99: { label: "Thunderstorm & hail",  icon: "bi-cloud-hail", group: "storm" }
  };
  return map[code] || { label: "Unknown", icon: "bi-thermometer-half", group: "cloudy" };
}
window.weatherCodeToInfo = weatherCodeToInfo;

$(function () {
  const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
  const WX_URL = "https://api.open-meteo.com/v1/forecast";
  const STORAGE_KEY = "wanderly:lastCity";
  const DEFAULT_CITY = "Paris";

  const $loading = $("#loading");
  const $error = $("#error-alert");
  const $results = $("#results");
  const $btn = $("#search-btn");
  // Unsplash photo IDs. URLs are built at the size the screen actually needs.
  const DEFAULT_BG = "1499856871958-5b9627545d1a";
  const CITY_BG = {
    "paris":     "1502602898657-3e91760cbb34",
    "tokyo":     "1540959733332-eab4deabeeaf",
    "new york":  "1496442226666-8d4d0e62e6e9",
    "rome":      "1552832230-c0197dd311b5",
    "barcelona": "1583422409516-2895a77efded",
    "bali":      "1537996194471-e657df975ab4"
  };
  // Round to 400px steps so the CDN cache is shared, cap at 1600px.
  const BG_WIDTH = Math.min(1600, Math.ceil((window.innerWidth * (window.devicePixelRatio || 1)) / 400) * 400);
  const bgCache = {};

  function bgUrl(cityName) {
    const id = CITY_BG[(cityName || "").toLowerCase()] || DEFAULT_BG;
    return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${BG_WIDTH}&q=70`;
  }

  // Starts downloading a photo once; later calls reuse the same request.
  function preloadBg(url) {
    if (!bgCache[url]) {
      bgCache[url] = $.Deferred();
      const img = new Image();
      img.onload = function () {
        const ready = img.decode ? img.decode().catch(function () {}) : Promise.resolve();
        ready.then(function () { bgCache[url].resolve(); });
      };
      img.onerror = function () { delete bgCache[url]; };
      img.src = url;
    }
    return bgCache[url].promise();
  }

  const $header = $(".wx-header");
  let currentBg = null;
  let clockTimer = null;
  let hasResults = false;

  function flagUrl(countryCode) {
    return countryCode ? `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png` : "";
  }

  function compass(deg) {
    return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(deg / 45) % 8];
  }

  function timeOnly(iso) {
    return iso ? iso.slice(11, 16) : "--";
  }

  function round(n) {
    return Math.round(n);
  }

  // Cross-fades the header photo: preload, then fade a new layer in over the old one.
  function setHeaderBackground(cityName) {
    const url = bgUrl(cityName);
    if (url === currentBg) return;
    currentBg = url;
    preloadBg(url).then(function () {
      if (url !== currentBg) return;
      const $old = $header.children(".wx-bg");
      $("<div class='wx-bg'>")
        .css("background-image", `url("${url}")`)
        .hide()
        .prependTo($header)
        .fadeIn(400, function () { $old.remove(); });
    });
  }

  function showLoading() {
    $error.stop(true, true).slideUp(200);
    $results.stop(true, true).fadeOut(200);
    $loading.stop(true, true).fadeIn(200);
    $btn.prop("disabled", true);
  }

  function showError(message) {
    $loading.stop(true, true).fadeOut(150);
    $("#error-text").text(message);
    $error.stop(true, true).slideDown(300);
  }

  function revealResults() {
    $loading.stop(true, true).fadeOut(150, function () {
      const $sections = $(".wx-reveal").hide();
      $results.show();
      $sections.each(function (i) {
        $(this).delay(i * 150).slideDown(400);
      });
    });
  }

  function searchCity(name) {
    name = $.trim(name);
    if (!name) {
      $("#city-input").addClass("is-invalid").trigger("focus");
      showError("Please type a city name first.");
      return;
    }
    $("#city-input").removeClass("is-invalid").val(name);
    showLoading();

    $.getJSON(GEO_URL, { name: name, count: 1, language: "en", format: "json" })
      .then(function (geo) {
        if (!geo.results || !geo.results.length) {
          return $.Deferred().reject({ notFound: true }).promise();
        }
        const city = geo.results[0];
        return $.getJSON(WX_URL, {
          latitude: city.latitude,
          longitude: city.longitude,
          current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
          daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max",
          timezone: "auto",
          forecast_days: 5
        }).then(function (wx) {
          return { city: city, wx: wx };
        });
      })
      .done(function (data) {
        render(data.city, data.wx);
        hasResults = true;
        localStorage.setItem(STORAGE_KEY, data.city.name);
        revealResults();
      })
      .fail(function (err) {
        if (hasResults) $results.stop(true, true).fadeIn(300);
        if (err && err.notFound) {
          showError(`We couldn't find "${name}". Check the spelling or try a bigger city nearby.`);
        } else {
          showError("The weather service isn't responding. Check your internet connection and try again.");
        }
      })
      .always(function () {
        $btn.prop("disabled", false);
      });
  }

  function render(city, wx) {
    const cur = wx.current;
    const daily = wx.daily;
    const info = weatherCodeToInfo(cur.weather_code, cur.is_day);

    $("#city-flag").attr({ src: flagUrl(city.country_code), alt: city.country || "" });
    $("#city-name").text(city.name);
    $("#city-region").text([city.admin1, city.country].filter(Boolean).join(", "));
    $("#city-population").text(city.population ? city.population.toLocaleString() : "—");
    $("#city-timezone").text(wx.timezone.replace(/_/g, " "));
    $("#city-coords").text(`${city.latitude.toFixed(2)}°, ${city.longitude.toFixed(2)}°`);
    $("#city-elevation").text(city.elevation != null ? `${round(city.elevation)} m` : "—");
    startClock(wx.timezone);
    setHeaderBackground(city.name);

    $("#now-icon").attr("class", `wx-now-icon bi ${info.icon}`);
    $("#now-temp").text(round(cur.temperature_2m));
    $("#now-label").text(info.label);
    $("#now-range").text(`H: ${round(daily.temperature_2m_max[0])}° · L: ${round(daily.temperature_2m_min[0])}°`);
    $("#now-feels").text(`${round(cur.apparent_temperature)}°C`);
    $("#now-humidity").text(`${cur.relative_humidity_2m}%`);
    $("#now-wind").text(`${round(cur.wind_speed_10m)} km/h ${compass(cur.wind_direction_10m)}`);
    $("#now-precip").text(`${cur.precipitation} mm`);
    $("#now-sunrise").text(timeOnly(daily.sunrise[0]));
    $("#now-sunset").text(timeOnly(daily.sunset[0]));

    const theme = cur.is_day === 0 && info.group === "clear" ? "night" : info.group;
    $("#wx-now").removeClass("wx-clear wx-cloudy wx-fog wx-rain wx-snow wx-storm wx-night").addClass(`wx-${theme}`);

    renderTips(buildTips(cur, daily, info, wx.utc_offset_seconds));

    $(".wx-chips .chip").removeClass("active")
      .filter(function () { return $(this).data("city").toLowerCase() === city.name.toLowerCase(); })
      .addClass("active");

    const detail = {
      city: { name: city.name, country: city.country },
      daily: daily
    };
    window.latestWeather = detail;
    window.dispatchEvent(new CustomEvent("city:weather", { detail: detail }));
  }

  function buildTips(cur, daily, info, utcOffset) {
    const tips = [];
    const temp = cur.temperature_2m;
    const maxRain = Math.max.apply(null, daily.precipitation_probability_max.map((p) => p || 0));
    const uv = daily.uv_index_max[0] || 0;

    if (info.group === "storm") tips.push(["bi-cloud-lightning-rain", "Thunderstorms around: check local alerts and have an indoor plan ready."]);
    if (info.group === "rain" || maxRain >= 50) tips.push(["bi-umbrella", `Up to ${maxRain}% chance of rain this week, so pack an umbrella or a rain jacket.`]);
    if (info.group === "snow") tips.push(["bi-snow2", "Snow is expected: bring waterproof boots and allow extra travel time."]);
    if (temp >= 28) tips.push(["bi-cup-straw", "It's hot! Carry a refillable water bottle and plan outdoor visits for the morning or evening."]);
    else if (temp <= 0) tips.push(["bi-thermometer-snow", "Freezing temperatures: pack thermal layers, gloves and a hat. Watch out for ice."]);
    else if (temp <= 10) tips.push(["bi-thermometer-low", "Chilly weather: bring a warm coat and layers you can take off indoors."]);
    if (uv >= 6) tips.push(["bi-brightness-high", `UV index is high (${round(uv)}): use SPF 50 sunscreen and wear sunglasses.`]);
    if (cur.wind_speed_10m >= 30) tips.push(["bi-wind", "Strong winds: a windproof jacket will help and umbrellas may struggle."]);
    if (cur.relative_humidity_2m >= 80 && temp >= 20) tips.push(["bi-moisture", "Humid air: light, breathable clothes will keep you comfortable."]);
    if (info.group === "clear" && temp > 10 && temp < 28) tips.push(["bi-person-walking", "Great conditions for walking tours and exploring outdoors."]);

    const myOffset = -new Date().getTimezoneOffset() * 60;
    const diffHours = (utcOffset - myOffset) / 3600;
    if (diffHours === 0) {
      tips.push(["bi-clock", "Same time zone as you: no jet lag to worry about."]);
    } else {
      const abs = Math.abs(diffHours);
      tips.push(["bi-clock", `Local time is ${abs} hour${abs === 1 ? "" : "s"} ${diffHours > 0 ? "ahead of" : "behind"} you.`]);
    }
    return tips;
  }

  function renderTips(tips) {
    const $list = $("#tips-list").empty();
    tips.forEach(function (tip, i) {
      $("<li>")
        .append($("<i>").addClass(`tip-icon bi ${tip[0]}`).attr("aria-hidden", "true"))
        .append($("<span>").text(tip[1]))
        .hide()
        .appendTo($list)
        .delay(500 + i * 120)
        .fadeIn(300);
    });
  }

  function startClock(timeZone) {
    clearInterval(clockTimer);
    function tick() {
      const now = new Date();
      $("#city-time").text(now.toLocaleTimeString("en-GB", { timeZone: timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      $("#city-date").text(now.toLocaleDateString("en-GB", { timeZone: timeZone, weekday: "long", day: "numeric", month: "long" }));
    }
    tick();
    clockTimer = setInterval(tick, 1000);
  }

  $("#city-form").on("submit", function (e) {
    e.preventDefault();
    searchCity($("#city-input").val());
  });

  $("#city-input").on("input", function () {
    $(this).removeClass("is-invalid");
  });

  // Start the download as soon as the user points at (or tabs to) a chip.
  $(".wx-chips").on("mouseenter focusin touchstart", ".chip", function () {
    preloadBg(bgUrl($(this).data("city")));
  });

  $(".wx-chips").on("click", ".chip", function () {
    const cityName = $(this).data("city");
    setHeaderBackground(cityName);
    searchCity(cityName);
  });

  $("#error-close").on("click", function () {
    $error.slideUp(250);
  });

  $(".section-toggle").on("click", function () {
    const $btnToggle = $(this);
    const $body = $btnToggle.closest(".collapsible").children(".collapsible-body");
    const expanded = $btnToggle.attr("aria-expanded") === "true";
    $body.stop(true, true).slideToggle(300);
    $btnToggle.attr({
      "aria-expanded": !expanded,
      "aria-label": expanded ? "Expand section" : "Collapse section"
    });
    $btnToggle.find(".chevron").toggleClass("rotated");
  });

  searchCity(localStorage.getItem(STORAGE_KEY) || DEFAULT_CITY);

  // After the page has loaded, quietly fetch the remaining city photos one by one.
  $(window).on("load", function () {
    const queue = Object.keys(CITY_BG).map(bgUrl);
    const idle = window.requestIdleCallback || function (cb) { setTimeout(cb, 300); };
    (function next() {
      const url = queue.shift();
      if (!url) return;
      idle(function () { preloadBg(url).always(next); });
    })();
  });
});
