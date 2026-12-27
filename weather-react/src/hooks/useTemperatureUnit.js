import { useEffect, useState } from "react";

const UNIT_KEY = "wanderly:unit";

// "C" or "F", remembered between visits.
export default function useTemperatureUnit() {
  const [unit, setUnit] = useState(() => (localStorage.getItem(UNIT_KEY) === "F" ? "F" : "C"));

  useEffect(() => {
    localStorage.setItem(UNIT_KEY, unit);
  }, [unit]);

  return [unit, setUnit];
}
