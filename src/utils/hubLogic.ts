import type {
  ChromeManifestConfig,
  GitHubApiRepo,
  HubFilter,
  HubItem,
  HubSort,
  HubStats,
  ProjectCategory,
  ProjectFormValues,
} from '../types/hub';

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateProjectInput(input: ProjectFormValues): {
  valid: boolean;
  errors: Partial<Record<keyof ProjectFormValues | 'links', string>>;
} {
  const errors: Partial<Record<keyof ProjectFormValues | 'links', string>> = {};

  if (!input.name.trim()) {
    errors.name = 'Укажите название репозитория или приложения.';
  } else if (input.name.trim().length > 80) {
    errors.name = 'Название не должно превышать 80 символов.';
  }

  const repoUrl = input.repoUrl.trim();
  const appUrl = input.appUrl.trim();

  if (!repoUrl && !appUrl) {
    errors.links = 'Укажите ссылку на GitHub-репозиторий или URL веб-приложения.';
  }

  if (repoUrl && !isValidHttpUrl(repoUrl)) {
    errors.repoUrl = 'Введите корректный URL, начинающийся с https:// или http://.';
  }

  if (appUrl && !isValidHttpUrl(appUrl)) {
    errors.appUrl = 'Введите корректный URL приложения (https:// или http://).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterAndSortItems(
  items: HubItem[],
  options: {
    query: string;
    filter: HubFilter;
    sort: HubSort;
  },
): HubItem[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (options.filter === 'pinned' && !item.pinned) {
      return false;
    }
    if (options.filter === 'repository' && item.category !== 'repository') {
      return false;
    }
    if (options.filter === 'app' && item.category !== 'app' && item.category !== 'tool') {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.name,
      item.repoSlug,
      item.description,
      item.language,
      item.repoUrl,
      item.appUrl,
      item.notes,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (options.sort === 'pinned') {
      if (a.pinned !== b.pinned) {
        return a.pinned ? -1 : 1;
      }
      return a.name.localeCompare(b.name, 'ru', {sensitivity: 'base'});
    }

    if (options.sort === 'name') {
      return a.name.localeCompare(b.name, 'ru', {sensitivity: 'base'});
    }

    const timeA = Date.parse(a.updatedAt) || 0;
    const timeB = Date.parse(b.updatedAt) || 0;
    return timeB - timeA;
  });
}

export function getHubStats(items: HubItem[]): HubStats {
  return {
    total: items.length,
    publicRepos: items.filter((item) => item.visibility === 'public' && Boolean(item.repoUrl)).length,
    withAppUrl: items.filter((item) => Boolean(item.appUrl.trim())).length,
    pinnedCount: items.filter((item) => item.pinned).length,
  };
}

export function mergeGitHubRepos(existingItems: HubItem[], remoteRepos: GitHubApiRepo[]): HubItem[] {
  const byRepoUrl = new Map<string, HubItem>();
  const bySlug = new Map<string, HubItem>();

  for (const item of existingItems) {
    if (item.repoUrl) {
      byRepoUrl.set(item.repoUrl.toLowerCase().replace(/\/+$/, ''), item);
    }
    if (item.repoSlug) {
      bySlug.set(item.repoSlug.toLowerCase(), item);
    }
  }

  const updatedMap = new Map<string, HubItem>();
  for (const item of existingItems) {
    updatedMap.set(item.id, {...item});
  }

  for (const remote of remoteRepos) {
    const normalizedUrl = remote.html_url.toLowerCase().replace(/\/+$/, '');
    const match = byRepoUrl.get(normalizedUrl) ?? bySlug.get(remote.name.toLowerCase());

    const derivedPagesUrl = remote.has_pages
      ? `https://mixalood.github.io/${encodeURIComponent(remote.name)}/`
      : '';
    const resolvedAppUrl =
      remote.homepage && isValidHttpUrl(remote.homepage) ? remote.homepage : derivedPagesUrl;

    if (match) {
      const current = updatedMap.get(match.id) ?? match;
      updatedMap.set(match.id, {
        ...current,
        name: current.name || remote.name,
        repoSlug: remote.name,
        repoUrl: remote.html_url,
        appUrl: resolvedAppUrl || current.appUrl,
        description: remote.description?.trim() ? remote.description.trim() : current.description,
        language: remote.language?.trim() ? remote.language.trim() : current.language,
        defaultBranch: remote.default_branch ?? current.defaultBranch,
        stars: typeof remote.stargazers_count === 'number' ? remote.stargazers_count : current.stars,
        updatedAt: remote.updated_at ?? current.updatedAt,
        visibility: remote.private ? 'private' : 'public',
      });
    } else {
      const newId = `gh-${remote.id}`;
      updatedMap.set(newId, {
        id: newId,
        name: remote.name,
        repoSlug: remote.name,
        repoUrl: remote.html_url,
        appUrl: resolvedAppUrl,
        description:
          remote.description?.trim() || `Публичный репозиторий ${remote.name} в аккаунте MixalooD.`,
        category: resolvedAppUrl ? 'app' : 'repository',
        visibility: remote.private ? 'private' : 'public',
        language: remote.language?.trim() || 'GitHub',
        defaultBranch: remote.default_branch ?? 'main',
        stars: remote.stargazers_count ?? 0,
        updatedAt: remote.updated_at ?? new Date().toISOString(),
        pinned: false,
        isSeed: false,
        notes: '',
      });
    }
  }

  return Array.from(updatedMap.values());
}

