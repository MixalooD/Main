import {Download, X} from 'lucide-react';
import {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return (
      <span className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap text-sm font-medium text-emerald-700 dark:text-emerald-400">
        Установлено как приложение
      </span>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>Установить в Chrome</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{isIOS ? 'Установить на iOS' : 'Установить в Chrome'}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#121215]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="pwa-install-guide-title"
                className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50"
              >
                {isIOS ? 'Установка на iPhone / iPad' : 'Установка приложения в Google Chrome'}
              </h3>
              <button
                type="button"
                aria-label="Закрыть инструкцию установки"
                onClick={() => setShowGuide(false)}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                <li>1. Нажмите кнопку «Поделиться» на нижней панели Safari.</li>
                <li>2. Выберите пункт «На экран «Домой»».</li>
                <li>3. Подтвердите добавление — MixalooD Hub откроется как отдельное приложение.</li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                <li>
                  1. Откройте опубликованную страницу в Google Chrome и нажмите меню браузера (⋮) →
                  «Сохранить и поделиться» → «Установить страницу как приложение».
                </li>
                <li>
                  2. Чтобы заменить стандартную «Новую вкладку» Chrome, скачайте{' '}
                  <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                    manifest.json
                  </code>{' '}
                  в разделе «GitHub и Chrome» ниже.
                </li>
              </ol>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <a
                href="#chrome-github"
                onClick={() => setShowGuide(false)}
                className="inline-flex min-h-10 items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Открыть Manifest V3
              </a>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                Понятно
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
