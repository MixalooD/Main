import {LayoutGrid, Moon, RefreshCw, Sun, Table2, X} from 'lucide-react';
import type {ThemeMode} from '../hooks/useHubStorage';
import type {HubFilter, HubSort, HubViewMode} from '../types/hub';

interface WorkspaceToolbarProps {
  filter: HubFilter;
  onFilterChange: (filter: HubFilter) => void;
  sort: HubSort;
  onSortChange: (sort: HubSort) => void;
  viewMode: HubViewMode;
  onViewModeChange: (mode: HubViewMode) => void;
  isSyncing: boolean;
  onSyncGitHub: () => void;
  syncMessage: {type: 'success' | 'error'; text: string} | null;
  onDismissSyncMessage: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const FILTER_OPTIONS: {value: HubFilter; label: string}[] = [
  {value: 'all', label: 'Все'},
  {value: 'repository', label: 'Репозитории'},
  {value: 'app', label: 'Приложения'},
  {value: 'pinned', label: 'Закреплённые'},
];

export function WorkspaceToolbar({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
  isSyncing,
  onSyncGitHub,
  syncMessage,
  onDismissSyncMessage,
  theme,
  onToggleTheme,
}: WorkspaceToolbarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Фильтр по категории"
          className="flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-zinc-100 p-1 sm:inline-flex sm:flex-nowrap dark:bg-zinc-900"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(option.value)}
                className={`min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] sm:px-3 ${
                  active
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
          <label htmlFor="hub-sort-select" className="sr-only">
            Сортировка проектов
          </label>
          <select
            id="hub-sort-select"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as HubSort)}
            className="h-10 cursor-pointer rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 focus:border-[#2563EB] focus:outline-none dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-700"
          >
            <option value="pinned">Закреплённые</option>
            <option value="name">По названию (А–Я)</option>
            <option value="updated">По обновлению</option>
          </select>

          <div
            role="group"
            aria-label="Режим отображения"
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => onViewModeChange('grid')}
              className={`inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Сетка</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'table'}
              onClick={() => onViewModeChange('table')}
              className={`inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Таблица</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onSyncGitHub}
            disabled={isSyncing}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isSyncing ? 'Обновление…' : 'Синхронизация'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {syncMessage && (
        <div
          role="status"
          className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm ${
            syncMessage.type === 'success'
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
              : 'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200'
          }`}
        >
          <span>{syncMessage.text}</span>
          <button
            type="button"
            aria-label="Скрыть уведомление"
            onClick={onDismissSyncMessage}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md opacity-75 transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
