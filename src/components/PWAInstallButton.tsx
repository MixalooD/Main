import {CheckCircle2, Download, RefreshCw, X} from 'lucide-react';
import {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    install,
    isCheckingUpdate,
    updateAvailable,
    pwaStatus,
    checkForUpdates,
    applyUpdate,
    dismissUpdate,
    clearStatus,
  } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {isInstalled ? (
        <span className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#A5B89E] bg-[#EEF4EB] px-3 py-2 text-[13px] font-medium text-[#2E5E3E] dark:border-[#395541] dark:bg-[#1C2A20] dark:text-[#8FD3A4]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Установлено</span>
        </span>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#A68B64] bg-[#FAF4E8] px-3 py-2 text-[13px] font-medium text-[#2B1F14] transition-colors hover:border-[#8C2D19] hover:bg-[#EFE5CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] dark:border-[#5C4A36] dark:bg-[#221B15] dark:text-[#F2E7D2] dark:hover:border-[#D4A759] dark:hover:bg-[#2C231B]"
        >
          <Download className="h-4 w-4 text-[#8C2D19] dark:text-[#D4A759]" aria-hidden="true" />
          <span>{isIOS ? 'Установить на iOS' : 'Установить приложение'}</span>
        </button>
      )}

      {updateAvailable ? (
        <button
          type="button"
          onClick={applyUpdate}
          className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#8C2D19] px-3 py-2 text-[13px] font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Обновить сейчас</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={checkForUpdates}
          disabled={isCheckingUpdate}
          className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#A68B64] bg-[#FAF4E8] px-3 py-2 text-[13px] font-medium text-[#2B1F14] transition-colors hover:border-[#8C2D19] hover:bg-[#EFE5CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] disabled:cursor-wait disabled:opacity-70 dark:border-[#5C4A36] dark:bg-[#221B15] dark:text-[#F2E7D2] dark:hover:border-[#D4A759] dark:hover:bg-[#2C231B]"
        >
          <RefreshCw
            className={`h-4 w-4 text-[#8B672B] dark:text-[#D4A759] ${
              isCheckingUpdate ? 'animate-spin' : ''
            }`}
            aria-hidden="true"
          />
          <span>{isCheckingUpdate ? 'Проверяем…' : 'Проверить обновления'}</span>
        </button>
      )}

      {pwaStatus && (
        <div
          role="status"
          aria-live="polite"
          className="flex basis-full flex-wrap items-center justify-between gap-2 rounded-lg border border-[#CBB896] bg-[#EFE5CC]/80 px-3.5 py-2 text-xs text-[#3F2E1E] dark:border-[#4D3E2E] dark:bg-[#221B15] dark:text-[#E5D5BC]"
        >
          <span>{pwaStatus}</span>
          <div className="flex items-center gap-2">
            {updateAvailable && (
              <>
                <button
                  type="button"
                  onClick={applyUpdate}
                  className="cursor-pointer rounded-md bg-[#8C2D19] px-2.5 py-1 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
                >
                  Обновить
                </button>
                <button
                  type="button"
                  onClick={dismissUpdate}
                  className="cursor-pointer rounded-md border border-[#A68B64] px-2.5 py-1 text-xs font-medium text-[#2B1F14] transition-colors hover:bg-[#E6D8B8] dark:border-[#5C4A36] dark:text-[#F2E7D2] dark:hover:bg-[#2C231B]"
                >
                  Позже
                </button>
              </>
            )}
            <button
              type="button"
              aria-label="Скрыть уведомление приложения"
              onClick={clearStatus}
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-[#614B36] transition-colors hover:bg-[#E6D8B8] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:bg-[#33291F] dark:hover:text-[#F2E7D2]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A130D]/70 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="heraldic-frame w-full max-w-lg rounded-xl border border-[#A68B64] bg-[#FAF4E8] p-6 dark:border-[#5C4A36] dark:bg-[#221B15]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="pwa-install-guide-title"
                className="font-display text-2xl font-bold text-[#2B1F14] dark:text-[#F2E7D2]"
              >
                {isIOS ? 'Установка на iPhone / iPad' : 'Установка в Chrome и обновление'}
              </h3>
              <button
                type="button"
                aria-label="Закрыть инструкцию установки"
                onClick={() => setShowGuide(false)}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#614B36] transition-colors hover:bg-[#E6D8B8] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:bg-[#33291F] dark:hover:text-[#F2E7D2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4C3928] dark:text-[#D9C7AE]">
                <li>1. Нажмите кнопку «Поделиться» на нижней панели Safari.</li>
                <li>2. Выберите пункт «На экран «Домой»».</li>
                <li>3. Подтвердите добавление — MixalooD Hub откроется как отдельное приложение.</li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#4C3928] dark:text-[#D9C7AE]">
                <li>
                  <strong className="text-[#2B1F14] dark:text-[#F2E7D2]">
                    1. Установите как отдельное приложение Chrome (PWA):
                  </strong>{' '}
                  откройте{' '}
                  <code className="rounded bg-[#E6D8B8] px-1.5 py-0.5 text-xs text-[#2B1F14] dark:bg-[#33291F] dark:text-[#F2E7D2]">
                    mixalood.github.io/Main/
                  </code>{' '}
                  в отдельной вкладке Chrome и нажмите «Установить приложение» или значок установки
                  в адресной строке. У приложения отдельный идентификатор{' '}
                  <code className="rounded bg-[#E6D8B8] px-1.5 py-0.5 text-xs text-[#2B1F14] dark:bg-[#33291F] dark:text-[#F2E7D2]">
                    /Main/
                  </code>
                  , поэтому оно не конфликтует с другими вашими приложениями.
                </li>
                <li>
                  <strong className="text-[#2B1F14] dark:text-[#F2E7D2]">
                    2. Проверка обновлений:
                  </strong>{' '}
                  после публикации новой версии в репозитории нажмите кнопку «Проверить обновления»
                  — загруженная версия применится без переустановки.
                </li>
                <li>
                  <strong className="text-[#2B1F14] dark:text-[#F2E7D2]">
                    3. Или установите как расширение Chrome:
                  </strong>{' '}
                  скачайте{' '}
                  <code className="rounded bg-[#E6D8B8] px-1.5 py-0.5 text-xs text-[#2B1F14] dark:bg-[#33291F] dark:text-[#F2E7D2]">
                    manifest.json
                  </code>{' '}
                  в разделе ниже и загрузите папку через{' '}
                  <code className="font-mono text-xs">chrome://extensions</code>.
                </li>
              </ol>
            )}

            <div className="mt-6 flex justify-end gap-3 border-t border-[#D9C79F] pt-4 dark:border-[#3D3124]">
              <a
                href="#chrome-github"
                onClick={() => setShowGuide(false)}
                className="inline-flex min-h-10 items-center rounded-lg border border-[#A68B64] px-4 py-2 text-sm font-medium text-[#2B1F14] transition-colors hover:bg-[#EFE5CC] dark:border-[#5C4A36] dark:text-[#F2E7D2] dark:hover:bg-[#2C231B]"
              >
                Открыть GitHub и Chrome
              </a>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-[#8C2D19] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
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
