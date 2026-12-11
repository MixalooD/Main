import {ArrowUpRight, Bookmark, BookmarkCheck} from 'lucide-react';
import type {HubItem, ProjectCategory} from '../types/hub';
import {formatShortDate} from '../utils/hubLogic';

interface ProjectTableProps {
  items: HubItem[];
  onTogglePin: (id: string) => void;
  onInspect: (item: HubItem) => void;
  onResetFilters: () => void;
  onAddProject: () => void;
  hasActiveFilters: boolean;
}

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  repository: 'Репозиторий',
  app: 'Приложение',
  tool: 'Инструмент',
};

export function ProjectTable({
  items,
  onTogglePin,
  onInspect,
  onResetFilters,
  onAddProject,
  hasActiveFilters,
}: ProjectTableProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-14 text-center dark:border-zinc-800 dark:bg-[#121215]">
        <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          {hasActiveFilters ? 'Ничего не найдено' : 'Нет добавленных проектов'}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
          Измените параметры поиска или добавьте новый репозиторий в каталог.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Сбросить фильтры
            </button>
          )}
          <button
            type="button"
            onClick={onAddProject}
            className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Добавить проект
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="project-table"
      className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215]"
    >
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            <th scope="col" className="w-12 py-3 pr-2 pl-4">
              <span className="sr-only">Закрепление</span>
            </th>
            <th scope="col" className="px-3 py-3">
              Проект
            </th>
            <th scope="col" className="px-3 py-3">
              Категория и стек
            </th>
            <th scope="col" className="px-3 py-3">
              Ссылки
            </th>
            <th scope="col" className="px-3 py-3 text-right">
              Обновлён
            </th>
            <th scope="col" className="py-3 pr-4 pl-3 text-right">
              Действия
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
          {items.map((item) => (
            <tr
              key={item.id}
              className="transition-colors hover:bg-zinc-50/90 dark:hover:bg-zinc-900/50"
            >
              <td className="py-3 pr-2 pl-4 align-middle">
                <button
                  type="button"
                  onClick={() => onTogglePin(item.id)}
                  aria-label={item.pinned ? `Открепить ${item.name}` : `Закрепить ${item.name}`}
                  aria-pressed={item.pinned}
                  className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${
                    item.pinned
                      ? 'text-[#2563EB] hover:bg-blue-50 dark:text-[#60A5FA] dark:hover:bg-blue-950/50'
                      : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  {item.pinned ? (
                    <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </td>
              <td className="max-w-[260px] px-3 py-3 align-middle">
                <div className="font-display font-semibold text-zinc-950 dark:text-zinc-50">
                  {item.name}
                </div>
                <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {item.description}
                </div>
              </td>
              <td className="px-3 py-3 align-middle text-xs whitespace-nowrap text-zinc-600 dark:text-zinc-300">
                <span>{CATEGORY_LABELS[item.category]}</span>
                {item.language && (
                  <>
                    <span aria-hidden="true" className="mx-1.5 text-zinc-400">
                      ·
                    </span>
                    <span>{item.language}</span>
                  </>
                )}
              </td>
              <td className="px-3 py-3 align-middle whitespace-nowrap">
                <div className="flex items-center gap-3 text-xs font-medium">
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-900 underline-offset-4 hover:text-[#2563EB] hover:underline dark:text-zinc-100 dark:hover:text-[#60A5FA]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {item.appUrl && (
                    <a
                      href={item.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-600 underline-offset-4 hover:text-[#2563EB] hover:underline dark:text-zinc-400 dark:hover:text-[#60A5FA]"
                    >
                      <span>Pages</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </td>
              <td className="font-mono tabular-nums px-3 py-3 text-right align-middle text-xs whitespace-nowrap text-zinc-500 dark:text-zinc-400">
                {formatShortDate(item.updatedAt)}
              </td>
              <td className="py-3 pr-4 pl-3 text-right align-middle whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onInspect(item)}
                  aria-label={`Подробнее о ${item.name}`}
                  className="inline-flex min-h-8 cursor-pointer items-center rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                >
                  Подробнее
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
