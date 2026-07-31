import { useEffect } from 'react';

import { useAppStore } from '@/features/app/store/app.store';
import { useSessionStore } from '@/features/session/store/session.store';
import { logger } from '@/services/logging';

export function useAppBootstrap(): void {
  const setReady = useAppStore((state) => state.setReady);
  const setError = useAppStore((state) => state.setError);
  const restoreSession = useSessionStore((state) => state.restore);

  useEffect(() => {
    let active = true;

    async function bootstrap(): Promise<void> {
      try {
        await restoreSession();
        if (active) {
          setReady();
          logger.info('Application bootstrap completed.');
        }
      } catch (error) {
        logger.error('Application bootstrap failed.', error);
        if (active) setError('Não foi possível inicializar o aplicativo.');
      }
    }

    void bootstrap();
    return () => {
      active = false;
    };
  }, [restoreSession, setError, setReady]);
}
