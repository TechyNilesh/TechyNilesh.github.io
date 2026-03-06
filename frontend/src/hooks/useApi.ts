import { useState, useEffect } from 'react';
import { API } from '../lib/api';

export function useApi<T>(path: string, fallback: T): { data: T; loading: boolean } {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    API.get<T>(path)
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch(() => {
        // keep fallback on error
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [path]);

  return { data, loading };
}
