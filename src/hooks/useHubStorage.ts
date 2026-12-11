import {useCallback, useEffect, useState} from 'react';
import {GITHUB_REPOS_API_URL, SEED_PROJECTS} from '../data/seedProjects';
import type {GitHubApiRepo, HubItem, HubViewMode, ProjectFormValues} from '../types/hub';
import {extractRepoSlug, mergeGitHubRepos} from '../utils/hubLogic';

const STORAGE_ITEMS_KEY = 'mixalood_hub_items_v1';
const STORAGE_THEME_KEY = 'mixalood_hub_theme_v1';
const STORAGE_VIEW_KEY = 'mixalood_hub_view_v1';
const STORAGE_SYNC_KEY = 'mixalood_hub_last_sync_v1';

export type ThemeMode = 'light' | 'dark';

function readStoredItems(): HubItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_ITEMS_KEY);
    if (!raw) {
      return SEED_PROJECTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as HubItem[];
    }
    return SEED_PROJECTS;
  } catch {
    return SEED_PROJECTS;
  }
}

function readStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    return 'light';
  } catch {
    return 'light';
  }
}

function readStoredViewMode(): HubViewMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_VIEW_KEY);
    if (saved === 'grid' || saved === 'table') {
      return saved;
    }
    return 'grid';
  } catch {
    return 'grid';
  }
}

export function useHubStorage() {
  const [items, setItems] = useState<HubItem[]>(readStoredItems);
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);
  const [viewMode, setViewMode] = useState<HubViewMode>(readStoredViewMode);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(STORAGE_SYNC_KEY);
    } catch {
      return null;
    }
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<{type: 'success' | 'error'; text: string} | null>(
    null,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [items]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_VIEW_KEY, viewMode);
    } catch {
      // Ignore storage errors
    }
  }, [viewMode]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addItem = useCallback((values: ProjectFormValues): HubItem => {
    const now = new Date().toISOString();
    const created: HubItem = {
      id: `custom-${Date.now()}`,
      name: values.name.trim(),
      repoSlug: extractRepoSlug(values.repoUrl, values.name),
      repoUrl: values.repoUrl.trim(),
      appUrl: values.appUrl.trim(),
      description: values.description.trim() || 'Проект в стартовом хабе MixalooD.',
      category: values.category,
      visibility: 'public',
      language: values.language.trim() || (values.category === 'app' ? 'Web App' : 'GitHub'),
      defaultBranch: 'main',
      stars: 0,
      updatedAt: now,
      pinned: false,
      isSeed: false,
      notes: values.notes.trim(),
    };
    setItems((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateItem = useCallback((id: string, values: ProjectFormValues) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: values.name.trim(),
              repoSlug: extractRepoSlug(values.repoUrl, values.name),
              repoUrl: values.repoUrl.trim(),
              appUrl: values.appUrl.trim(),
              description: values.description.trim() || item.description,
              category: values.category,
              language: values.language.trim() || item.language,
              notes: values.notes.trim(),
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );
  }, []);

  const togglePin = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? {...item, pinned: !item.pinned} : item)),
    );
  }, []);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const replaceAllItems = useCallback((nextItems: HubItem[]) => {
    setItems(nextItems);
  }, []);

  const resetToDefaults = useCallback(() => {
    setItems(SEED_PROJECTS);
    setSyncMessage({type: 'success', text: 'Восстановлены 5 базовых репозиториев MixalooD.'});
  }, []);

  const syncWithGitHub = useCallback(async () => {
    setIsSyncing(true);
    setSyncMessage(null);
    try {
      const response = await fetch(GITHUB_REPOS_API_URL, {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as GitHubApiRepo[];
      if (!Array.isArray(data)) {
        throw new Error('Unexpected response');
      }
      setItems((prev) => mergeGitHubRepos(prev, data));
      const now = new Date().toISOString();
      setLastSyncedAt(now);
      try {
        window.localStorage.setItem(STORAGE_SYNC_KEY, now);
      } catch {
        // Ignore storage errors
      }
      setSyncMessage({
        type: 'success',
        text: `Синхронизировано репозиториев из GitHub API: ${data.length}.`,
      });
    } catch {
      setSyncMessage({
        type: 'error',
        text: 'Не удалось обновить данные из GitHub API (офлайн или лимит запросов). Показаны локальные данные.',
      });
    } finally {
      setIsSyncing(false);
    }
  }, []);

  return {
    items,
    theme,
    viewMode,
    lastSyncedAt,
    isSyncing,
    syncMessage,
    setViewMode,
    setSyncMessage,
    toggleTheme,
    addItem,
    updateItem,
    togglePin,
    deleteItem,
    replaceAllItems,
    resetToDefaults,
    syncWithGitHub,
  };
}
