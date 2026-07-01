import { useState, useEffect, useCallback } from 'react';

const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';
const BASE_URL = 'https://api.nasa.gov/planetary/apod';

const apodCache = new Map();

/**
 * Custom hook to fetch NASA APOD data for a given date.
 * @param {string} date - ISO date string (YYYY-MM-DD), or '' for today.
 */
export function useApod(date) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const fetchApod = useCallback(async () => {
    const cacheKey = date || 'today';
    if (apodCache.has(cacheKey)) {
      setData(apodCache.get(cacheKey));
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({ api_key: NASA_API_KEY });
      if (date) params.append('date', date);

      const res = await fetch(`${BASE_URL}?${params}`);

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(
          errJson.msg ||
          errJson.error?.message ||
          `API Error ${res.status}: ${res.statusText}`
        );
      }

      const json = await res.json();
      apodCache.set(cacheKey, json);
      setData(json);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => {
    fetchApod();
  }, [fetchApod]);

  return { data, loading, error, refetch: fetchApod };
}
