import { useCallback, useEffect, useRef, useState } from 'react';
import { leggiMiaAnamnesi, StatoAnamnesi } from '@/src/lib/anamnesi';

/** Stato dell'anamnesi del cliente connesso: consenso e risposte salvate. */
export function useMiaAnamnesi(attivo: boolean = true) {
  const [data, setData] = useState<StatoAnamnesi | null>(null);
  const [loading, setLoading] = useState<boolean>(attivo);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const reqIdRef = useRef(0);

  const load = useCallback(
    async (isRefresh: boolean = false) => {
      const reqId = ++reqIdRef.current;
      if (!attivo) {
        setData(null);
        setLoading(false);
        setRefreshing(false);
        return;
      }
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        const stato = await leggiMiaAnamnesi();
        if (reqId === reqIdRef.current) setData(stato);
      } catch (e: any) {
        if (__DEV__) console.error('[anamnesi]', e);
        if (reqId === reqIdRef.current) {
          setError(e?.message ?? 'Errore nel caricamento dell’anamnesi');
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

  return { data, setData, loading, refreshing, error, refetch, refresh };
}
