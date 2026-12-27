export const DEFAULT_CITY = "Paris";
export const POPULAR_CITIES = ["Paris", "Tokyo", "New York", "Rome", "Barcelona", "Bali"];

// Unsplash photo IDs
const DEFAULT_PHOTO = "1499856871958-5b9627545d1a";
const CITY_PHOTOS = {
  paris: "1502602898657-3e91760cbb34",
  tokyo: "1540959733332-eab4deabeeaf",
  "new york": "1496442226666-8d4d0e62e6e9",
  rome: "1552832230-c0197dd311b5",
  barcelona: "1583422409516-2895a77efded",
  bali: "1537996194471-e657df975ab4",
};

export function cityPhotoUrl(cityName = "") {
  const id = CITY_PHOTOS[cityName.toLowerCase()] || DEFAULT_PHOTO;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=70`;
}
