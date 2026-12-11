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
          className="flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-[#D4C29E] bg-[#EAE0C8] p-1 sm:inline-flex sm:flex-nowrap dark:border-[#3D3124] dark:bg-[#231B14]"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(option.value)}
                className={`min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8C2D19] sm:px-3 ${
                  active
                    ? 'bg-[#2B1F14] text-[#FAF4E8] shadow-xs dark:bg-[#D4A759] dark:text-[#17120E]'
                    : 'text-[#614B36] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:text-[#F2E7D2]'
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
            className="h-10 cursor-pointer rounded-lg border border-[#CBB896] bg-[#FAF4E8] px-2.5 text-xs font-medium text-[#2B1F14] transition-colors hover:border-[#A68B64] focus:border-[#8C2D19] focus:outline-none dark:border-[#3D3124] dark:bg-[#221B15] dark:text-[#F2E7D2] dark:hover:border-[#5C4A36]"
          >
            <option value="pinned">Закреплённые</option>
            <option value="name">По названию (А–Я)</option>
            <option value="updated">По обновлению</option>
          </select>

          <div
            role="group"
            aria-label="Режим отображения"
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D4C29E] bg-[#EAE0C8] p-1 dark:border-[#3D3124] dark:bg-[#231B14]"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => onViewModeChange('grid')}
              className={`inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#FAF4E8] text-[#2B1F14] shadow-xs dark:bg-[#352A20] dark:text-[#F2E7D2]'
                  : 'text-[#614B36] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:text-[#F2E7D2]'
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
                  ? 'bg-[#FAF4E8] text-[#2B1F14] shadow-xs dark:bg-[#352A20] dark:text-[#F2E7D2]'
                  : 'text-[#614B36] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:text-[#F2E7D2]'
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
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CBB896] bg-[#FAF4E8] px-3 text-xs font-medium text-[#2B1F14] transition-colors hover:border-[#8C2D19] hover:bg-[#EFE5CC] disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#3D3124] dark:bg-[#221B15] dark:text-[#F2E7D2] dark:hover:border-[#D4A759] dark:hover:bg-[#2C231B]"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#8C2D19] dark:text-[#D4A759] ${isSyncing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isSyncing ? 'Обновление…' : 'Синхронизация'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#CBB896] bg-[#FAF4E8] text-[#4C3928] transition-colors hover:border-[#8C2D19] hover:bg-[#EFE5CC] hover:text-[#2B1F14] dark:border-[#3D3124] dark:bg-[#221B15] dark:text-[#D4A759] dark:hover:border-[#D4A759] dark:hover:bg-[#2C231B]"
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
              ? 'border-[#88A88C] bg-[#EDF5EC] text-[#22422B] dark:border-[#34543C] dark:bg-[#19281D] dark:text-[#BCE3C5]'
              : 'border-[#C9A063] bg-[#FBF2E1] text-[#6B4311] dark:border-[#694B22] dark:bg-[#2C2113] dark:text-[#EAC88F]'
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
