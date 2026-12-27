const MAIN_SITE = (import.meta.env.VITE_MAIN_SITE_URL || "").replace(/\/+$/, "");
const page = (path) => `${MAIN_SITE}/${path}`;

export const HOME_URL = page("index.html");

// Weather is this app; the other links open the main project.
// `href: null` marks a page that does not exist yet. Budget: use page("pages/budget.html") once it is added.
const WEATHER = { label: "Weather", href: import.meta.env.BASE_URL, active: true };
const ITINERARY = { label: "Itinerary", href: page("pages/itinerary.html") };
const BUDGET = { label: "Budget", href: null };
const CONTACT = { label: "Contact", href: page("pages/contact.html") };

export const NAV_LINKS = [{ label: "Home", href: HOME_URL }, WEATHER, ITINERARY, BUDGET, CONTACT];

export const FOOTER_SECTIONS = [
  { title: "Plan", links: [WEATHER, ITINERARY, BUDGET] },
  {
    title: "Help",
    links: [
      CONTACT,
      { label: "FAQ", href: page("pages/contact.html#faq") },
      { label: "Trip quiz", href: page("pages/contact.html#quiz") },
    ],
  },
];