export function extractRepoSlug(repoUrl: string, fallbackName: string): string {
  const trimmed = repoUrl.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return fallbackName.trim();
  }
  try {
    const parsed = new URL(trimmed);
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length >= 2) {
      return segments[1];
    }
  } catch {
    return fallbackName.trim();
  }
  return fallbackName.trim();
}

export function buildGitCloneCommand(repoUrl: string): string {
  const clean = repoUrl.trim().replace(/\/+$/, '');
  if (!clean) {
    return '';
  }
  return `git clone ${clean}.git`;
}

export function generateChromeManifest(config: ChromeManifestConfig): string {
  const manifest: Record<string, unknown> = {
    manifest_version: 3,
    name: config.extensionName.trim() || 'MixalooD Hub',
    short_name: (config.shortName.trim() || 'MixalooD').slice(0, 12),
    version: config.version.trim() || '1.0.0',
    description:
      config.description.trim() ||
      'Главная страница репозиториев GitHub и веб-приложений MixalooD для Google Chrome.',
    icons: {
      '192': 'pwa-192x192.png',
      '512': 'pwa-512x512.png',
    },
  };

  if (config.overrideNewTab) {
    manifest.chrome_url_overrides = {
      newtab: 'index.html',
    };
  }

  if (config.enableActionPopup) {
    manifest.action = {
      default_title: config.extensionName.trim() || 'MixalooD Hub',
      default_popup: 'index.html',
    };
  }

  manifest.permissions = ['storage'];

  return JSON.stringify(manifest, null, 2);
}

export function generateHubReadme(items: HubItem[], username: string): string {
  const lines: string[] = [
    `# ${username} Hub — Репозитории и приложения`,
    '',
    'Единая главная страница для всех репозиториев GitHub и веб-приложений, адаптированная для GitHub Pages и запуска в Google Chrome.',
    '',
    `## Публичные проекты (${items.length})`,
    '',
    '| Проект | Категория | GitHub | Приложение / Pages | Описание |',
    '| --- | --- | --- | --- | --- |',
  ];

  const categoryLabels: Record<ProjectCategory, string> = {
    repository: 'Репозиторий',
    app: 'Приложение',
    tool: 'Инструмент',
  };

  for (const item of items) {
    const safeName = item.name.replace(/\|/g, '\\|');
    const safeDesc = item.description.replace(/\|/g, '\\|');
    const repoLink = item.repoUrl ? `[Репозиторий](${item.repoUrl})` : '—';
    const appLink = item.appUrl ? `[Открыть](${item.appUrl})` : '—';
    lines.push(
      `| **${safeName}** | ${categoryLabels[item.category]} | ${repoLink} | ${appLink} | ${safeDesc} |`,
    );
  }

  lines.push(
    '',
    '## Публикация на GitHub Pages',
    '',
    '1. Откройте настройки репозитория: **Settings → Pages**.',
    '2. В поле **Source** выберите **GitHub Actions** (файл `.github/workflows/deploy.yml` уже включён в репозиторий).',
    '3. После завершения workflow сайт откроется по адресу GitHub Pages с относительными путями (`base: "./"`) и работающим Service Worker для установки в Chrome.',
    '',
    '## Быстрый запуск в Chrome',
    '',
    '1. **Как приложение Chrome (PWA)**: откройте опубликованную страницу на GitHub Pages в отдельной вкладке Chrome и нажмите «Установить в Chrome».',
    '2. **Как стартовая страница (Manifest V3)**: выполните `npm run build`, положите `manifest.json` в папку `dist/` и загрузите её через `chrome://extensions` (Режим разработчика → Загрузить распакованное расширение).',
  );

  return lines.join('\n');
}

