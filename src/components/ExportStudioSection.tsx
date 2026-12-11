import {Check, Copy, Download, RotateCcw, Upload} from 'lucide-react';
import {useMemo, useState} from 'react';
import {APP_ICON_VISUAL_URL} from '../assets/visuals';
import {GITHUB_USERNAME} from '../data/seedProjects';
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
      className="mx-auto max-w-6xl border-t border-[#CBB896] px-4 py-14 sm:px-6 lg:px-8 dark:border-[#3D3124]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-[#8B672B] dark:text-[#D4A759]">
            Публикация и интеграция
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-[#2B1F14] dark:text-[#F2E7D2]">
            Готовый репозиторий GitHub и приложение Chrome
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4C3928] dark:text-[#D5C3AA]">
            Сборка настроена с относительными путями (<code className="font-mono text-xs">base: &quot;./&quot;</code>) и
            workflow <code className="font-mono text-xs">.github/workflows/deploy.yml</code> — сайт
            работает на любом адресе GitHub Pages и устанавливается в Chrome.
          </p>

          <div className="heraldic-frame mt-6 flex items-center gap-4 rounded-xl border border-[#CBB896] bg-[#FAF4E8] p-4 dark:border-[#3D3124] dark:bg-[#221B15]">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#A68B64] bg-[#2B1F14] dark:border-[#5C4A36]">
              {!iconFailed ? (
                <img
                  src={APP_ICON_VISUAL_URL}
                  alt="Гербовая иконка приложения MixalooD Hub для Chrome"
                  referrerPolicy="no-referrer"
                  onError={() => setIconFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="font-display flex h-full w-full items-center justify-center text-xl font-bold text-[#FAF4E8]">
                  M
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="font-display text-lg font-bold text-[#2B1F14] dark:text-[#F2E7D2]">
                MixalooD Hub · Manifest V3 &amp; PWA
              </div>
              <p className="mt-0.5 text-xs text-[#614B36] dark:text-[#BFA98A]">
                Гербовые иконки 192px и 512px сохранены в <code className="font-mono text-[11px]">public/</code>.
              </p>
            </div>
          </div>

          <ol className="mt-6 space-y-3 text-sm text-[#4C3928] dark:text-[#D5C3AA]">
            <li>
              <span className="font-semibold text-[#2B1F14] dark:text-[#F2E7D2]">
                01. GitHub Pages:
              </span>{' '}
              откройте в репозитории <code className="font-mono text-xs">Settings → Pages</code> и
              выберите <strong className="text-[#2B1F14] dark:text-[#F2E7D2]">Source: GitHub Actions</strong>{' '}
              — workflow уже добавлен в репозиторий.
            </li>
            <li>
              <span className="font-semibold text-[#2B1F14] dark:text-[#F2E7D2]">
                02. Установка в Chrome (PWA):
              </span>{' '}
              откройте опубликованную страницу на GitHub Pages в отдельной вкладке Chrome и нажмите
              «Установить в Chrome».
            </li>
            <li>
              <span className="font-semibold text-[#2B1F14] dark:text-[#F2E7D2]">
                03. Расширение Chrome:
              </span>{' '}
              после <code className="font-mono text-xs">npm run build</code> сохраните{' '}
              <code className="font-mono text-xs">manifest.json</code> в{' '}
              <code className="font-mono text-xs">dist/</code> и загрузите через{' '}
              <code className="font-mono text-xs">chrome://extensions</code>.
            </li>
          </ol>
        </div>

        <div id="export" className="lg:col-span-8">
          <div className="heraldic-frame rounded-xl border border-[#CBB896] bg-[#FAF4E8] p-5 sm:p-6 dark:border-[#3D3124] dark:bg-[#221B15]">
            <div
              role="tablist"
              aria-label="Файлы экспорта для GitHub и Chrome"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D4C29E] bg-[#EAE0C8] p-1 dark:border-[#3D3124] dark:bg-[#19130E]"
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
                        ? 'bg-[#2B1F14] text-[#FAF4E8] shadow-xs dark:bg-[#D4A759] dark:text-[#17120E]'
                        : 'text-[#614B36] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:text-[#F2E7D2]'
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
                      className="block text-xs font-medium text-[#614B36] dark:text-[#BFA98A]"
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
                      className="mt-1 h-9 w-full rounded-lg border border-[#CBB896] bg-[#F6EFE1] px-3 text-sm text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="chrome-ext-version"
                      className="block text-xs font-medium text-[#614B36] dark:text-[#BFA98A]"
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
                      className="font-mono mt-1 h-9 w-full rounded-lg border border-[#CBB896] bg-[#F6EFE1] px-3 text-xs text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2]"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-5 pt-1 text-xs text-[#4C3928] dark:text-[#D5C3AA]">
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
                      className="h-4 w-4 rounded border-[#A68B64] accent-[#8C2D19]"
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
                      className="h-4 w-4 rounded border-[#A68B64] accent-[#8C2D19]"
                    />
                    <span>Кнопка быстрого вызова в панели Chrome</span>
                  </label>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#4D3E2E] bg-[#1E1711]">
                  <div className="flex items-center justify-between border-b border-[#3A2E23] px-4 py-2.5">
                    <span className="font-mono text-xs text-[#CBB896]">manifest.json</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('chrome', chromeManifestText)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#5C4A36] px-2.5 text-xs font-medium text-[#F2E7D2] transition-colors hover:bg-[#2F251C]"
                      >
                        {copiedKey === 'chrome' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#8FD3A4]" aria-hidden="true" />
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
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#8C2D19] px-2.5 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#A63821]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>
                  <pre className="max-h-72 overflow-auto p-4 font-mono text-xs leading-relaxed text-[#EFE5CC]">
                    <code>{chromeManifestText}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'readme' && (
              <div className="mt-5 space-y-3">
                <p className="text-xs text-[#614B36] dark:text-[#BFA98A]">
                  Автоматически обновляемый файл <code className="font-mono">README.md</code> для
                  корня вашего GitHub-репозитория ({items.length} проектов).
                </p>
                <div className="overflow-hidden rounded-xl border border-[#4D3E2E] bg-[#1E1711]">
                  <div className="flex items-center justify-between border-b border-[#3A2E23] px-4 py-2.5">
                    <span className="font-mono text-xs text-[#CBB896]">README.md</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('readme', readmeText)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#5C4A36] px-2.5 text-xs font-medium text-[#F2E7D2] transition-colors hover:bg-[#2F251C]"
                      >
                        {copiedKey === 'readme' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#8FD3A4]" aria-hidden="true" />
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
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#8C2D19] px-2.5 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#A63821]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>
                  <pre
                    data-testid="readme-preview"
                    className="max-h-80 overflow-auto p-4 font-mono text-xs leading-relaxed text-[#EFE5CC]"
                  >
                    <code>{readmeText}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'workflow' && (
              <div className="mt-5 space-y-3">
                <p className="text-xs text-[#614B36] dark:text-[#BFA98A]">
                  Этот файл уже добавлен в репозиторий по пути{' '}
                  <code className="font-mono">.github/workflows/deploy.yml</code>. Включите{' '}
                  <strong className="text-[#2B1F14] dark:text-[#F2E7D2]">
                    Settings → Pages → Source: GitHub Actions
                  </strong>
                  , чтобы сборка публиковалась автоматически.
                </p>
                <div className="overflow-hidden rounded-xl border border-[#4D3E2E] bg-[#1E1711]">
                  <div className="flex items-center justify-between border-b border-[#3A2E23] px-4 py-2.5">
                    <span className="font-mono text-xs text-[#CBB896]">
                      .github/workflows/deploy.yml
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('workflow', workflowText)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#5C4A36] px-2.5 text-xs font-medium text-[#F2E7D2] transition-colors hover:bg-[#2F251C]"
                      >
                        {copiedKey === 'workflow' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#8FD3A4]" aria-hidden="true" />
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
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#8C2D19] px-2.5 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#A63821]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>
                  <pre className="max-h-80 overflow-auto p-4 font-mono text-xs leading-relaxed text-[#EFE5CC]">
                    <code>{workflowText}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'backup' && (
              <div className="mt-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFCFAF] pb-4 dark:border-[#34291E]">
                  <div>
                    <h3 className="text-sm font-semibold text-[#2B1F14] dark:text-[#F2E7D2]">
                      Перенос настроек между устройствами
                    </h3>
                    <p className="mt-0.5 text-xs text-[#614B36] dark:text-[#BFA98A]">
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
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#8C2D19] px-3.5 py-1.5 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Экспортировать JSON</span>
                    </button>

                    <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#A68B64] bg-[#EFE5CC] px-3.5 py-1.5 text-xs font-medium text-[#2B1F14] transition-colors hover:bg-[#E6D8B8] dark:border-[#5C4A36] dark:bg-[#2B221A] dark:text-[#F2E7D2] dark:hover:bg-[#352A20]">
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
                    className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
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
                    className="font-mono mt-1.5 w-full rounded-lg border border-[#CBB896] bg-[#F6EFE1] p-3 text-xs text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2]"
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleImportSubmit}
                      className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-[#A68B64] bg-[#EFE5CC] px-3.5 py-1.5 text-xs font-medium text-[#2B1F14] transition-colors hover:bg-[#E6D8B8] dark:border-[#5C4A36] dark:bg-[#2B221A] dark:text-[#F2E7D2] dark:hover:bg-[#352A20]"
                    >
                      Применить JSON
                    </button>

                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#614B36] transition-colors hover:bg-[#EFE5CC] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:bg-[#2E241C] dark:hover:text-[#F2E7D2]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Сбросить к 5 базовым</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="inline-flex min-h-8 cursor-pointer items-center rounded-md border border-[#CBB896] px-2.5 text-xs text-[#4C3928] dark:border-[#4D3E2E] dark:text-[#D5C3AA]"
                        >
                          Отмена
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onResetDefaults();
                            setConfirmReset(false);
                          }}
                          className="inline-flex min-h-8 cursor-pointer items-center rounded-md bg-[#2B1F14] px-2.5 text-xs font-medium text-[#FAF4E8] dark:bg-[#D4A759] dark:text-[#17120E]"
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
                          ? 'text-[#2E5E3E] dark:text-[#8FD3A4]'
                          : 'text-[#8C2D19] dark:text-[#E58A76]'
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
