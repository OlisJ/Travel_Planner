import { useCallback, useEffect, useRef, useState } from "react";
import { CityNotFoundError, fetchCityWeather } from "../api/weatherApi.js";
import { DEFAULT_CITY } from "../constants/cities.js";

const STORAGE_KEY = "wanderly:lastCity";

function errorMessage(error, name) {
  return error instanceof CityNotFoundError
    ? `We couldn't find "${name}". Check the spelling or try a bigger city nearby.`
    : "The weather service isn't responding. Check your internet connection and try again.";
}

export default function useCityWeather() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const requestRef = useRef(null);

  const search = useCallback(async (rawName) => {
    const name = rawName.trim();
    if (!name) {
      setError("Please type a city name first.");
      return;
    }

    // Cancel the previous request so an old, slow answer can't replace a newer one.
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;

    setLoading(true);
    setError("");
    try {
      const result = await fetchCityWeather(name, controller.signal);
      if (controller.signal.aborted) return;
      setData(result);
      localStorage.setItem(STORAGE_KEY, result.city.name);
    } catch (err) {
      if (!controller.signal.aborted) setError(errorMessage(err, name));
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    search(localStorage.getItem(STORAGE_KEY) || DEFAULT_CITY);
    return () => requestRef.current?.abort();
  }, [search]);

  const clearError = useCallback(() => setError(""), []);

  return { data, loading, error, search, clearError };
}