export function generateGitHubPagesWorkflow(): string {
  return `name: Deploy MixalooD Hub to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Install dependencies
        run: npm install --no-audit --no-fund
      - name: Build static PWA bundle
        run: npm run build
      - name: Configure Pages
        uses: actions/configure-pages@v5
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
`;
}

export function parseHubImportJson(rawJson: string): {
  ok: true;
  items: HubItem[];
} | {
  ok: false;
  error: string;
} {
  try {
    const parsed: unknown = JSON.parse(rawJson);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray((parsed as {items?: unknown}).items)
        ? (parsed as {items: unknown[]}).items
        : null;

    if (!list || list.length === 0) {
      return {ok: false, error: 'Файл не содержит списка проектов.'};
    }

    const sanitized: HubItem[] = [];
    for (let i = 0; i < list.length; i++) {
      const entry = list[i];
      if (!entry || typeof entry !== 'object') {
        continue;
      }
      const record = entry as Record<string, unknown>;
      const name = typeof record.name === 'string' ? record.name.trim() : '';
      const repoUrl = typeof record.repoUrl === 'string' ? record.repoUrl.trim() : '';
      const appUrl = typeof record.appUrl === 'string' ? record.appUrl.trim() : '';

      if (!name || (!repoUrl && !appUrl)) {
        continue;
      }

      const category: ProjectCategory =
        record.category === 'app' || record.category === 'tool' ? record.category : 'repository';

      sanitized.push({
        id: typeof record.id === 'string' && record.id ? record.id : `imported-${Date.now()}-${i}`,
        name,
        repoSlug:
          typeof record.repoSlug === 'string' && record.repoSlug
            ? record.repoSlug
            : extractRepoSlug(repoUrl, name),
        repoUrl: isValidHttpUrl(repoUrl) ? repoUrl : '',
        appUrl: isValidHttpUrl(appUrl) ? appUrl : '',
        description:
          typeof record.description === 'string' ? record.description.trim() : 'Проект MixalooD.',
        category,
        visibility: record.visibility === 'private' ? 'private' : 'public',
        language: typeof record.language === 'string' && record.language ? record.language : 'GitHub',
        defaultBranch:
          typeof record.defaultBranch === 'string' && record.defaultBranch
            ? record.defaultBranch
            : 'main',
        stars: typeof record.stars === 'number' && Number.isFinite(record.stars) ? record.stars : 0,
        updatedAt:
          typeof record.updatedAt === 'string' && record.updatedAt
            ? record.updatedAt
            : new Date().toISOString(),
        pinned: Boolean(record.pinned),
        isSeed: Boolean(record.isSeed),
        notes: typeof record.notes === 'string' ? record.notes : '',
      });
    }

    if (sanitized.length === 0) {
      return {ok: false, error: 'Не удалось распознать корректные записи проектов в JSON.'};
    }

    return {ok: true, items: sanitized};
  } catch {
    return {ok: false, error: 'Некорректный формат JSON. Проверьте синтаксис файла.'};
  }
}

export function formatShortDate(isoDate: string): string {
  const time = Date.parse(isoDate);
  if (Number.isNaN(time)) {
    return 'Недавно';
  }
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(time));
}
