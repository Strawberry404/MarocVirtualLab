import { useEffect, useRef } from 'react';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';

/**
 * Bouton / geste « Retour » d'Android. `goBack` revient d'un écran et retourne
 * `false` s'il n'y a plus rien à fermer : l'application se ferme alors.
 * Sans effet dans un navigateur.
 */
export function useBackButton(goBack: () => boolean) {
  const latest = useRef(goBack);
  latest.current = goBack;

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') return;
    const listener = App.addListener('backButton', () => {
      if (!latest.current()) void App.exitApp();
    });
    return () => {
      void listener.then((l) => l.remove());
    };
  }, []);
}
