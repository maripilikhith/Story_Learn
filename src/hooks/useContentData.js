import { useState, useEffect, useCallback, useRef } from 'react';
import { getAllContent, getContentById } from '../data/mockContent';

// In-memory cache — survives component remounts within the same session
const cache = new Map();

/**
 * useContentData — Fetches and caches content data.
 * Simulates network latency for realistic loading states.
 */
export function useContentData(id = null) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isMounted = useRef(true);

  const fetchData = useCallback(async () => {
    const cacheKey = id ?? '__all__';

    if (cache.has(cacheKey)) {
      setData(cache.get(cacheKey));
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      // Simulate async fetch (replace with real API call)
      await new Promise((res) => setTimeout(res, 300));
      const result = id ? getContentById(id) : getAllContent();

      if (!isMounted.current) return;

      cache.set(cacheKey, result);
      setData(result);
    } catch (err) {
      if (isMounted.current) setError(err);
    } finally {
      if (isMounted.current) setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    isMounted.current = true;
    fetchData();
    return () => { isMounted.current = false; };
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
