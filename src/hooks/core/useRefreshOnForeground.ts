import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

/**
 * Invoca `refresh` quando l'app torna in primo piano dallo sfondo: per
 * esempio dopo che la cliente ha firmato nel browser ed e' tornata nell'app,
 * che altrimenti mostrerebbe ancora il documento «da firmare». Solo dallo
 * sfondo, non da «inactive» (su iOS anche un avviso o il centro di controllo).
 * `refresh` sta in un ref, come in useRefreshOnFocus.
 */
export function useRefreshOnForeground(refresh: () => void) {
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;

  useEffect(() => {
    // Anche background → inactive → active conta come ritorno dallo sfondo.
    let eraInSfondo = AppState.currentState === 'background';
    const sottoscrizione = AppState.addEventListener('change', (stato: AppStateStatus) => {
      if (stato === 'background') eraInSfondo = true;
      else if (stato === 'active' && eraInSfondo) {
        eraInSfondo = false;
        refreshRef.current();
      }
    });
    return () => sottoscrizione.remove();
  }, []);
}
