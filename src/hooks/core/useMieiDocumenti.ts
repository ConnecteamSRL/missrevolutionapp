import { useCallback, useEffect, useRef, useState } from 'react';
import { leggiMieiDocumenti, MioDocumento } from '@/src/lib/mieiDocumenti';

/** I documenti del cliente connesso: da firmare prima, poi i firmati. */
export function useMieiDocumenti(attivo: boolean = true) {
  const [data, setData] = useState<MioDocumento[]>([]);
  const [loading, setLoading] = useState<boolean>(attivo);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const reqIdRef = useRef(0);

  const load = useCallback(
    async (isRefresh: boolean = false) => {
      const reqId = ++reqIdRef.current;
      if (!attivo) {
        setData([]);
        setLoading(false);
        setRefreshing(false);
        return;
      }
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        const documenti = await leggiMieiDocumenti();
        if (reqId === reqIdRef.current) setData(documenti);
      } catch (e: any) {
        if (__DEV__) console.error('[documenti]', e);
        if (reqId === reqIdRef.current) {
          setError(e?.message ?? 'Errore nel caricamento dei documenti');
        }
      } finally {
        if (reqId === reqIdRef.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [attivo],
  );

  useEffect(() => {
    load(false);
  }, [load]);

  const refetch = useCallback(() => load(false), [load]);
  const refresh = useCallback(() => load(true), [load]);

  return { data, loading, refreshing, error, refetch, refresh };
}
