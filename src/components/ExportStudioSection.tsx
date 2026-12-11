import {Check, Copy, Download, RotateCcw, Upload} from 'lucide-react';
import {useMemo, useState} from 'react';
import {APP_ICON_VISUAL_URL, GITHUB_USERNAME} from '../data/seedProjects';
import type {ChromeManifestConfig, HubItem} from '../types/hub';
import {
  generateChromeManifest,
  generateGitHubPagesWorkflow,
  generateHubReadme,
  parseHubImportJson,
} from '../utils/hubLogic';

interface ExportStudioSectionProps {
  items: HubItem[];
  onImportItems: (items: HubItem[]) => void;
  onResetDefaults: () => void;
}

type StudioTab = 'chrome' | 'readme' | 'workflow' | 'backup';

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], {type: mimeType});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ExportStudioSection({
  items,
  onImportItems,
  onResetDefaults,
}: ExportStudioSectionProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('chrome');
  const [iconFailed, setIconFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [manifestConfig, setManifestConfig] = useState<ChromeManifestConfig>({
    extensionName: 'MixalooD Hub',
    shortName: 'MixalooD',
    description: 'Главная страница репозиториев GitHub и веб-приложений MixalooD для Google Chrome.',
    version: '1.0.0',
    overrideNewTab: true,
    enableActionPopup: true,
  });
  const [importText, setImportText] = useState('');
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const chromeManifestText = useMemo(
    () => generateChromeManifest(manifestConfig),
    [manifestConfig],
  );
  const readmeText = useMemo(() => generateHubReadme(items, GITHUB_USERNAME), [items]);
  const workflowText = useMemo(() => generateGitHubPagesWorkflow(), []);
  const backupJsonText = useMemo(
    () =>
      JSON.stringify(
        {
          version: 1,
          exportedAt: new Date().toISOString(),
          owner: GITHUB_USERNAME,
          items,
        },
        null,
        2,
      ),
    [items],
  );

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handleImportSubmit = () => {
    const result = parseHubImportJson(importText);
    if (!result.ok) {
      setImportFeedback({type: 'error', text: result.error});
      return;
    }
    onImportItems(result.items);
    setImportText('');
    setImportFeedback({
      type: 'success',
      text: `Импортировано проектов: ${result.items.length}.`,
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = parseHubImportJson(content);
      if (!result.ok) {
        setImportFeedback({type: 'error', text: result.error});
        return;
      }
      onImportItems(result.items);
      setImportFeedback({
        type: 'success',
        text: `Загружен файл ${file.name}. Импортировано проектов: ${result.items.length}.`,
      });
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <section
      id="chrome-github"
      className="mx-auto max-w-6xl border-t border-zinc-200 px-4 py-14 sm:px-6 lg:px-8 dark:border-zinc-800"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Публикация и интеграция
          </p>
          <h2 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Готовый репозиторий GitHub и приложение Chrome
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Все файлы конфигурации генерируются автоматически на основе вашего текущего списка
            проектов. Используйте хаб как сайт на GitHub Pages, PWA-приложение Chrome или
            расширение для новой вкладки.
          </p>

          <div className="mt-6 flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#121215]">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-700">
              {!iconFailed ? (
                <img
                  src={APP_ICON_VISUAL_URL}
                  alt="Иконка приложения MixalooD Hub для Chrome"
                  referrerPolicy="no-referrer"
                  onError={() => setIconFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="font-display flex h-full w-full items-center justify-center text-lg font-bold text-white">
                  M
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                MixalooD Hub · Manifest V3 &amp; PWA
              </div>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                Иконки 192px и 512px уже подготовлены в папке{' '}
                <code className="font-mono text-[11px]">public/</code>.
              </p>
            </div>
          </div>

          <ol className="mt-6 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
            <li>
              <span className="font-semibold text-zinc-950 dark:text-zinc-50">01. GitHub:</span>{' '}
              создайте репозиторий <code className="font-mono text-xs">MixalooD.github.io</code> и
              добавьте сгенерированные <code className="font-mono text-xs">README.md</code> и{' '}
              <code className="font-mono text-xs">deploy.yml</code>.
            </li>
            <li>
              <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                02. Chrome Расширение:
              </span>{' '}
              после <code className="font-mono text-xs">npm run build</code> сохраните{' '}
              <code className="font-mono text-xs">manifest.json</code> в{' '}
              <code className="font-mono text-xs">dist/</code> и откройте{' '}
              <code className="font-mono text-xs">chrome://extensions</code>.
            </li>
            <li>
              <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                03. Chrome App (PWA):
              </span>{' '}
              устанавливается в один клик с любого устройства с поддержкой офлайн-кэша.
            </li>
          </ol>
        </div>

        <div id="export" className="lg:col-span-8">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-[#121215]">
            <div
              role="tablist"
              aria-label="Файлы экспорта для GitHub и Chrome"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900"
            >
              {(
                [
                  {id: 'chrome', label: 'Chrome (Manifest V3)'},
                  {id: 'readme', label: 'GitHub README.md'},
                  {id: 'workflow', label: 'GitHub Pages'},
                  {id: 'backup', label: 'Резервная копия JSON'},
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'chrome' && (
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="chrome-ext-name"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Название расширения Chrome
                    </label>
                    <input
                      id="chrome-ext-name"
                      type="text"
                      value={manifestConfig.extensionName}
                      onChange={(event) =>
                        setManifestConfig((prev) => ({
                          ...prev,
                          extensionName: event.target.value,
                        }))
                      }
                      className="mt-1 h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="chrome-ext-version"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Версия
                    </label>
                    <input
                      id="chrome-ext-version"
                      type="text"
                      value={manifestConfig.version}
                      onChange={(event) =>
                        setManifestConfig((prev) => ({
                          ...prev,
                          version: event.target.value,
                        }))
                      }
                      className="font-mono mt-1 h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-950 focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-5 pt-1 text-xs text-zinc-700 dark:text-zinc-300">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={manifestConfig.overrideNewTab}
                      onChange={(event) =>
                        setManifestConfig((prev) => ({
                          ...prev,
                          overrideNewTab: event.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-zinc-300 accent-[#2563EB]"
                    />
                    <span>Открывать как «Новую вкладку» Chrome</span>
                  </label>

                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={manifestConfig.enableActionPopup}
                      onChange={(event) =>
                        setManifestConfig((prev) => ({
                          ...prev,
                          enableActionPopup: event.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-zinc-300 accent-[#2563EB]"
                    />
                    <span>Кнопка быстрого вызова в панели Chrome</span>
                  </label>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
                  <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
                    <span className="font-mono text-xs text-zinc-400">manifest.json</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('chrome', chromeManifestText)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-700 px-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
                      >
                        {copiedKey === 'chrome' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span>Скопировано</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Копировать</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadTextFile('manifest.json', chromeManifestText, 'application/json')
                        }
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#2563EB] px-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>
                  <pre className="max-h-72 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
                    <code>{chromeManifestText}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'readme' && (
              <div className="mt-5 space-y-3">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Автоматически обновляемый файл <code className="font-mono">README.md</code> для
                  корня вашего GitHub-репозитория ({items.length} проектов).
                </p>
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
                  <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
                    <span className="font-mono text-xs text-zinc-400">README.md</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('readme', readmeText)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-700 px-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
                      >
                        {copiedKey === 'readme' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span>Скопировано</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Копировать</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadTextFile('README.md', readmeText, 'text/markdown')}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#2563EB] px-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>
                  <pre
                    data-testid="readme-preview"
                    className="max-h-80 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-200"
                  >
                    <code>{readmeText}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'workflow' && (
              <div className="mt-5 space-y-3">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Поместите этот файл по пути{' '}
                  <code className="font-mono">.github/workflows/deploy.yml</code> — GitHub Actions
                  будет автоматически публиковать главную страницу на GitHub Pages при каждом push в{' '}
                  <code className="font-mono">main</code>.
                </p>
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
                  <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
                    <span className="font-mono text-xs text-zinc-400">
                      .github/workflows/deploy.yml
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('workflow', workflowText)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-700 px-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
                      >
                        {copiedKey === 'workflow' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span>Скопировано</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Копировать</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadTextFile('deploy.yml', workflowText, 'text/yaml')}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#2563EB] px-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>
                  <pre className="max-h-80 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
                    <code>{workflowText}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'backup' && (
              <div className="mt-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      Перенос настроек между устройствами
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      Сохраните список проектов, ссылки и закрепления в JSON или загрузите резервную
                      копию.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile('mixalood-hub-backup.json', backupJsonText, 'application/json')
                      }
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Экспортировать JSON</span>
                    </button>

                    <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Загрузить файл</span>
                      <input
                        type="file"
                        accept="application/json,.json"
                        onChange={handleFileUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hub-json-import-textarea"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Или вставьте JSON-конфигурацию вручную
                  </label>
                  <textarea
                    id="hub-json-import-textarea"
                    rows={4}
                    value={importText}
                    onChange={(event) => {
                      setImportText(event.target.value);
                      if (importFeedback) {
                        setImportFeedback(null);
                      }
                    }}
                    placeholder='{"items": [{"name": "my-app", "repoUrl": "https://github.com/MixalooD/my-app"}]}'
                    className="font-mono mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-950 focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleImportSubmit}
                      className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      Применить JSON
                    </button>

                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Сбросить к 5 базовым</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="inline-flex min-h-8 cursor-pointer items-center rounded-md border border-zinc-200 px-2.5 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
                        >
                          Отмена
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onResetDefaults();
                            setConfirmReset(false);
                          }}
                          className="inline-flex min-h-8 cursor-pointer items-center rounded-md bg-zinc-950 px-2.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
                        >
                          Подтвердить сброс
                        </button>
                      </div>
                    )}
                  </div>

                  {importFeedback && (
                    <p
                      role="status"
                      className={`mt-2 text-xs ${
                        importFeedback.type === 'success'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {importFeedback.text}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
