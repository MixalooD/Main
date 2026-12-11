import {useCallback, useEffect, useRef, useState} from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'; platform: string}>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [pwaStatus, setPwaStatus] = useState<string | null>(null);

  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const dismissedWorkerRef = useRef<ServiceWorker | null>(null);
  const shouldReloadRef = useRef(false);

  const offerUpdate = useCallback((worker: ServiceWorker | null) => {
    if (!worker || !navigator.serviceWorker.controller || dismissedWorkerRef.current === worker) {
      return;
    }
    setWaitingWorker(worker);
    setPwaStatus('Вышло обновление MixalooD Hub. Оно уже загружено — можно установить сейчас.');
  }, []);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as {standalone?: boolean}).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setPwaStatus('MixalooD Hub установлен на устройство.');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    let active = true;
    const canUseSW =
      !import.meta.env.DEV &&
      'serviceWorker' in navigator &&
      window.isSecureContext &&
      (window.location.protocol === 'https:' || window.location.hostname === 'localhost');

    const handleControllerChange = () => {
      if (shouldReloadRef.current) {
        shouldReloadRef.current = false;
        window.location.reload();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && registrationRef.current && navigator.onLine) {
        registrationRef.current.update().catch(() => {});
      }
    };

    const handleOnline = () => {
      if (registrationRef.current) {
        registrationRef.current.update().catch(() => {});
      }
    };

    if (canUseSW) {
      navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      window.addEventListener('online', handleOnline);

      const attachRegistration = (reg: ServiceWorkerRegistration) => {
        if (!active) {
          return;
        }
        registrationRef.current = reg;
        if (reg.waiting && navigator.serviceWorker.controller) {
          offerUpdate(reg.waiting);
        }
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) {
            return;
          }
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              offerUpdate(worker);
            }
          });
        });
      };

      navigator.serviceWorker
        .register('./sw.js', {scope: './', updateViaCache: 'none'})
        .then((reg) => {
          attachRegistration(reg);
        })
        .catch(() => {
          // Registration skipped if blocked by host environment
        });
    }

    return () => {
      active = false;
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (canUseSW) {
        navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('online', handleOnline);
      }
    };
  }, [offerUpdate]);

  const install = useCallback(async () => {
    if (!deferredPrompt) {
      return false;
    }
    await deferredPrompt.prompt();
    const {outcome} = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setPwaStatus('MixalooD Hub установлен на устройство.');
      return true;
    }
    return false;
  }, [deferredPrompt]);

  const checkForUpdates = useCallback(async () => {
    if (isCheckingUpdate) {
      return;
    }
    if (!navigator.onLine) {
      setPwaStatus('Вы не в сети. Приложение работает из локального кэша.');
      return;
    }

    setIsCheckingUpdate(true);
    setPwaStatus('Проверяем обновления…');

    try {
      let reg = registrationRef.current;
      if (!reg && !import.meta.env.DEV && 'serviceWorker' in navigator && window.isSecureContext) {
        reg = (await navigator.serviceWorker.getRegistration('./')) ?? null;
        if (reg) {
          registrationRef.current = reg;
        }
      }

      if (reg) {
        dismissedWorkerRef.current = null;
        await reg.update();

        const installing = reg.installing;
        if (installing) {
          await new Promise<void>((resolve) => {
            const onStateChange = () => {
              if (installing.state === 'installed' || installing.state === 'redundant') {
                installing.removeEventListener('statechange', onStateChange);
                resolve();
              }
            };
            installing.addEventListener('statechange', onStateChange);
            setTimeout(() => {
              installing.removeEventListener('statechange', onStateChange);
              resolve();
            }, 3500);
          });
        }

        if (reg.waiting && navigator.serviceWorker.controller) {
          setWaitingWorker(reg.waiting);
          setPwaStatus('Вышло обновление MixalooD Hub. Нажмите «Обновить сейчас».');
        } else {
          setWaitingWorker(null);
          setPwaStatus('Установлена актуальная версия.');
        }
      } else {
        const res = await fetch('./manifest.webmanifest', {cache: 'no-store'});
        if (res.ok) {
          setPwaStatus('Установлена актуальная версия.');
        } else {
          setPwaStatus('Проверка обновлений доступна на опубликованной странице GitHub Pages.');
        }
      }
    } catch {
      setPwaStatus('Не удалось связаться с сервером. Приложение доступно офлайн.');
    } finally {
      setIsCheckingUpdate(false);
    }
  }, [isCheckingUpdate]);

  const applyUpdate = useCallback(() => {
    if (!waitingWorker) {
      return;
    }
    shouldReloadRef.current = true;
    setPwaStatus('Устанавливаем обновление…');
    waitingWorker.postMessage({type: 'SKIP_WAITING'});
  }, [waitingWorker]);

  const dismissUpdate = useCallback(() => {
    if (waitingWorker) {
      dismissedWorkerRef.current = waitingWorker;
    }
    setWaitingWorker(null);
    setPwaStatus('Обновление готово — установится при следующем запуске.');
  }, [waitingWorker]);

  const clearStatus = useCallback(() => {
    setPwaStatus(null);
  }, []);

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
    isCheckingUpdate,
    updateAvailable: Boolean(waitingWorker),
    pwaStatus,
    checkForUpdates,
    applyUpdate,
    dismissUpdate,
    clearStatus,
  };
}
